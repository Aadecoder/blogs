# Aditya Rajput Blogs

Personal blogs and stuff.

## Tech Stack

- React JS with Vite
- Tailwind CSS
- Markdown files in `content/blogs`
- GitHub Actions deployment to GitHub Pages

## Publishing Posts

Create a Markdown file inside `content/blogs`.

```text
content/blogs/my-new-post.md
```

Use this frontmatter shape:

```yaml
---
title: My New Post
date: 2026-06-03
tags:
  - linux
  - robotics
draft: false
featured: false
coverImage: /images/terminal-grid.svg
excerpt: A short summary for cards, search, RSS, and metadata.
---
```

## Project Structure

```text
content/blogs/          Markdown posts
public/images/          Cover images and inline post assets
scripts/                Content generation and Pages fallback scripts
src/components/         Shared UI
src/pages/              Route pages
src/generated/posts.js  Generated post index
.github/workflows/      GitHub Pages deployment
```
