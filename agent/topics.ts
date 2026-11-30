// LockDraft's topic/category registry for the content agent. This is the
// AI/automation equivalent of Metarotation's games.ts + categories.ts: the
// axis the planner uses to find coverage gaps and the axis the writer uses
// for grounding context (officialUrl → guide-fact-pack.ts).
//
// officialUrl should point at a docs/changelog/blog page with enough real
// prose for Readability to extract (see guide-fact-pack.ts's
// MIN_GUIDE_SOURCE_WORDS) — a marketing landing page usually won't qualify.
// Every URL below was checked with `npx tsx fetch-test.mjs <url>` (a small
// scratch script using article-fetcher.ts's own Readability extraction) on
// 2026-09-24 and cleared the 250-word floor; several obvious first choices
// (news/blog index pages, client-rendered SPA docs like LangChain's or
// Zapier's help center) did not and were swapped for a deeper page. Re-run
// that check before changing any of these.

export interface TopicDefinition {
  id: string;
  name: string;
  category: string;
  officialUrl: string;
  shortDescription: string;
}

export interface CategoryDefinition {
  id: string;
  name: string;
  slug: string;
}

// Every category here must have at least one topic pointing at it (see
// `topics` below) — planGuideCandidates in roles/planner.ts only generates
// guide candidates for a category by filtering topics whose `category`
// matches its id, so an orphaned category id would silently never produce
// any guides.
export const categories: CategoryDefinition[] = [
  { id: "ai-news", name: "AI News", slug: "ai-news" },
  { id: "agents", name: "Agents", slug: "agents" },
  { id: "automation", name: "Automation", slug: "automation" },
  { id: "tutorials", name: "Tutorials", slug: "tutorials" },
  { id: "ai-creation", name: "AI Creation", slug: "ai-creation" },
  { id: "youtube-creation", name: "YouTube & Creator Workflows", slug: "youtube-creator-workflows" },
  { id: "ai-tools", name: "AI Tools & Extensions", slug: "ai-tools-extensions" },
];

// Closed vocabulary: a model run may reuse these tags, but may not invent
// new case variants or near-duplicate taxonomy entries on its own.
export const postTagInventory = [
  "agent-frameworks", "AI", "AI Agents", "AI Development", "ai-agents",
  "ai-models", "ai-news", "anthropic", "API", "api-integration",
  "api-updates", "Apple Silicon", "automation", "aws-bedrock", "claude",
  "claude-code", "Developer Tools", "developer-guide", "developer-tools",
  "GPT-6", "huggingface", "langchain", "LLM", "llm-api", "llm-frameworks",
  "local-inference", "MCP", "model-release", "n8n", "Ollama", "Open Source",
  "Open Source LLMs", "open-source-llms", "OpenAI", "prompt-caching", "Python",
  "python-sdk", "realtime-api", "research", "SDK", "Speculative Decoding",
  "tool-update", "tutorial", "Vision Language Models", "Workflow Automation",
] as const;

// Categories for the separate `prompts` collection (src/content/prompts/,
// reusable fill-in-the-blank prompt templates — not blog posts). This uses
// the existing human-written prompts' own lowercase vocabulary, which is
// deliberately a different (smaller, flatter) taxonomy than `categories`
// above: prompts are organized by task type, not by AI-product topic, so
// there's no natural mapping to `topics`/`categories`. See
// roles/prompt-planner.ts for how these are rotated through.
export const promptCategories: string[] = [
  "image-generation",
  "video-production",
  "game-development",
  "app-development",
  "youtube-creator",
  "film-and-video",
  "design-branding",
  "coding",
  "agents",
  "automation",
  "writing",
  "research",
  "prompt-engineering",
];

// Closed vocabulary for prompt tags. Prompt tags describe reusable task
// shapes, not vendors; unknown or case-variant tags are rejected before write.
export const promptTagInventory = [
  "agents", "architecture", "automation", "bug-reports", "clarity",
  "code-review", "decision-making", "debugging", "diagnostics", "editing",
  "error-handling", "errors", "explanation", "function-calling", "incident-response",
  "json-parsing", "learning", "mcp", "meetings", "n8n", "onboarding",
  "planning", "postmortem", "productivity", "prompt-engineering", "prompt-injection",
  "pull-requests", "qa", "quality", "rag", "reliability", "research",
  "retrieval", "root-cause-analysis", "security", "stack-trace", "structured-output",
  "system-prompt", "testing", "tool-use", "trade-offs", "troubleshooting",
  "workflow-audit", "workflow-design", "writing", "zapier", "make",
  "image-generation", "art-direction", "composition", "visual-design",
  "ai-video", "shot-list", "storyboard", "continuity", "game-development",
  "prototype", "game-design", "coding", "app-development", "product-spec",
  "youtube", "content-planning", "video-script", "thumbnail", "filmmaking",
  "screenplay", "story-development", "branding", "graphic-design", "social-media",
  "visual-identity",
] as const;

export const topics: TopicDefinition[] = [
  {
    id: "claude",
    name: "Claude",
    category: "ai-news",
    officialUrl: "https://docs.claude.com/en/docs/build-with-claude/overview",
    shortDescription: "Anthropic's Claude model family and Claude Code.",
  },
  {
    id: "openai",
    name: "OpenAI / GPT",
    category: "ai-news",
    officialUrl: "https://platform.openai.com/docs/guides/text",
    shortDescription: "OpenAI's GPT models, tools, and API.",
  },
  {
    id: "gemini",
    name: "Gemini",
    category: "ai-news",
    officialUrl: "https://ai.google.dev/gemini-api/docs/text-generation",
    shortDescription: "Google DeepMind's Gemini models and AI products.",
  },
  {
    id: "open-source-llms",
    name: "Open-source LLMs",
    category: "ai-news",
    officialUrl: "https://huggingface.co/docs/transformers/quicktour",
    shortDescription: "Open-weight models (Llama, Qwen, DeepSeek, Mistral) and local inference.",
  },
  {
    id: "claude-code",
    name: "Claude Code & AI coding agents",
    category: "agents",
    officialUrl: "https://docs.claude.com/en/docs/claude-code/overview",
    shortDescription: "Claude Code, Cursor, and other agentic coding tools.",
  },
  {
    id: "ai-agents",
    name: "AI agents & agent frameworks",
    category: "agents",
    officialUrl: "https://docs.claude.com/en/docs/agents-and-tools/tool-use/overview",
    shortDescription: "Agent architectures, tool use, and orchestration frameworks.",
  },
  {
    id: "mcp",
    name: "Model Context Protocol",
    category: "agents",
    officialUrl: "https://modelcontextprotocol.io/docs/concepts/architecture",
    shortDescription: "MCP servers, clients, and the tool-calling ecosystem around it.",
  },
  {
    id: "n8n",
    name: "n8n",
    category: "automation",
    officialUrl: "https://docs.n8n.io/try-it-out/quickstart/",
    shortDescription: "Self-hostable workflow automation with n8n.",
  },
  {
    id: "make-zapier",
    name: "Make & Zapier",
    category: "automation",
    // Both vendors' help centers/community sites are client-rendered SPAs
    // that Readability can't extract from server HTML (verified
    // 2026-09-24 — every help.zapier.com/community.make.com URL tried
    // returned 0 words). Zapier's blog index is the only reachable page
    // with enough static prose; it's a rotating list rather than a stable
    // reference, so re-check this one more often than the others and swap
    // it for a real docs page if either vendor ships one that
    // server-renders content.
    officialUrl: "https://zapier.com/blog",
    shortDescription: "No-code automation platforms: Make (Integromat) and Zapier.",
  },
  {
    id: "rag",
    name: "RAG & retrieval",
    category: "agents",
    officialUrl: "https://docs.llamaindex.ai/en/stable/understanding/rag/",
    shortDescription: "Retrieval-augmented generation, vector search, and grounding.",
  },
  {
    id: "prompt-engineering",
    name: "Prompt engineering",
    category: "tutorials",
    officialUrl: "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/be-clear-and-direct",
    shortDescription: "Structuring prompts and system messages for reliable output.",
  },
  {
    id: "chatgpt-game-dev",
    name: "Making games with ChatGPT",
    category: "ai-creation",
    officialUrl: "https://developers.openai.com/codex/overview",
    shortDescription: "Using ChatGPT and coding agents to plan, prototype, debug, and improve small games.",
  },
  {
    id: "claude-film-production",
    name: "Making films with Claude",
    category: "ai-creation",
    officialUrl: "https://docs.claude.com/en/docs/build-with-claude/overview",
    shortDescription: "Developing film concepts, scripts, scenes, dialogue, storyboards, and production plans with Claude.",
  },
  {
    id: "ai-video-generation",
    name: "AI video and visual generation",
    category: "ai-creation",
    officialUrl: "https://ai.google.dev/gemini-api/docs/video",
    shortDescription: "AI video, image, voice, and editing tools, including model capabilities and limitations.",
  },
  {
    id: "youtube-ai-workflows",
    name: "AI workflows for YouTube creators",
    category: "youtube-creation",
    officialUrl: "https://support.google.com/youtube/answer/14328491?hl=en",
    shortDescription: "Research, scripting, narration, visuals, editing, thumbnails, metadata, and responsible AI disclosure.",
  },
  {
    id: "ai-tools-extensions",
    name: "AI plugins, apps, and extensions",
    category: "ai-tools",
    officialUrl: "https://help.openai.com/en/articles/11487775-apps-in-chatgpt",
    shortDescription: "What AI extensions, ChatGPT apps, connectors, and browser add-ons do, and when they are useful.",
  },
];
