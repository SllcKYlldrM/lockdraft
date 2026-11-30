import type { AnnouncementConfig } from "../types/announcementConfig";

export const announcementConfig: AnnouncementConfig = {
	// 公告标题，留空则走i18n默认标题
	title: "",

	// 公告内容
	content:
		"Learn how to use AI tools, review apps and extensions, connect MCP servers, build creator workflows, and estimate real usage costs.",

	// 是否允许用户关闭公告
	closable: true,

	link: {
		// 启用链接
		enable: true,
		// 链接文本
		text: "Explore practical guides",
		// 链接 URL
		url: "/categories/",
		// 内部链接
		external: false,
	},
};
