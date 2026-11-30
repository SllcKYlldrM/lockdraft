import {
	type NavBarConfig,
	type NavBarLink,
	type NavBarSearchConfig,
	NavBarSearchMethod,
} from "../types/navBarConfig";

// ============================================================================
// 导航栏配置 - 根据顺序动态生成导航栏链接
// NavBar Configuration - Dynamically generate navigation bar links based on order
// ============================================================================
const getDynamicNavBarConfig = (): NavBarConfig => {
	// 基础导航栏链接
	const links: NavBarLink[] = [];

	// 主页
	links.push(LinkPresets.Home);

	// 文章入口
	links.push({
		name: "Articles",
		url: "/archive/",
		icon: "material-symbols:article",
	});

	links.push(LinkPresets.HowToGuides);
	links.push(LinkPresets.ToolReviews);
	links.push(LinkPresets.MCPIntegrations);
	links.push(LinkPresets.AIWorkflows);
	links.push(LinkPresets.AICosts);

	// 提示词库
	links.push(LinkPresets.Prompts);

	// 关于页面
	links.push(LinkPresets.About);

	return { links } as NavBarConfig;
};

// 导航搜索配置
export const navBarSearchConfig: NavBarSearchConfig = {
	method: NavBarSearchMethod.PageFind,
};

// ============================================================================
// 链接预设 - 可自由自定义导航栏链接的名称、图标和URL
// Link Presets - Allows free customization of the name, icon, and URL of navigation bar links
// ============================================================================
export const LinkPresets: Record<string, NavBarLink> = {
	Home: {
		name: "Home",
		url: "/",
		icon: "material-symbols:home",
	},
	Archive: {
		name: "Archive",
		url: "/archive/",
		icon: "material-symbols:archive",
	},
	AINews: {
		name: "AI News",
		url: "/archive/?category=AI%20News",
		icon: "material-symbols:newspaper",
	},
	HowToGuides: {
		name: "How-To Guides",
		url: "/archive/?category=How-To%20Guides",
		icon: "material-symbols:menu-book",
	},
	ToolReviews: {
		name: "Tool Reviews",
		url: "/archive/?category=AI%20Tool%20Reviews",
		icon: "material-symbols:rate-review",
	},
	MCPIntegrations: {
		name: "MCP & Integrations",
		url: "/archive/?category=MCP%20%26%20Integrations",
		icon: "material-symbols:hub",
	},
	AIWorkflows: {
		name: "AI Workflows",
		url: "/archive/?category=AI%20Workflows",
		icon: "material-symbols:account-tree",
	},
	AICosts: {
		name: "AI Costs",
		url: "/archive/?category=AI%20Costs%20%26%20Pricing",
		icon: "material-symbols:payments",
	},
	Agents: {
		name: "Agents",
		url: "/archive/?category=Agents",
		icon: "material-symbols:smart-toy",
	},
	Automation: {
		name: "Automation",
		url: "/archive/?category=Automation",
		icon: "material-symbols:account-tree",
	},
	Tutorials: {
		name: "Tutorials",
		url: "/archive/?category=Tutorials",
		icon: "material-symbols:school",
	},
	Categories: {
		name: "Categories",
		url: "/categories/",
		icon: "material-symbols:folder-open-rounded",
	},
	Tags: {
		name: "Tags",
		url: "/tags/",
		icon: "material-symbols:tag-rounded",
	},
	Series: {
		name: "Series",
		url: "/series/",
		icon: "material-symbols:layers",
	},
	Prompts: {
		name: "Prompts",
		url: "/prompts/",
		icon: "material-symbols:auto-awesome-rounded",
	},
	Friends: {
		name: "Friends",
		url: "/friends/",
		icon: "material-symbols:link-2-rounded",
		pageKey: "friends",
	},
	Guestbook: {
		name: "Guestbook",
		url: "/guestbook/",
		icon: "material-symbols:chat",
		pageKey: "guestbook",
	},
	Dynamic: {
		name: "News Bites",
		url: "/dynamic/",
		icon: "material-symbols:forum-rounded",
		pageKey: "dynamic",
	},
	Projects: {
		name: "Projects",
		url: "/projects/",
		icon: "material-symbols:rocket-launch",
		pageKey: "projects",
	},
	Gallery: {
		name: "Gallery",
		url: "/gallery/",
		icon: "material-symbols:photo-library",
		pageKey: "gallery",
	},
	Booknav: {
		name: "Resources",
		url: "/booknav/",
		icon: "material-symbols:bookmarks",
		pageKey: "booknav",
	},
	Bilibili: {
		name: "Bilibili",
		url: "/bilibili/",
		icon: "fa7-brands:bilibili",
		pageKey: "bilibili",
	},
	Bangumi: {
		name: "Bangumi",
		url: "/bangumi/",
		icon: "material-symbols:movie",
		pageKey: "bangumi",
	},
	VNDB: {
		name: "VNDB",
		url: "/vndb/",
		icon: "material-symbols:chrome-reader-mode-rounded",
		pageKey: "vndb",
	},
	MAL: {
		name: "AnimeList",
		url: "/myanimelist/",
		icon: "material-symbols:menu-book",
		pageKey: "mal",
	},
	Sponsor: {
		name: "Sponsor",
		url: "/sponsor/",
		icon: "material-symbols:favorite",
		pageKey: "sponsor",
	},
	About: {
		name: "About",
		url: "/about/",
		icon: "material-symbols:person",
	},
};

export const navBarConfig: NavBarConfig = getDynamicNavBarConfig();
