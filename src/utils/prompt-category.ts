const labels: Record<string, string> = {
	"image-generation": "Image Generation",
	"video-production": "AI Video Production",
	"game-development": "Game Development",
	"app-development": "App Development",
	"youtube-creator": "YouTube Creator",
	"film-and-video": "Film & Storytelling",
	"design-branding": "Design & Branding",
	"prompt-engineering": "Prompt Engineering",
	agents: "AI Agents",
	automation: "Automation",
	coding: "Coding",
	writing: "Writing",
	research: "Research",
};

export function getPromptCategoryLabel(category: string): string {
	return (
		labels[category] ??
		category
			.replace(/-/g, " ")
			.replace(/\b\w/g, (letter) => letter.toUpperCase())
	);
}
