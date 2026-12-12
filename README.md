# Hapo's blog

个人博客 <https://wuyichao71.github.io/>，基于 [Astro](https://astro.build) 构建，推送到 `main` 后运行 `npm run deploy` 发布到 GitHub Pages（`gh-pages` 分支）。

## 常用命令

```bash
npm install          # 安装依赖（Node.js ≥ 22）
npm run dev          # 本地预览 http://localhost:4321（会显示草稿）
npm run new -- "标题" # 新建文章（默认是草稿）
npm run build        # 类型检查 + 构建 + 生成搜索索引，输出到 dist/
npm run preview      # 预览构建结果
npm run deploy       # 构建并发布到 gh-pages 分支
```

## 写文章

文章放在 `src/content/posts/`，文件名就是网址的最后一段，网址格式为 `/年/月/日/文件名/`（和原来的 Hexo 一致）。
需要配图时把文章做成文件夹：`src/content/posts/文章名/index.md`，图片放在同一个文件夹里，用 `![说明](./图片.png)` 引用。

```yaml
---
title: 标题
date: 2025-06-20 14:53:09
categories:
  - MD
tags:
  - C
draft: true        # 可选，草稿不会发布
description: 摘要   # 可选，默认取 <!--more--> 之前的内容
---
```

- 数学公式：`$...$` 和 `$$...$$`（KaTeX）
- 单个换行即换行（与原 Hexo 设置相同）
- 站点信息、导航在 `src/consts.ts`；样式在 `src/styles/global.css`
- 独立页面（关于、项目、日程）在 `src/content/pages/`

## 目录

```
src/
  content/posts/   文章
  content/pages/   关于 / 项目 / 日程
  components/      页面组件
  layouts/         页面布局
  pages/           路由（首页、文章、归档、标签、分类、搜索、RSS）
  lib/posts.ts     文章相关工具函数
```
