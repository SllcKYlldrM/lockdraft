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
  /** Additional official setup, policy, or pricing pages used for factual grounding. */
  additionalUrls?: string[];
  /** Other topic IDs whose published guides should be linked as next steps. */
  relatedTopics?: string[];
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
  { id: "how-to", name: "How-To Guides", slug: "how-to-guides" },
  { id: "tool-reviews", name: "AI Tool Reviews", slug: "ai-tool-reviews" },
  { id: "mcp-integrations", name: "MCP & Integrations", slug: "mcp-integrations" },
  { id: "ai-workflows", name: "AI Workflows", slug: "ai-workflows" },
  { id: "ai-costs", name: "AI Costs & Pricing", slug: "ai-costs-pricing" },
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
  "ai-how-to-basics", "mcp-server-setup", "ai-video-generation", "youtube-ai-workflows",
  "ai-tools-extensions", "ai-video-production", "ai-costs", "ai-creator-costs", "ai-app-building",
  "tool-review", "setup-guide", "use-case-workflow", "cost-guide",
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
    category: "tool-reviews",
    officialUrl: "https://ai.google.dev/gemini-api/docs/video.md",
    additionalUrls: ["https://ai.google.dev/gemini-api/docs/pricing.md"],
    relatedTopics: ["ai-video-production", "youtube-ai-workflows", "ai-costs"],
    shortDescription: "AI video generation tools, output controls, usage limits, pricing, and production fit.",
  },
  {
    id: "youtube-ai-workflows",
    name: "AI workflows for YouTube creators",
    category: "ai-workflows",
    officialUrl: "https://support.google.com/youtube/answer/14328491?hl=en",
    additionalUrls: [
      "https://support.google.com/youtube/answer/9527654?hl=en",
      "https://support.google.com/youtube/answer/9632097?hl=en",
    ],
    relatedTopics: ["ai-video-generation", "ai-costs", "ai-tools-extensions"],
    shortDescription: "End-to-end YouTube creation, including audience settings, child-directed content, AI disclosure, production, and publishing.",
  },
  {
    id: "ai-tools-extensions",
    name: "AI plugins, apps, and extensions",
    category: "tool-reviews",
    officialUrl: "https://help.openai.com/en/articles/11487775-apps-in-chatgpt",
    additionalUrls: [
      "https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt",
      "https://help.openai.com/en/articles/12515353-building-with-the-apps-sdk",
    ],
    relatedTopics: ["mcp-server-setup", "ai-costs"],
    shortDescription: "AI apps, connectors, extensions, permissions, setup requirements, limitations, and practical use cases.",
  },
  {
    id: "ai-how-to-basics",
    name: "Practical AI How-To Guides",
    category: "how-to",
    officialUrl: "https://platform.openai.com/docs/guides/text",
    additionalUrls: ["https://help.openai.com/en/articles/11487775-apps-in-chatgpt"],
    relatedTopics: ["ai-tools-extensions", "mcp-server-setup", "ai-costs"],
    shortDescription: "Step-by-step methods for turning repeatable everyday tasks into safe, useful AI-assisted workflows.",
  },
  {
    id: "mcp-server-setup",
    name: "MCP Server Setup & Practical Integrations",
    category: "mcp-integrations",
    officialUrl: "https://modelcontextprotocol.io/docs/concepts/architecture",
    additionalUrls: ["https://developers.openai.com/api/docs/guides/tools-connectors-mcp", "https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt"],
    relatedTopics: ["ai-tools-extensions", "n8n", "ai-costs"],
    shortDescription: "How to find, install, configure, permission, test, secure, and use MCP servers in real workflows.",
  },
  {
    id: "ai-video-production",
    name: "AI Video Production Workflows",
    category: "ai-workflows",
    officialUrl: "https://ai.google.dev/gemini-api/docs/video.md",
    additionalUrls: ["https://ai.google.dev/gemini-api/docs/pricing.md"],
    relatedTopics: ["ai-video-generation", "youtube-ai-workflows", "ai-costs"],
    shortDescription: "Plan and produce videos from scripts and shots through generation, voice, editing, and delivery.",
  },
  {
    id: "ai-costs",
    name: "AI API Costs, Subscriptions & Credits",
    category: "ai-costs",
    officialUrl: "https://developers.openai.com/api/docs/pricing",
    additionalUrls: ["https://platform.claude.com/docs/en/about-claude/pricing", "https://ai.google.dev/gemini-api/docs/pricing.md"],
    relatedTopics: ["ai-video-generation", "ai-video-production", "youtube-ai-workflows", "ai-tools-extensions"],
    shortDescription: "Compare API token rates, consumer subscriptions, video/image credits, and realistic workflow budgets.",
  },
  {
    id: "ai-creator-costs",
    name: "AI Creator Production Costs",
    category: "ai-costs",
    officialUrl: "https://ai.google.dev/gemini-api/docs/pricing.md",
    additionalUrls: [
      "https://developers.openai.com/api/docs/pricing",
      "https://platform.claude.com/docs/en/about-claude/pricing",
    ],
    relatedTopics: ["ai-costs", "ai-video-production", "youtube-ai-workflows", "ai-video-generation"],
    shortDescription: "Budget a real creator pipeline across research, text, image, video, voice, editing, and publishing tools.",
  },
  {
    id: "ai-app-building",
    name: "Building Apps & Games with AI",
    category: "ai-workflows",
    officialUrl: "https://developers.openai.com/codex/overview",
    relatedTopics: ["ai-tools-extensions", "ai-costs"],
    shortDescription: "Use coding agents to plan, build, test, debug, and ship small applications and game prototypes.",
  },
];
