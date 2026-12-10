import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://ruixizhang03.github.io/",
    title: "Ruixi Zhang",
    description: "Ruixi Zhang is a master's student at the Institute of Computing Technology, CAS, writing about GPU kernels, cluster scheduling and ML systems.",
    author: "张睿曦 (Ruixi Zhang)",
    profile: "https://ruixizhang03.github.io",
    ogImage: "default-og.jpg",
    lang: "en",
    timezone: "Asia/Shanghai",
    dir: "ltr",
  },
  posts: {
    perPage: 6,
    perIndex: 5,
    scheduledPostMargin: 15 * 60 * 1000,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
    },
    search: "pagefind",
  },
  socials: [
    { name: "github",   url: "https://github.com/RuixiZhang03" },
    { name: "mail",     url: "mailto:zhangruixi0906@outlook.com" },
  ],
  shareLinks: [
    { name: "x",        url: "https://x.com/intent/post?url=" },
    { name: "mail",     url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
