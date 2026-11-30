import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { sitePath } from "../../agent.config.ts";

export interface ArticleCoverInput {
  slug: string;
  title: string;
  description?: string;
  category?: string;
  tags?: string[];
  body?: string;
}

const OUTPUT_DIR = path.join(sitePath, "public", "images", "posts");
const IMAGE_MODEL = process.env.LOCKDRAFT_IMAGE_MODEL ?? "gemini-3.1-flash-lite-image";
const WIDTH = 1200;
const HEIGHT = 630;

type VisualTheme = {
  key: string;
  label: string;
  background: string;
  accent: string;
  secondary: string;
};

const THEMES: VisualTheme[] = [
  { key: "game", label: "GAME DEVELOPMENT", background: "#10152d", accent: "#8b7cff", secondary: "#45d9df" },
  { key: "film", label: "FILM & VIDEO", background: "#17151b", accent: "#ffb45c", secondary: "#f36e83" },
  { key: "youtube", label: "YOUTUBE CREATION", background: "#1c1020", accent: "#ff5268", secondary: "#ffb35c" },
  { key: "tools", label: "AI TOOLS & EXTENSIONS", background: "#0b2025", accent: "#49d4c5", secondary: "#85a7ff" },
  { key: "automation", label: "AI AUTOMATION", background: "#101d2b", accent: "#4cc9f0", secondary: "#85e0b4" },
  { key: "prompt", label: "PROMPT ENGINEERING", background: "#19152c", accent: "#ad8cff", secondary: "#5ed2ea" },
  { key: "news", label: "AI FIELD NOTES", background: "#111b2b", accent: "#7ca7ff", secondary: "#61dbc4" },
];

function pickTheme(input: ArticleCoverInput): VisualTheme {
  const text = [input.title, input.description, input.category, ...(input.tags ?? [])].join(" ").toLowerCase();
  if (/game|gaming|unity|unreal|godot|gameplay|video game/.test(text)) return THEMES[0]!;
  if (/film|movie|cinema|screenplay|storyboard|claude/.test(text)) return THEMES[1]!;
  if (/youtube|channel|creator|shorts|thumbnail|video content/.test(text)) return THEMES[2]!;
  if (/plugin|extension|mcp|connector|apps in chatgpt|tool directory/.test(text)) return THEMES[3]!;
  if (/n8n|automation|workflow|zapier|make\.com/.test(text)) return THEMES[4]!;
  if (/prompt|system message|prompting/.test(text)) return THEMES[5]!;
  return THEMES[6]!;
}

function escapeXml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;",
  })[char] ?? char);
}

function wrapText(value: string, maxChars: number, maxLines: number): string[] {
  const words = value.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    const clipped = lines.slice(0, maxLines);
    clipped[maxLines - 1] = `${clipped[maxLines - 1]!.replace(/[.,;:!?-]?$/, "")}…`;
    return clipped;
  }
  return lines;
}

function hash(value: string): number {
  let result = 2166136261;
  for (let i = 0; i < value.length; i++) {
    result ^= value.charCodeAt(i);
    result = Math.imul(result, 16777619);
  }
  return result >>> 0;
}

function makeSubjectGraphic(theme: VisualTheme, seed: number): string {
  const offset = seed % 37;
  switch (theme.key) {
    case "game":
      return `
        <g transform="translate(785 120)">
          <path d="M52 195 L103 88 L225 24 L350 95 L296 209 L174 274 Z" fill="${theme.accent}" opacity=".16" stroke="${theme.accent}" stroke-width="3"/>
          <path d="M103 88 L174 145 L296 95 M174 145 L174 274 M174 145 L350 95" fill="none" stroke="${theme.secondary}" stroke-width="4" opacity=".8"/>
          <path d="M174 145 L225 24 M296 95 L350 95" stroke="#fff" stroke-width="2" opacity=".35"/>
          <g transform="translate(100 300) rotate(-8)">
            <rect x="0" y="0" width="265" height="128" rx="42" fill="#202944" stroke="${theme.secondary}" stroke-width="5"/>
            <path d="M60 45 V83 M41 64 H79" stroke="${theme.secondary}" stroke-width="10" stroke-linecap="round"/>
            <circle cx="200" cy="53" r="10" fill="${theme.accent}"/><circle cx="227" cy="78" r="10" fill="${theme.accent}"/>
            <path d="M119 62 h28" stroke="#d8e2ff" stroke-width="7" stroke-linecap="round"/>
          </g>
        </g>`;
    case "film":
      return `
        <g transform="translate(790 125) rotate(-7 170 170)">
          <rect x="20" y="65" width="335" height="235" rx="17" fill="#25232c" stroke="${theme.accent}" stroke-width="5"/>
          <path d="M20 65 L90 20 H420 L355 65 Z" fill="#4a3030" stroke="${theme.accent}" stroke-width="5"/>
          <path d="M100 20 L135 65 M190 20 L225 65 M280 20 L315 65" stroke="${theme.secondary}" stroke-width="13"/>
          <rect x="55" y="115" width="265" height="145" rx="9" fill="#10141f" stroke="${theme.secondary}" stroke-width="3"/>
          <path d="M90 220 L155 150 L195 188 L240 130 L290 220 Z" fill="${theme.accent}" opacity=".55"/>
          <circle cx="245" cy="148" r="18" fill="${theme.secondary}" opacity=".9"/>
          <path d="M40 310 h300" stroke="#fff" stroke-width="5" opacity=".25"/>
        </g>`;
    case "youtube":
      return `
        <g transform="translate(830 130)">
          <rect x="0" y="25" width="300" height="205" rx="42" fill="#342037" stroke="${theme.accent}" stroke-width="6"/>
          <path d="M123 78 L123 178 L215 128 Z" fill="${theme.accent}"/>
          <rect x="25" y="260" width="340" height="16" rx="8" fill="#fff" opacity=".15"/>
          <rect x="25" y="260" width="215" height="16" rx="8" fill="${theme.secondary}"/>
          <rect x="25" y="300" width="270" height="16" rx="8" fill="#fff" opacity=".1"/>
          <rect x="25" y="300" width="148" height="16" rx="8" fill="${theme.accent}" opacity=".75"/>
          <g transform="translate(20 350)"><rect width="75" height="52" rx="8" fill="${theme.secondary}" opacity=".8"/><rect x="88" width="75" height="52" rx="8" fill="${theme.accent}" opacity=".65"/><rect x="176" width="75" height="52" rx="8" fill="#fff" opacity=".18"/></g>
        </g>`;
    case "tools":
      return `
        <g transform="translate(805 115)">
          <rect x="20" y="35" width="145" height="145" rx="25" fill="${theme.accent}" opacity=".18" stroke="${theme.accent}" stroke-width="4"/>
          <rect x="190" y="35" width="145" height="145" rx="25" fill="${theme.secondary}" opacity=".16" stroke="${theme.secondary}" stroke-width="4"/>
          <rect x="105" y="215" width="145" height="145" rx="25" fill="#fff" opacity=".08" stroke="#d4e9ee" stroke-width="4"/>
          <path d="M164 108 H190 M262 180 V215 M180 180 V215" stroke="#d9ffff" stroke-width="8" stroke-linecap="round"/>
          <path d="M80 105 h25 M92 92 v26 M245 105 h35 M262 88 v34" stroke="${theme.accent}" stroke-width="7" stroke-linecap="round"/>
          <path d="M150 285 h55 M177 258 v54" stroke="${theme.secondary}" stroke-width="8" stroke-linecap="round"/>
        </g>`;
    case "automation":
      return `
        <g transform="translate(805 130)">
          <path d="M55 110 H160 V35 H265 M160 110 V275 H270" stroke="${theme.secondary}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="0" y="70" width="110" height="80" rx="18" fill="#1c3347" stroke="${theme.accent}" stroke-width="5"/>
          <rect x="220" y="0" width="120" height="75" rx="18" fill="#1c3347" stroke="${theme.secondary}" stroke-width="5"/>
          <rect x="215" y="235" width="130" height="80" rx="18" fill="#1c3347" stroke="${theme.accent}" stroke-width="5"/>
          <circle cx="55" cy="110" r="12" fill="${theme.accent}"/><circle cx="278" cy="38" r="12" fill="${theme.secondary}"/><circle cx="280" cy="275" r="12" fill="${theme.accent}"/>
          <path d="M130 188 h60 l-14 -14 m14 14 l-14 14" fill="none" stroke="#fff" stroke-width="5" opacity=".65"/>
        </g>`;
    case "prompt":
      return `
        <g transform="translate(820 120)">
          <rect x="15" y="20" width="315" height="340" rx="26" fill="#25213d" stroke="${theme.accent}" stroke-width="4"/>
          <path d="M55 88 l-22 24 22 24 M100 136 h95 M55 190 h215 M55 238 h172 M55 286 h205" stroke="${theme.secondary}" stroke-width="9" stroke-linecap="round" fill="none"/>
          <circle cx="270" cy="90" r="34" fill="${theme.accent}" opacity=".28" stroke="${theme.accent}" stroke-width="3"/>
          <path d="M270 68 v44 M248 90 h44" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
        </g>`;
    default:
      return `
        <g transform="translate(835 130)">
          <rect x="15" y="25" width="290" height="290" rx="44" fill="#24334d" stroke="${theme.accent}" stroke-width="5"/>
          <path d="M80 100 H235 M80 155 H200 M80 210 H235" stroke="${theme.secondary}" stroke-width="8" stroke-linecap="round"/>
          <circle cx="80" cy="100" r="12" fill="${theme.accent}"/><circle cx="235" cy="155" r="12" fill="${theme.accent}"/><circle cx="80" cy="210" r="12" fill="${theme.accent}"/>
          <path d="M160 25 v-50 M305 170 h65 M15 170 h-45" stroke="${theme.secondary}" stroke-width="5" opacity=".6"/>
        </g>`;
  }
}

function makeBackground(input: ArticleCoverInput, theme: VisualTheme): Buffer {
  const seed = hash(input.slug);
  const particles = Array.from({ length: 26 }, (_, index) => {
    const x = 700 + ((seed + index * 83) % 510);
    const y = 24 + ((seed >>> (index % 16)) + index * 41) % 570;
    const radius = 2 + ((seed + index * 7) % 5);
    const opacity = 0.12 + ((seed + index * 3) % 30) / 100;
    return `<circle cx="${x}" cy="${y}" r="${radius}" fill="${index % 2 ? theme.accent : theme.secondary}" opacity="${opacity.toFixed(2)}"/>`;
  }).join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${theme.background}"/><stop offset="1" stop-color="#080d18"/></linearGradient>
      <radialGradient id="glow"><stop stop-color="${theme.accent}" stop-opacity=".28"/><stop offset="1" stop-color="${theme.accent}" stop-opacity="0"/></radialGradient>
      <pattern id="grid" width="42" height="42" patternUnits="userSpaceOnUse"><path d="M42 0H0V42" fill="none" stroke="#fff" stroke-opacity=".045" stroke-width="1"/></pattern>
    </defs>
    <rect width="1200" height="630" fill="url(#bg)"/>
    <ellipse cx="1000" cy="320" rx="390" ry="360" fill="url(#glow)"/>
    <rect width="1200" height="630" fill="url(#grid)"/>
    <path d="M720 0 L1200 0 L1200 630 L880 630 Z" fill="${theme.accent}" opacity=".035"/>
    ${particles}
    ${makeSubjectGraphic(theme, seed)}
  </svg>`;
  return Buffer.from(svg);
}

function makeOverlay(input: ArticleCoverInput, theme: VisualTheme): Buffer {
  const titleLines = wrapText(input.title, 25, 3);
  const titleSize = input.title.length > 65 ? 49 : input.title.length > 43 ? 55 : 62;
  const startY = titleLines.length === 1 ? 320 : titleLines.length === 2 ? 270 : 228;
  const title = titleLines.map((line, index) =>
    `<text x="68" y="${startY + index * (titleSize + 16)}" font-family="Arial, Helvetica, sans-serif" font-size="${titleSize}" font-weight="700" fill="#ffffff">${escapeXml(line)}</text>`
  ).join("");
  const category = escapeXml((input.category || theme.label).toUpperCase().slice(0, 30));
  const description = escapeXml((input.description || "Practical workflows, clear explanations, and tools worth knowing.").slice(0, 100));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
    <defs>
      <linearGradient id="shade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#070b14" stop-opacity=".98"/><stop offset=".53" stop-color="#070b14" stop-opacity=".82"/><stop offset=".78" stop-color="#070b14" stop-opacity=".12"/><stop offset="1" stop-color="#070b14" stop-opacity="0"/></linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#shade)"/>
    <rect x="68" y="74" width="8" height="36" rx="4" fill="${theme.accent}"/>
    <text x="96" y="101" font-family="Arial, Helvetica, sans-serif" font-size="23" font-weight="700" letter-spacing="3" fill="${theme.secondary}">LOCKDRAFT</text>
    <text x="68" y="166" font-family="Arial, Helvetica, sans-serif" font-size="17" font-weight="700" letter-spacing="2.2" fill="${theme.accent}">${category}</text>
    ${title}
    <path d="M68 492 H146" stroke="${theme.accent}" stroke-width="5" stroke-linecap="round"/>
    <text x="68" y="535" font-family="Arial, Helvetica, sans-serif" font-size="21" fill="#d7deea" opacity=".9">${description}</text>
    <text x="68" y="584" font-family="Arial, Helvetica, sans-serif" font-size="16" letter-spacing="2" fill="#8d9bb2">LOCKDRAFT.COM</text>
  </svg>`;
  return Buffer.from(svg);
}

function buildImagePrompt(input: ArticleCoverInput, theme: VisualTheme): string {
  const subject = [input.title, input.description, (input.body ?? "").slice(0, 900)]
    .filter(Boolean)
    .join("\n");
  return `Create a premium editorial cover photograph / cinematic 3D key visual for an English technology publication.
Article subject and context:
${subject}

Visual direction: ${theme.label}. Interpret the article's specific subject as one clear, recognizable visual metaphor or scene. The main subject must be on the RIGHT half of the 16:9 canvas. Keep the LEFT 55 percent dark, calm, low-detail negative space for a headline that will be typeset later. Use strong art direction, rich but restrained lighting, crisp depth, professional magazine quality, high contrast, and clear focal hierarchy. Avoid generic AI-brain imagery unless the article is specifically about AI models or neural networks. No text, no letters, no numbers, no logos, no watermarks, no interface screenshots, no brand trademarks. Horizontal 16:9 composition.`;
}

async function requestGeminiImage(input: ArticleCoverInput, theme: VisualTheme): Promise<Buffer | null> {
  const apiKey = process.env.GEMINI_IMAGE_API_KEY;
  if (!apiKey) return null;

  const response = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify({
      model: IMAGE_MODEL,
      input: buildImagePrompt(input, theme),
      response_format: {
        type: "image",
        mime_type: "image/png",
        aspect_ratio: "16:9",
        image_size: "1K",
      },
    }),
    signal: AbortSignal.timeout(90000),
  });

  if (!response.ok) {
    const detail = (await response.text()).slice(0, 500);
    throw new Error(`Gemini image API returned HTTP ${response.status}: ${detail}`);
  }

  const payload = await response.json() as {
    output_image?: { data?: string };
    steps?: Array<{ content?: Array<{ type?: string; data?: string }> }>;
  };
  const encoded = payload.output_image?.data
    ?? payload.steps?.flatMap((step) => step.content ?? []).find((item) => item.type === "image" && item.data)?.data;
  if (!encoded) throw new Error("Gemini image response contained no image payload.");
  return Buffer.from(encoded, "base64");
}

/**
 * Creates a social-ready 1200x630 JPEG. AI generation is opt-in through
 * GEMINI_IMAGE_API_KEY; without it, a locally rendered editorial cover is
 * created at no API cost. An API failure never blocks article publication.
 */
export async function generateArticleCover(input: ArticleCoverInput): Promise<string> {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  const safeSlug = input.slug.replace(/[^a-z0-9-]/gi, "-").replace(/-+/g, "-").replace(/^-|-$/g, "").slice(0, 90);
  const filename = `${safeSlug || "article"}.jpg`;
  const destination = path.join(OUTPUT_DIR, filename);
  const theme = pickTheme(input);

  if (await fs.access(destination).then(() => true).catch(() => false)) {
    return `/images/posts/${filename}`;
  }

  let background: Buffer | null = null;
  try {
    background = await requestGeminiImage(input, theme);
    if (background) console.log(`[Cover] AI background generated for ${safeSlug}.`);
  } catch (error) {
    console.warn(`[Cover] AI image unavailable for ${safeSlug}; using local artwork. ${(error as Error).message}`);
  }

  if (!background) {
    background = makeBackground(input, theme);
  }

  await sharp(background)
    .resize(WIDTH, HEIGHT, { fit: "cover", position: "attention" })
    .composite([{ input: makeOverlay(input, theme), blend: "over" }])
    .jpeg({ quality: 88, progressive: true, mozjpeg: true })
    .toFile(destination);

  return `/images/posts/${filename}`;
}
