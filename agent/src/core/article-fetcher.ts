import { Readability } from "@mozilla/readability";
import { JSDOM } from "jsdom";
import type { SourceItem } from "./types.ts";

const MAX_SOURCE_CHARS = 8000;

/**
 * Extracts readable prose from the response body. Google AI documentation
 * negotiates a Markdown representation when text/markdown is preferred;
 * plain-text/Markdown responses must not be discarded as non-HTML.
 */
export function extractArticleTextFromBody(
	body: string,
	contentType: string,
	url: string,
): string | undefined {
	const type = contentType.toLowerCase();
	const trimmed = body.replace(/^\uFEFF/, "").trim();
	if (!trimmed) return undefined;

	if (type.includes("text/markdown") || type.includes("text/plain")) {
		return trimmed.slice(0, MAX_SOURCE_CHARS);
	}

	if (!type.includes("html") && !type.includes("xhtml")) return undefined;

	try {
		const dom = new JSDOM(trimmed, { url });
		const article = new Readability(dom.window.document).parse();
		const text = article?.textContent?.trim();
		dom.window.close();
		return text ? text.slice(0, MAX_SOURCE_CHARS) : undefined;
	} catch {
		return undefined;
	}
}

/**
 * Downloads a source URL and extracts its main readable text, so the
 * writer works from full context instead of just a feed summary. Google AI
 * docs currently serve Markdown to documentation clients; preferring that
 * representation avoids the client-rendered HTML shell returned to browsers.
 */
export async function fetchArticleText(
	url: string,
): Promise<string | undefined> {
	try {
		const res = await fetch(url, {
			headers: {
				"User-Agent": "Mozilla/5.0 (compatible; LockDraftAgent/0.2)",
				Accept: "text/markdown, text/plain;q=0.9, text/html;q=0.8, */*;q=0.5",
			},
			signal: AbortSignal.timeout(15_000),
		});
		if (!res.ok) return undefined;

		const contentType = res.headers.get("content-type") ?? "";
		const body = await res.text();
		return extractArticleTextFromBody(body, contentType, res.url || url);
	} catch {
		return undefined;
	}
}

/**
 * Picks the best available source text for a candidate: the item's own
 * summary when it's already rich (GitHub's Releases API returns the full
 * release notes body, not just an excerpt — re-scraping the release page
 * there is unnecessary and adds a point of failure). For other source
 * kinds, try scraping the source URL but only prefer it over the existing
 * summary if it's actually more informative.
 */
export async function getSourceText(item: SourceItem): Promise<string> {
	if (item.kind === "github-release") return item.summary;

	const scraped = await fetchArticleText(item.sourceUrl);
	if (scraped && scraped.length > item.summary.length) return scraped;
	return item.summary;
}

/** Best-effort extraction of a page's og:image URL, for the artist role. */
export async function fetchOgImage(url: string): Promise<string | undefined> {
	try {
		const res = await fetch(url, {
			headers: { "User-Agent": "Mozilla/5.0 (compatible; LockDraftAgent/0.2)" },
			signal: AbortSignal.timeout(15_000),
		});
		if (!res.ok) return undefined;
		const html = await res.text();
		const match = html.match(
			/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i,
		);
		return match?.[1];
	} catch {
		return undefined;
	}
}
