import slugify from "slugify";
import { callLLM } from "../llm/provider.ts";
import { extractJson } from "../llm/json.ts";
import { getSourceText } from "../article-fetcher.ts";
import type { NewsCandidate, GuideBrief, GuideFactPack, Article } from "../types.ts";
import type { TopicDefinition } from "../../adapters/site-context.ts";
import { limits } from "../../../agent.config.ts";
import {
  ensureContextualInternalLink,
  ensureSourcesSection,
  normalizeTags,
  SITE_AUTHOR,
  type InternalLinkCandidate,
} from "../quality/editorial.ts";

const SYSTEM = [
  "You are the lead editorial writer for LockDraft, an English-language publication about practical AI creation, useful AI tools, and creator workflows.",
  "Audience: independent creators, YouTube creators, marketers, solo makers, designers, small teams, and developers. Explain technical ideas at the level the topic requires; do not assume every reader is a programmer.",
  "Be practical, specific, balanced, and free of hype. Explain what a tool actually does, what it cannot do, who benefits, and when another tool is required.",
  "Separate verified product capabilities from your suggested workflow. Never invent feature names, model versions, UI locations, API parameters, availability, pricing, limits, quotes, or legal requirements.",
  "A review based only on public documentation is a documentation-based review, not a hands-on test. Never claim LockDraft tested, installed, benchmarked, or used a tool unless the supplied source material proves that.",
  "Distinguish consumer subscriptions, API token billing, per-generation credits, and infrastructure costs. They are separate billing models and must never be blended into one unexplained price.",
  "Do not imply Claude renders a finished film, ChatGPT is a game engine, or one AI tool replaces an entire production team. Identify which stages are writing, planning, coding, image/video/audio generation, editing, hosting, or publishing.",
  "For YouTube workflows, prioritize original viewer value, research, source checking, rights-cleared media/voices/music, and human review. Explain synthetic-media disclosure when realistic generated or altered people, events, or scenes are involved.",
  "For AI apps, plugins, browser extensions, connectors, and MCP servers, explain the actual job, workflow fit, permissions, data access, privacy/security considerations, limitations, and alternatives when sources support those details. Distinguish current ChatGPT apps/connectors/skills/MCP from legacy ChatGPT Plugins.",
  "For image/video creation guides, describe the full workflow and the separate tools needed for generation, editing, sound, and delivery. Do not present prompt writing as finished media production.",
  "Never advise readers to paste passwords, API secrets, private customer data, or confidential documents into an untrusted extension.",
  "Never copy source sentences. Read source material, understand it, and explain it in original wording. Output only valid JSON when the task requests JSON."
].join("\n");

interface WriterOutput {
  title: string;
  description: string;
  tags: string[];
  body: string;
}

function toSlug(title: string): string {
  return slugify(title, { lower: true, strict: true }).slice(0, 80);
}

function baseTags(topic: TopicDefinition | undefined, extra: string[]): string[] {
  return normalizeTags(topic ? [...extra, topic.id] : extra);
}

/** Writes a fully original news article from a scored candidate. */
export async function writeNewsArticle(
  candidate: NewsCandidate,
  topic: TopicDefinition | undefined,
  revisionIssues?: string[],
  internalLinks: InternalLinkCandidate[] = [],
): Promise<Article> {
  const { item } = candidate;
  const fullText = await getSourceText(item);

  const youtubeCaveat =
    item.kind === "youtube"
      ? `\nIMPORTANT: the source content above is a YouTube video's title and
description only ÔÇö you do not have the transcript or the video itself.
Do not describe, name, or quantify anything (a feature, parameter, number,
date) that isn't written explicitly in that text, even if it sounds
plausible for this topic. If the description doesn't explain a claim it
makes, either skip that claim or note that the video covers it without
elaborating ÔÇö never fill the gap yourself.\n`
      : "";

  const prompt = `Write an original news article based on this source
material. Do not copy phrasing ÔÇö rewrite entirely in your own words.

Topic: ${topic?.name ?? item.topic ?? "N/A"}
News type: ${candidate.newsType}
Source: ${item.sourceName} (${item.sourceUrl})
Source headline: ${item.title}
Source content:
"""
${fullText}
"""
${youtubeCaveat}${revisionIssues?.length ? `\nThe previous draft had these issues ÔÇö fix them:\n${revisionIssues.map((i) => `- ${i}`).join("\n")}\n` : ""}
Be specific, not generic. Pull out and use the actual names, numbers, and
details present in the source content above (model/product names, exact
API/parameter changes, version numbers, dates, benchmark figures, etc.) ÔÇö
a reader who already follows this space should learn something concrete,
not just that "improvements were made." If the source content is too thin
to be specific about, say so plainly rather than padding with vague filler
sentences.

Structure the body in Markdown with these H2 sections when the source
supports them. Do not pad a short source with generic advice; a concise,
fact-dense article is better than repeated context:
## What changed
## Why it matters
## What to do next
Include a short limitations/caveats paragraph when the source supports one.
Use 1-3 contextual links from the supplied LockDraft candidates when natural;
do not invent URLs. End with a Sources section linking the official source.

Contextual internal-link candidates:
${internalLinks.map((link) => `- ${link.title}: /posts/${link.slug}/`).join("\n") || "- none"}

Respond with ONLY this JSON shape:
{"title": "...", "description": "...(<=155 chars, no quotes)", "tags": ["...", "..."], "body": "...(markdown, starting at ## What changed)"}`;

  const response = await callLLM("writer", [
    { role: "system", content: SYSTEM },
    { role: "user", content: prompt },
  ]);
  const out = extractJson<WriterOutput>(response);

  return {
    kind: "news",
    body: ensureSourcesSection(
      ensureContextualInternalLink(out.body, internalLinks),
      item.sourceUrl,
    ),
    frontmatter: {
      title: out.title.trim(),
      slug: toSlug(out.title),
      description: out.description.trim().slice(0, 160),
      category: topic?.category ?? "ai-news",
      topic: topic?.id,
      tags: baseTags(topic, [...(out.tags ?? []), "ai-news"]),
      published: new Date().toISOString(),
      author: SITE_AUTHOR,
      draft: false,
      sourceUrl: item.sourceUrl,
      sourceName: item.sourceName,
      newsType: candidate.newsType,
    },
  };
}

/** Writes a long-form guide from a planner brief. */
export async function writeGuideArticle(
  brief: GuideBrief,
  topic: TopicDefinition | undefined,
  relatedTitles: string[],
  factPack: GuideFactPack,
  revisionIssues?: string[],
  internalLinks: InternalLinkCandidate[] = [],
): Promise<Article> {
  const guideTypeEvidenceRules =
    brief.guideType === "tool-review"
      ? [
          "TOOL-REVIEW FACT BOUNDARIES:",
          "- Do not invent billing categories, usage meters, credits, hosting fees, audit-log features, data-export formats, location/history restrictions, rate limits, or plan entitlements.",
          "- A missing price in the supplied sources is not evidence that a feature is free or paid. Write: Not stated in the official sources reviewed. Do not estimate.",
          "- Only describe a permission, data flow, retention rule, or action as a product capability when the official source explicitly says so.",
          "- Use one evidence table for documented capabilities and one decision table for clearly labeled editorial recommendations. Unknown cells must say Not stated in the official sources reviewed.",
          "- Do not create a made-up JSON/API example. Include executable code only when the supplied official docs contain the relevant syntax; otherwise give numbered UI/workflow steps.",
        ].join(String.fromCharCode(10))
      : brief.guideType === "cost-guide"
        ? [
            "COST-GUIDE FACT BOUNDARIES:",
            "- Use only published rates and billing rules present in the supplied official sources. Never invent credits, subscription tiers, token prices, infrastructure charges, or example vendor fees.",
            "- If a cost component is not documented, label it Not stated in the official sources reviewed and exclude it from arithmetic.",
            "- Mark any reader-entered values as illustrative assumptions, not current vendor prices. Show the formula and the source for each rate.",
          ].join(String.fromCharCode(10))
        : "";
  const prompt = `Write an original, in-depth ${brief.guideType} guide.

Topic: ${topic?.name ?? brief.topic ?? "N/A"} (${topic?.shortDescription ?? ""})
Angle: ${brief.angle}
Related existing posts on this site (for internal-link context, do not
invent URLs, just mention them naturally by title if relevant): ${relatedTitles.join(", ") || "none yet"}
Grounding fact pack (official/source-backed context):
"""
${factPack.verifiedText}
"""
Official source URLs:
${factPack.sourceUrls.map((url) => "- " + url).join(String.fromCharCode(10)) || "- " + (factPack.officialUrl || "No official URL available")}
Limitations:
${factPack.limitations.map((item) => `- ${item}`).join(String.fromCharCode(10)) || "- No additional limitations."}
${revisionIssues?.length ? `\nThe previous draft had these issues ÔÇö fix them:\n${revisionIssues.map((i) => `- ${i}`).join(String.fromCharCode(10))}\n` : ""}
Requirements:
${guideTypeEvidenceRules}
- Treat the extracted official source text as the complete evidence set for current product-specific claims. Pretrained knowledge is not evidence for current features, prices, plan availability, permissions, limits, or product behavior.
- Every exact product claim must be directly supported by a supplied official source. Link important factual sections to the source that supports them.
- Absence of a fact from a source is not proof of the opposite. State that it is not specified in the sources reviewed, or omit it.
- Do not turn a conceptual example into an alleged product/API schema. Label hypothetical examples clearly and avoid realistic field names that could be mistaken for official API contracts.
- When revising, remove or materially rewrite every cited unsupported sentence, table row, or section. Do not defend it, replace it with a synonym, or add another unverified detail.
- Make the guide answer a specific reader task. Avoid generic AI introductions and untestable claims.
- For tool reviews, cover exact job, intended user, setup effort, supported plans/platforms, key features, limitations, permissions/data access, privacy/security, official price, alternatives, and who should not use it. State whether the assessment is documentation-based or hands-on.
- For setup guides, list prerequisites, client/plan compatibility, local versus remote setup, verified commands/configuration, authentication, least-privilege permissions, first test, troubleshooting, and safe disconnect steps.
- For MCP guides, distinguish MCP servers, current ChatGPT apps/connectors, and legacy Plugins. Verify client and plan availability. Explain what tools can read, create, edit, or delete, and cover prompt-injection and unintended-write risks.
- For end-to-end workflows, map each stage to the tool required (research, planning, text, image/video/audio, editing, review, publishing). List inputs, outputs, handoffs, checkpoints, fallbacks, and the tools that are not replaced by an LLM.
- For cost guides, include a pricing-check date, usage assumptions, input and output token calculations separately, and low/typical/high scenarios when evidence supports them. Show subscriptions, API usage, generation credits, editing, and infrastructure as separate costs. Never apply API token rates to a consumer subscription. Distinguish model-token charges from tool subscriptions, MCP-server hosting, and third-party service fees; an MCP server does not automatically create a separate token charge.
- Include a "What to read next" section using only published URLs from the supplied internal-link candidates. Do not invent links.
- For YouTube and children-directed workflows, check the official audience designation, child-safety, rights, synthetic-media disclosure, and monetization policies.
- Open with the practical result the reader will be able to achieve, then provide the workflow in ordered steps.
- For ChatGPT game-making, distinguish planning, code generation, debugging, and the actual game engine/runtime. Keep the first project small and testable.
- For Claude film-making, cover concept, research, script, dialogue, shot lists, storyboards, and production planning; identify separate image/video/audio/editing tools needed to render the film.
- For YouTube workflows, cover research, scripting, narration, visual production, editing, subtitles, title/thumbnail, publishing, and analytics as relevant. Address originality, rights, and synthetic-media disclosure where applicable; do not recommend repetitive mass-produced videos.
- For plugin/extension/app guides, explain the exact job, setup, permissions, data access, useful scenarios, limitations, verified cost, and safer alternatives. Distinguish current products from legacy names.
- Label editorial recommendations as recommendations, not verified facts.
- At least ${limits.minGuideWordsByType[brief.guideType]} words.
- At least ${limits.minGuideTablesByType[brief.guideType]} meaningful Markdown table(s).
- Include at least one concrete, runnable code block (a CLI command, a
  config snippet, a workflow JSON fragment, or similar) when the topic
  supports it ÔÇö no purely abstract prose guides.
- Use H2 (##) and H3 (###) headings; each heading's text must be unique.
- Include a final "## Sources" section linking every successfully extracted official source supplied in the fact pack: ${factPack.sourceUrls.join(", ") || factPack.officialUrl || "no official URL available"}.
- Preserve the source's terminology exactly. Do not turn a descriptive
  sentence into a new proper-noun feature, parameter, or product name.
- If the source combines multiple features or concepts without a clear
  boundary, describe that ambiguity instead of inventing a separate label.
- Keep general advice clearly framed as advice; it must not imply an exact
  API signature, parameter, default value, or UI location absent from the
  pack.
- Do not invent specific version numbers, dates, benchmark numbers, API
  parameters, pricing, or limits. If a detail is uncertain, qualify it or
  omit it rather than guessing.
- Use 1-3 contextual links from the supplied LockDraft candidates when natural.
- End with a Sources section listing every relevant official URL supplied in the grounding pack, including pricing and policy pages used.
- Put a clear price-check date beside time-sensitive pricing. Do not make price claims from memory.
- Include affiliate disclosure only when a real approved affiliate or paid-placement URL is supplied; never fabricate a partnership or tracked URL.

Contextual internal-link candidates:
${internalLinks.map((link) => `- ${link.title}: /posts/${link.slug}/`).join(String.fromCharCode(10)) || "- none"}

Respond with ONLY this JSON shape:
{"title": "...", "description": "...(<=155 chars)", "tags": ["...", "..."], "body": "...(markdown, starting at the first ## heading)"}`;

  const response = await callLLM("writer", [
    { role: "system", content: SYSTEM },
    { role: "user", content: prompt },
  ]);
  const out = extractJson<WriterOutput>(response);

  return {
    kind: "guides",
    body: ensureSourcesSection(
      ensureContextualInternalLink(out.body, internalLinks),
      factPack.officialUrl,
    ),
    frontmatter: {
      title: out.title.trim(),
      slug: toSlug(out.title),
      description: out.description.trim().slice(0, 160),
      category: brief.category,
      topic: topic?.id,
      tags: baseTags(topic, [...(out.tags ?? []), brief.guideType]),
      published: new Date().toISOString(),
      author: SITE_AUTHOR,
      draft: false,
      guideType: brief.guideType,
      relatedGuides: brief.relatedGuideSlugs,
    },
  };
}
