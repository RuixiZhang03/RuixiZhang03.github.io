import type { UIStrings } from "../types";

export default {
  nav: {
    home: "首页",
    posts: "笔记",
    tags: "主题",
    about: "About",
    archives: "归档",
    search: "搜索",
  },
  post: {
    publishedAt: "发布于",
    updatedAt: "更新于",
    sharePostIntro: "分享这篇文章：",
    sharePostOn: "在 {{platform}} 上分享这篇文章",
    sharePostViaEmail: "通过邮件分享这篇文章",
    tagLabel: "标签",
    backToTop: "回到顶部",
    goBack: "返回",
    editPage: "编辑此页",
    previousPost: "上一篇",
    nextPost: "下一篇",
  },
  pagination: {
    prev: "上一页",
    next: "下一页",
    page: "第",
  },
  home: {
    socialLinks: "社交链接",
    featured: "精选",
    recentPosts: "最新笔记",
    allPosts: "全部笔记",
  },
  footer: {
    copyright: "版权所有",
    allRightsReserved: "保留所有权利。",
  },
  pages: {
    tagTitle: "主题",
    tagDesc: "包含该主题的所有笔记",

    tagsTitle: "主题",
    tagsDesc: "笔记里反复出现的主题。",

    postsTitle: "笔记",
    postsDesc: "关于内核、调度器、编译器和一切我想搞明白的东西。",

    archivesTitle: "归档",
    archivesDesc: "这里发布过的全部笔记，最新在前。",

    searchTitle: "搜索",
    searchDesc: "搜索站点里的任意笔记 …",
  },
  a11y: {
    skipToContent: "跳到正文",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
    toggleTheme: "切换主题",
    switchToLight: "切换到浅色主题",
    switchToDark: "切换到深色主题",
    searchPlaceholder: "搜索笔记 …",
    noResults: "没有找到结果",
    goToPreviousPage: "前往上一页",
    goToNextPage: "前往下一页",
  },
  notFound: {
    title: "404 页面不存在",
    message: "页面不存在",
    goHome: "返回首页",
  },
} satisfies UIStrings;
