import type { UIStrings } from "../types";

export default {
  nav: {
    home: "Home",
    posts: "Notes",
    tags: "Topics",
    about: "About",
    archives: "Archive",
    search: "Search",
  },
  post: {
    publishedAt: "Published at",
    updatedAt: "Updated",
    sharePostIntro: "Share this post:",
    sharePostOn: "Share this post on {{platform}}",
    sharePostViaEmail: "Share this post via email",
    tagLabel: "Tags",
    backToTop: "Back to top",
    goBack: "Go back",
    editPage: "Edit page",
    previousPost: "Previous Post",
    nextPost: "Next Post",
  },
  pagination: {
    prev: "Prev",
    next: "Next",
    page: "Page",
  },
  home: {
    socialLinks: "Social Links",
    featured: "Featured",
    recentPosts: "Recent Posts",
    allPosts: "All Posts",
  },
  footer: {
    copyright: "Copyright",
    allRightsReserved: "All rights reserved.",
  },
  pages: {
    tagTitle: "Topic",
    tagDesc: "Notes tagged",

    tagsTitle: "Topics",
    tagsDesc: "Topics I keep coming back to.",

    postsTitle: "Notes",
    postsDesc:
      "Kernels, schedulers, compilers, and whatever else I am trying to understand.",

    archivesTitle: "Archive",
    archivesDesc: "Everything published here, newest first.",

    searchTitle: "Search",
    searchDesc: "Search every note on this site.",
  },
  a11y: {
    skipToContent: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    toggleTheme: "Toggle theme",
    switchToLight: "Switch to light theme",
    switchToDark: "Switch to dark theme",
    searchPlaceholder: "Search posts...",
    noResults: "No results found",
    goToPreviousPage: "Go to previous page",
    goToNextPage: "Go to next page",
  },
  notFound: {
    title: "404 Not Found",
    message: "Page Not Found",
    goHome: "Go back home",
  },
} satisfies UIStrings;
