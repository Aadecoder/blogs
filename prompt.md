# Blog Website Project Specification

Build a modern, minimalist personal blog website hosted at github pages on this url:

https://aadecoder.github.io/blogs

---

# Project Overview

This is a personal technical blog.

Only the owner publishes content.

Visitors can:

* Browse articles
* Search articles
* Filter by tags
* Read articles
* Switch themes

Visitors cannot:

* Create accounts
* Publish content
* Comment
* Interact socially

The entire site should be static and deployable directly to GitHub Pages.

---

# Publishing Workflow

The publishing workflow must be extremely simple:

1. Create a Markdown file locally.
2. Add images if needed.
3. Commit and push to GitHub.
4. GitHub Actions automatically builds the site.
5. GitHub Pages deploys the updated site.

No CMS.

No admin dashboard.

No database.

No backend.

Everything should be Git-based.

---

# Tech Stack

Use:

* React
* Vite
* TypeScript
* TailwindCSS
* React Router
* GitHub Pages

Avoid:

* Next.js
* Express
* Node backends
* Firebase
* Supabase
* PostgreSQL
* MongoDB

The site should remain completely static.

---

# Design Requirements

The website should follow a minimalist developer aesthetic.

Visual characteristics:

* Dark mode first
* JetBrains Mono typography
* Clean spacing
* Fast loading
* Minimal distractions
* Elegant code rendering
* Professional technical appearance

The visual style should resemble:

* Overreacted
* Bear Blog
* Personal engineering blogs
* Minimal portfolio websites

Avoid:

* Glassmorphism
* Excessive gradients
* Heavy animations
* Corporate SaaS appearance
* Social media style layouts

---

# Website Structure

## Home Page

Route:

/blogs

Display:

* Blog title
* Short introduction
* Featured posts section
* Recent posts section

Each article card should display:

* Cover image
* Title
* Date
* Reading time
* Tags
* Short excerpt

---

## Individual Blog Page

Route:

/blogs/post/:slug

Examples:

/blogs/post/building-a-chess-engine
/blogs/post/embedded-linux-notes
/blogs/post/ros2-learning-roadmap

Display:

* Cover image
* Title
* Publication date
* Reading time
* Tags
* Article content

---

## Search Page

Route:

/blogs/search

Requirements:

* Full-text search
* Search title
* Search content
* Search tags
* Instant filtering

Must work completely client-side.

---

## Tags Page

Route:

/blogs/tags

Display all tags.

Clicking a tag opens:

/blogs/tags/linux
/blogs/tags/robotics
/blogs/tags/embedded

and displays matching articles.

---

## About Page

Route:

/blogs/about

Contains:

* Brief introduction
* Interests
* Links to portfolio: aadecoder.github.io/portfolio
* GitHub: github.com/Aadecoder

---

# Content System

Store all posts inside:

content/blogs/

Example:

content/blogs/building-a-chess-engine.md
content/blogs/embedded-linux-notes.md
content/blogs/chess-vision-project.md

---

# Frontmatter Format

Every article must support:

---

title: Building a Chess Engine
date: 2026-08-01
tags:

* chess
* c++
* algorithms
  draft: false
  featured: true
  coverImage: /images/chess-cover.png
  excerpt: Building a chess engine from scratch in C++.

---

Markdown content.

---

# Draft Support

Draft posts:

draft: true

must never appear in production builds.

Only published articles should be visible.

---

# Markdown Features

Support:

* H1–H6 headings
* Lists
* Checklists
* Tables
* Images
* Links
* Blockquotes
* Horizontal rules

---

# Code Block Support

This is a technical blog.

Code rendering quality is extremely important.

Support:

* C
* C++
* Rust
* Python
* JavaScript
* TypeScript
* Bash
* YAML
* JSON

Requirements:

* Syntax highlighting
* Copy button
* Horizontal scrolling
* Line wrapping
* Dark-theme optimized rendering

---

# Advanced Markdown Features

Support:

* GitHub-flavored markdown
* Mermaid diagrams
* Callout blocks
* Footnotes
* Table of contents generation

Optional but preferred:

* LaTeX equations
* Math rendering

---

# Images

Support:

## Cover Images

Every article may have a cover image.

## Inline Images

Images can be embedded inside markdown.

Requirements:

* Responsive scaling
* Lazy loading
* Proper alt text support

---

# Reading Time

Automatically calculate reading time.

Example:

5 min read

Display near article metadata.

---

# Theme System

Default:

Dark Mode

Requirements:

* Dark mode toggle
* Light mode toggle
* Theme persistence via localStorage
* Respect system theme on first visit

---

# Navigation

Top navigation should include:

* Home
* Tags
* Search
* About

Keep navigation minimal.

---

# Footer

Include:

* Portfolio Website
* GitHub
* LinkedIn
* RSS

---

# RSS Feed

Automatically generate:

/blogs/rss.xml

Users should be able to subscribe.

---

# SEO

Generate:

* Meta tags
* Open Graph metadata
* Twitter cards
* robots.txt
* sitemap.xml

Each article should have unique metadata.

---

# Performance

Target:

* Lighthouse score above 95
* Static generation
* Minimal bundle size
* Fast page loads

Use:

* Lazy-loaded images
* Route-based code splitting

---

# Accessibility

Requirements:

* Semantic HTML
* Keyboard navigation
* Proper heading hierarchy
* ARIA support where needed
* Accessible contrast ratios

---

# URL Structure

Examples:

/blogs
/blogs/about
/blogs/search
/blogs/tags
/blogs/tags/linux
/blogs/post/building-a-chess-engine

All routing must work correctly on GitHub Pages.

---

# Future Content Focus

The blog will primarily contain technical content such as:

* Linux
* Embedded Linux
* Embedded Systems
* Electronics
* Robotics
* ROS 2
* Computer Vision
* Machine Learning
* Programming
* C/C++
* Rust
* System Design
* Personal Project Writeups

The design should feel optimized for long-form technical writing.

---

# Deliverables

Generate:

1. Complete project structure.
2. React application.
3. Tailwind configuration.
4. Markdown processing pipeline.
5. Search implementation.
6. RSS generation.
7. GitHub Pages deployment workflow.
8. Theme system.
9. SEO setup.
10. Sample content.
11. README with setup instructions.

The final result should feel like a polished personal engineering blog that prioritizes readability, technical content, performance, and simplicity.
