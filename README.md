# Ruixi Zhang — 个人主页与笔记

张睿曦的个人站：一个学术风的主页 + 一个写笔记的博客，跑在 GitHub Pages 上。

- 线上地址：<https://ruixizhang03.github.io>
- 技术栈：Astro 7（内容集合）+ Tailwind v4 + Pagefind 搜索 + satori 生成分享图
- 表现层是在 [AstroPaper](https://github.com/satnaing/astro-paper) 基础上重写的，内容集合、RSS、部署管线沿用原模板

## 本地开发

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # 类型检查 + 构建 + 建 Pagefind 索引，输出到 dist/
pnpm build && pnpm preview   # 预览生产版本（带真实搜索索引）
pnpm lint
pnpm format
```

`pnpm build` 里的 `pagefind --site dist` 不再强制语言：Pagefind 会读每页的 `<html lang>`，中英文笔记可以共用一个索引。文章 frontmatter 的 `lang` 会写进 `<html lang>`，中文正文因此能拿到正确的断行和读屏语言。索引产物会复制回 `public/pagefind/`，让 dev 模式也能搜。

## 目录速查

```
src/
├── content/
│   ├── posts/            # 文章（md / mdx），加一篇 = 加一个 .md
│   └── pages/about.md    # About 页正文（可用 HTML 片段，如 .cv-list）
├── data/site.ts          # 首页文案：名字、身份、Affiliation、Email / GitHub、tagline
├── pages/
│   ├── index.astro       # 首页：名字 + 身份 + 链接 + Notes 列表
│   ├── about.astro       # About：学术主页版式（左侧目录 + 正文）
│   ├── posts/[...page].astro        # Notes 列表 + 内联搜索
│   └── posts/[...slug]/index.astro  # 文章页（文末标签/分享、阅读进度、代码复制、图片灯箱）
├── styles/
│   ├── theme.css         # 设计 token：纸色、墨色、赭红强调色、容器宽度
│   ├── global.css        # 布局与组件样式
│   ├── typography.css    # 长文排版、代码高亮、KaTeX
│   └── fonts.css         # 自托管字体
└── components/           # Header / Footer / Card / Tag / Pagination …
```

站点级配置（标题、描述、导航特性、社交链接、每页条数）在 `astro-paper.config.ts`。

## 写一篇新文章

在 `src/content/posts/` 新建 `.md`：

```md
---
title: "FlashAttention 的 tiling 到底省了什么"
description: "一句话摘要，会出现在列表和分享卡片上。"
pubDatetime: 2026-01-12T10:00:00+08:00
lang: "zh"
tags:
  - kernels
featured: false
draft: false
---

正文……
```

- `draft: true`：不出现在列表、RSS 和索引里
- `featured: true`：在首页 Notes 区优先
- `lang`：可选 `en` / `zh`，决定页面的 `<html lang>` 与中文标题的字距、行高
- 支持 KaTeX（`$...$` / `$$...$$`）、代码块亮暗双主题高亮、目录自动生成

## 改文案

- **首页**：`src/data/site.ts`
- **About**：`src/content/pages/about.md`（Education / Experience 用 `.cv-list` 那套 HTML 片段，样式在 `typography.css`）
- **导航与按钮文字**：`src/i18n/lang/en.ts`

## 设计约定

- 颜色、字体、间距全走 `theme.css` 里的 CSS 变量，别在组件里写死颜色
- 强调色只有一支：赭红 `--accent`，亮暗各一套
- 字体自托管：全站只用 Instrument Sans（标题与正文同一套，靠字重和字距拉层次），等宽标签用 Google Sans Code；中文回退苹方 / 思源黑体
- 顶部导航当前项那条手写感下划线（`IconUnderline.svg` + `.nav-underline`）是刻意保留的，改版别删
- 宽度靠两个变量控制"平铺"程度：容器 `--w-wide: 1240px`，正文栏 `--w-text`

## 搜索

搜索不在导航里，而是嵌在 Notes 列表页顶部：输入框、`/` 快捷键、`?q=` 同步。`/search` 只是一个跳到 `/posts/` 的兼容页。

## 分享图

`/og.png`（站点默认）和每篇文章的 `index.png` 都由 satori 现场渲染，样式集中在 `src/utils/ogCard.ts`。字体只带了拉丁字形，所以中文标题的分享图会退回站点名，不会出现方块字。

## 部署

推 `main` 触发 `.github/workflows/deploy.yml`（pnpm + Node 22）构建并发布到 GitHub Pages。`ci.yml` 会跑 `lint`、`format:check`、`build`，提交前最好本地过一遍。
