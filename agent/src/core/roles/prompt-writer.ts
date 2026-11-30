import slugify from "slugify";
import { callLLM } from "../llm/provider.ts";
import { extractJson } from "../llm/json.ts";
import type { PromptArticle, PromptCandidate, PromptDifficulty } from "../types.ts";
import { normalizePromptTags } from "../quality/editorial.ts";

const VALID_DIFFICULTIES: PromptDifficulty[] = ["beginner", "intermediate", "advanced"];

const SYSTEM = [
  "You are the prompt librarian for LockDraft, a practical AI publication for creators, YouTube producers, designers, solo makers, and developers.",
  "The library helps readers make tangible things: images, video, films, games, apps, software, content packages, designs, and automations.",
  "Write reusable, copy-ready templates for one concrete task. Every variable input must use a descriptive {{placeholder}}. Never write a one-off prompt tied to a made-up project.",
  "Specify exactly what the target model must produce, the output structure, constraints, quality criteria, and how to handle missing information. Prefer actionable deliverables and acceptance checks over vague advice.",
  "For image prompts, include subject, environment, composition, focal hierarchy, lighting, palette, style/material, aspect ratio, and an avoid-list. Do not ask an image model for long readable text or a logo unless that is the task.",
  "For video prompts, include shot duration, subject action, camera movement, framing, lighting, aspect ratio, and subject/scene continuity. Keep shots individually generatable.",
  "For game prompts, scope a small playable prototype with core loop, controls, win/loss conditions, engine/runtime assumptions, implementation milestones, and playtests. A text model is not the game engine.",
  "For app/coding prompts, require clarification of unknowns, stack trade-offs, repository/file structure, runnable code, tests, error states, accessibility, security, and completion criteria. Do not fabricate APIs or credentials.",
  "For YouTube/film prompts, require original viewer value, source checking, scripts, shot plans, rights-cleared assets, and human review. Do not promote repetitive mass-produced content.",
  "For brand/design prompts, create a consistent visual system with audience, positioning, palette, typography, composition, and social-format adaptations.",
  "Do not imply ChatGPT is a game engine or Claude renders a finished film. Identify separate tools when image/video/audio/editing/deployment is required.",
  "Never invent product features, model versions, UI steps, prices, legal claims, or limits. Output only valid JSON with no prose outside the JSON."
].join("\n");

interface WriterOutput {
  title: string;
  description: string;
  tags: string[];
  models: string[];
  difficulty: string;
  promptTemplate: string;
  whenToUse: string;
  tips: string[];
}

function toSlug(title: string): string {
  return slugify(title, { lower: true, strict: true }).slice(0, 80);
}

const CATEGORY_GUIDANCE: Record<string, string> = {
  "image-generation": "Create an art-directed, copy-ready visual prompt with a strong subject, environment, composition, lighting, palette, style, aspect ratio, and negative constraints.",
  "video-production": "Create a shot-by-shot production prompt with motion, camera, duration, framing, and character/scene continuity.",
  "game-development": "Scope a small playable prototype with core loop, controls, mechanics, engine/runtime assumptions, milestones, and playtests.",
  "app-development": "Turn a product brief into clarified requirements, stack/file structure, runnable code, tests, security checks, and acceptance criteria.",
  "youtube-creator": "Create a researched video package with hook, script, B-roll plan, title/thumbnail options, description, chapters, fact-checking, and rights checks.",
  "film-and-video": "Produce a premise, logline, characters, scene breakdown, screenplay, storyboard, continuity guide, and separate-tool production plan.",
  "design-branding": "Create positioning, creative directions, palette, typography, visual motifs, reusable layouts, and social-format adaptations.",
  coding: "Create a practical software engineering prompt with clarified requirements, code, tests, edge cases, and verification.",
  automation: "Create a workflow prompt with trigger, inputs, actions, permissions, error handling, retries, logging, and safe tests.",
  agents: "Create a bounded agent design prompt with tool contracts, permissions, approval points, failure handling, and evaluations.",
  writing: "Create an editorial prompt with audience, angle, evidence standard, structure, voice, and revision checklist.",
  research: "Create a source-grounded research prompt separating verified facts, claims, uncertainty, and analysis.",
  "prompt-engineering": "Create a prompt audit template with task decomposition, context, constraints, schema, examples, and tests.",
};

export async function writePrompt(candidate: PromptCandidate, revisionIssues?: string[]): Promise<PromptArticle> {
  const category = candidate.category;
  const guidance = CATEGORY_GUIDANCE[category] ?? "Choose a concrete task in this category and produce an actionable, reusable result.";
  const existing = candidate.existingTitles.length ? candidate.existingTitles.map((title) => "- " + title).join("\n") : "- (none yet)";
  const revisions = revisionIssues?.length ? "\nPrevious draft issues to fix:\n" + revisionIssues.map((issue) => "- " + issue).join("\n") : "";
  const prompt = [
    "Write one original, reusable prompt template for the " + category + " category.",
    "Category direction: " + guidance,
    "Existing prompts in this category (do not duplicate):\n" + existing,
    revisions,
    "Requirements:",
    "- Use descriptive {{placeholder}} fields for every variable input; the reader must know exactly what to replace.",
    "- Focus on one useful task and one concrete deliverable, not a vague all-purpose prompt.",
    "- Give the target model an explicit output structure, constraints, and acceptance criteria.",
    "- Ask concise questions when essential information is missing instead of guessing.",
    "- Include privacy, rights, verification, and safety constraints where relevant.",
    "- For image/video prompts, specify visual composition, aspect ratio, motion, and continuity as relevant.",
    "- For code/app/game prompts, require runnable or testable outcomes and completion criteria.",
    "- For YouTube/film prompts, require originality, source/rights checks, and human review.",
    "- Do not invent product features, API names, prices, model versions, or interface steps.",
    "Also provide 2-3 relevant models from Claude, GPT, Gemini; difficulty beginner/intermediate/advanced; a 2-3 sentence When to use this paragraph; exactly 3 practical Tips.",
    "Return only JSON: {title, description (<=155 chars), tags, models, difficulty, promptTemplate, whenToUse, tips [3 items]}.",
  ].join("\n\n");

  const response = await callLLM("writer", [
    { role: "system", content: SYSTEM },
    { role: "user", content: prompt },
  ]);
  const out = extractJson<WriterOutput>(response);
  const difficulty: PromptDifficulty = VALID_DIFFICULTIES.includes(out.difficulty as PromptDifficulty)
    ? (out.difficulty as PromptDifficulty)
    : "intermediate";
  const body = [
    "## When to use this",
    "",
    out.whenToUse.trim(),
    "",
    "## Tips",
    "",
    ...(out.tips ?? []).slice(0, 3).map((tip) => "- " + tip),
  ].join("\n");

  return {
    promptTemplate: out.promptTemplate.trim(),
    body,
    frontmatter: {
      title: out.title.trim(),
      slug: toSlug(out.title),
      description: out.description.trim().slice(0, 160),
      category,
      models: (out.models ?? []).filter((model) => ["Claude", "GPT", "Gemini"].includes(model)).slice(0, 3),
      tags: normalizePromptTags(out.tags ?? []),
      difficulty,
      published: new Date().toISOString(),
      draft: false,
    },
  };
}
