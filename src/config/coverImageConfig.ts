import type { CoverImageConfig } from "../types/coverImageConfig";

/**
 * Article covers are first-class content assets. Each post uses a locally
 * hosted 1200x630 JPG for article cards, article pages and social previews.
 * Random remote image APIs remain disabled.
 */
export const coverImageConfig: CoverImageConfig = {
	enableInPost: true,
	enableInPostOverlay: false,
	showLoading: false,
	randomCoverImage: {
		enable: false,
		apis: [],
	},
};
