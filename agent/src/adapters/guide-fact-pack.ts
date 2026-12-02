import { fetchArticleText } from "../core/article-fetcher.ts";
import { assessSourceReadiness } from "../core/quality/source.ts";
import type { GuideFactPack } from "../core/types.ts";
import type { TopicDefinition } from "./site-context.ts";

const MAX_OFFICIAL_TEXT = 6000;
const MAX_SUPPLEMENTARY_TEXT = 3000;
const MIN_GUIDE_SOURCE_WORDS = 250;

/**
 * Builds a source-first grounding pack. Official Markdown documentation is
 * preserved as Markdown; extracted sources are separated with real newlines
 * so headings, tables, and code examples remain legible to the writer.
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

	const sourceUrls = [
		...new Set([topic.officialUrl, ...(topic.additionalUrls ?? [])]),
	]
		.filter(Boolean)
		.slice(0, 4);
	const fetched = await Promise.all(
		sourceUrls.map(async (url) => ({ url, text: await fetchArticleText(url) })),
	);

	const readyIndex = fetched.findIndex(
		(source) =>
			assessSourceReadiness(source.text ?? "", MIN_GUIDE_SOURCE_WORDS).ready,
	);
	const availableSources = fetched.filter(
		(source): source is { url: string; text: string } =>
			Boolean(source.text?.trim()),
	);
	const combinedText = availableSources
		.map((source) => source.text)
		.join("\n\n");
	const combinedAssessment = assessSourceReadiness(
		combinedText,
		MIN_GUIDE_SOURCE_WORDS,
	);
	const sourceReady = readyIndex >= 0 || combinedAssessment.ready;
	const longestSourceIndex = fetched.reduce(
		(best, source, index, all) =>
			(source.text?.length ?? 0) > (all[best]?.text?.length ?? 0)
				? index
				: best,
		0,
	);
	const primaryIndex = readyIndex >= 0 ? readyIndex : longestSourceIndex;
	const primary = fetched[primaryIndex];
	const sourceAssessment =
		readyIndex >= 0
			? assessSourceReadiness(primary?.text ?? "", MIN_GUIDE_SOURCE_WORDS)
			: combinedAssessment;
	const limitations: string[] = [];

	if (primaryIndex > 0 && readyIndex >= 0) {
		limitations.push(
			"The preferred official page was too short or unavailable; the fact pack uses the first supplementary official source that passed the source-depth check.",
		);
	}
	if (!sourceReady) {
		limitations.push(
			"The combined official source text did not meet the minimum source-depth requirement; do not invent current-specific facts, API names, parameters, version numbers, or prices.",
		);
	} else if (readyIndex < 0 && availableSources.length > 1) {
		limitations.push(
			"No single official page met the source-depth threshold; readiness is based on the combined text of multiple official sources. Keep claims tied to the specific source that supports them.",
		);
	}
	for (const source of fetched) {
		if (!source.text) {
			limitations.push("Official source could not be extracted: " + source.url);
		}
	}

	const verifiedText = [
		"Topic: " + topic.name,
		"Category: " + topic.category,
		"Primary official URL: " + (primary?.url ?? topic.officialUrl),
		"Site description (editorial context, not evidence): " +
			topic.shortDescription,
		...fetched.map((source, index) => {
			const label = index === primaryIndex ? "Primary" : "Supplementary";
			return source.text
				? label +
						" official source (" +
						source.url +
						"):\n" +
						source.text.slice(
							0,
							index === primaryIndex
								? MAX_OFFICIAL_TEXT
								: MAX_SUPPLEMENTARY_TEXT,
						)
				: "Official source unavailable (" + source.url + ")";
		}),
	].join("\n\n");

	return {
		topicName: topic.name,
		topicId: topic.id,
		category: topic.category,
		officialUrl: primary?.url ?? topic.officialUrl,
		sourceUrls: availableSources.map((source) => source.url),
		verifiedText,
		limitations,
		sourceReady,
		...(sourceAssessment.reason
			? { sourceReason: sourceAssessment.reason }
			: {}),
	};
}
