import { fetchArticleText } from "../core/article-fetcher.ts";
import { assessSourceReadiness } from "../core/quality/source.ts";
import type { TopicDefinition } from "./site-context.ts";
import type { GuideFactPack } from "../core/types.ts";

const MAX_OFFICIAL_TEXT = 6000;
const MIN_GUIDE_SOURCE_WORDS = 250;

/**
 * Builds a small grounding pack for guide generation. The pack is deliberately
 * source-first: if the official page is unavailable, the writer is told what
 * it cannot safely claim instead of being given fabricated replacement facts.
 */
export async function buildGuideFactPack(
  topic: TopicDefinition | undefined,
): Promise<GuideFactPack> {
  if (!topic) {
    return {
      topicName: "Unknown topic",
      topicId: "unknown",
      category: "unknown",
      officialUrl: "",
      sourceUrls: [],
      verifiedText: "No topic definition was available.",
      limitations: ["Do not make exact topic-specific claims."],
      sourceReady: false,
      sourceReason: "topic definition was unavailable",
    };
  }

  const sourceUrls = [...new Set([topic.officialUrl, ...(topic.additionalUrls ?? [])])].slice(0, 4);
  const fetched = await Promise.all(
    sourceUrls.map(async (url) => ({ url, text: await fetchArticleText(url) })),
  );
  const readyIndex = fetched.findIndex(
    (source) => assessSourceReadiness(source.text ?? "", MIN_GUIDE_SOURCE_WORDS).ready,
  );
  const primaryIndex = readyIndex >= 0 ? readyIndex : 0;
  const primary = fetched[primaryIndex];
  const sourceAssessment = assessSourceReadiness(primary?.text ?? "", MIN_GUIDE_SOURCE_WORDS);
  const limitations: string[] = [];

  if (primaryIndex > 0) {
    limitations.push(
      "The preferred official page could not be extracted with enough detail; the fact pack uses the first supplementary official source that passed the source-depth check.",
    );
  }
  if (!primary?.text) {
    limitations.push(
      "No official page met the minimum source-depth requirement; do not invent current-specific facts, API names, parameters, version numbers, or prices.",
    );
  }
  for (const source of fetched) {
    if (!source.text) limitations.push("Official source could not be extracted: " + source.url);
  }

  const verifiedText = [
    "Topic: " + topic.name,
    "Category: " + topic.category,
    "Primary official URL: " + (primary?.url ?? topic.officialUrl),
    "Site description: " + topic.shortDescription,
    ...fetched.map((source, index) => {
      const label = index === primaryIndex ? "Primary" : "Supplementary";
      return source.text
        ? label + " official source (" + source.url + "):\\n" + source.text.slice(0, index === primaryIndex ? MAX_OFFICIAL_TEXT : 3000)
        : "Official source unavailable (" + source.url + ")";
    }),
  ].join("\\n\\n");

  return {
    topicName: topic.name,
    topicId: topic.id,
    category: topic.category,
    officialUrl: primary?.url ?? topic.officialUrl,
    sourceUrls: fetched.filter((source) => Boolean(source.text)).map((source) => source.url),
    verifiedText,
    limitations,
    sourceReady: sourceAssessment.ready,
    ...(sourceAssessment.reason ? { sourceReason: sourceAssessment.reason } : {}),
  };
}
