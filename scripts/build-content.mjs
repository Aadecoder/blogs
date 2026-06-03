import fs from "node:fs/promises";
import path from "node:path";
import MarkdownIt from "markdown-it";
import footnote from "markdown-it-footnote";
import taskLists from "markdown-it-task-lists";
import hljs from "highlight.js/lib/core";
import bash from "highlight.js/lib/languages/bash";
import c from "highlight.js/lib/languages/c";
import cpp from "highlight.js/lib/languages/cpp";
import javascript from "highlight.js/lib/languages/javascript";
import json from "highlight.js/lib/languages/json";
import python from "highlight.js/lib/languages/python";
import rust from "highlight.js/lib/languages/rust";
import typescript from "highlight.js/lib/languages/typescript";
import yaml from "highlight.js/lib/languages/yaml";

const SITE_URL = "https://aadecoder.github.io/blogs";
const BASE_PATH = "/blogs";
const CONTENT_DIR = path.resolve("content/blogs");
const GENERATED_DIR = path.resolve("src/generated");
const PUBLIC_DIR = path.resolve("public");
const INCLUDE_DRAFTS = process.env.INCLUDE_DRAFTS === "true";

hljs.registerLanguage("bash", bash);
hljs.registerLanguage("c", c);
hljs.registerLanguage("cpp", cpp);
hljs.registerLanguage("javascript", javascript);
hljs.registerLanguage("json", json);
hljs.registerLanguage("python", python);
hljs.registerLanguage("rust", rust);
hljs.registerLanguage("typescript", typescript);
hljs.registerLanguage("yaml", yaml);

const markdown = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
  highlight: highlightCode
}).use(footnote).use(taskLists, { enabled: true, label: true, labelAfter: true });

const tagClassRules = {
  paragraph_open: "my-5 leading-8 text-zinc-700 dark:text-zinc-300",
  bullet_list_open: "my-5 list-disc space-y-2 pl-6 text-zinc-700 dark:text-zinc-300",
  ordered_list_open: "my-5 list-decimal space-y-2 pl-6 text-zinc-700 dark:text-zinc-300",
  list_item_open: "pl-1 leading-8 marker:text-emerald-500 dark:marker:text-terminal-green",
  blockquote_open:
    "my-6 border-l-2 border-zinc-300 bg-zinc-100 px-5 py-3 text-zinc-700 dark:border-terminal-green/60 dark:bg-zinc-900/70 dark:text-zinc-300",
  hr: "my-10 border-0 border-t border-zinc-200 dark:border-zinc-800",
  table_open: "my-6 min-w-full border-collapse text-left text-sm",
  thead_open: "border-b border-zinc-300 dark:border-zinc-700",
  th_open: "border border-zinc-300 bg-zinc-100 px-3 py-2 font-semibold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100",
  td_open: "border border-zinc-300 px-3 py-2 align-top text-zinc-700 dark:border-zinc-800 dark:text-zinc-300",
  code_inline:
    "rounded border border-zinc-300 bg-zinc-100 px-1.5 py-0.5 text-[0.9em] text-emerald-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-terminal-green"
};

Object.entries(tagClassRules).forEach(([rule, className]) => {
  const defaultRenderer = markdown.renderer.rules[rule];
  markdown.renderer.rules[rule] = (tokens, idx, options, env, self) => {
    tokens[idx].attrJoin("class", className);
    return defaultRenderer ? defaultRenderer(tokens, idx, options, env, self) : self.renderToken(tokens, idx, options);
  };
});

markdown.renderer.rules.heading_open = (tokens, idx, options, env, self) => {
  const token = tokens[idx];
  const level = Number(token.tag.slice(1));
  const title = tokens[idx + 1]?.content || "";
  const baseSlug = slugify(title);
  const count = env.slugCounts.get(baseSlug) || 0;
  const id = count === 0 ? baseSlug : `${baseSlug}-${count}`;
  const sizeClass = {
    1: "mt-12 text-4xl",
    2: "mt-12 text-2xl",
    3: "mt-10 text-xl",
    4: "mt-8 text-lg",
    5: "mt-7 text-base",
    6: "mt-6 text-sm"
  }[level];

  env.slugCounts.set(baseSlug, count + 1);
  env.toc.push({ id, title, level });
  token.attrSet("id", id);
  token.attrJoin(
    "class",
    `${sizeClass} scroll-m-24 font-bold leading-tight text-zinc-950 dark:text-zinc-50`
  );

  return self.renderToken(tokens, idx, options);
};

markdown.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const token = tokens[idx];
  const href = token.attrGet("href") || "";

  token.attrJoin(
    "class",
    "font-medium text-emerald-700 underline decoration-emerald-500/40 underline-offset-4 hover:decoration-emerald-500 dark:text-terminal-green"
  );

  if (/^https?:\/\//.test(href)) {
    token.attrSet("target", "_blank");
    token.attrSet("rel", "noreferrer");
  }

  return self.renderToken(tokens, idx, options);
};

markdown.renderer.rules.image = (tokens, idx, options, env, self) => {
  const token = tokens[idx];
  const src = token.attrGet("src");

  if (src) {
    token.attrSet("src", normalizeMarkdownAsset(src));
  }

  token.attrJoin(
    "class",
    "my-8 h-auto w-full border border-zinc-200 object-cover dark:border-zinc-800"
  );
  token.attrSet("loading", "lazy");
  token.attrSet("decoding", "async");

  return self.renderToken(tokens, idx, options);
};

markdown.renderer.rules.table_open = (tokens, idx, options, env, self) => {
  tokens[idx].attrJoin("class", tagClassRules.table_open);
  return `<div class="my-6 overflow-x-auto border border-zinc-200 dark:border-zinc-800">${self.renderToken(
    tokens,
    idx,
    options
  )}`;
};

markdown.renderer.rules.table_close = () => "</table></div>";

markdown.renderer.rules.footnote_block_open = () =>
  '<section class="mt-12 border-t border-zinc-200 pt-6 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400"><ol class="list-decimal space-y-2 pl-5">';
markdown.renderer.rules.footnote_block_close = () => "</ol></section>";

await fs.mkdir(GENERATED_DIR, { recursive: true });
await fs.mkdir(PUBLIC_DIR, { recursive: true });

const fileNames = await fs.readdir(CONTENT_DIR);
const posts = [];

for (const fileName of fileNames.filter((name) => name.endsWith(".md"))) {
  const filePath = path.join(CONTENT_DIR, fileName);
  const source = await fs.readFile(filePath, "utf8");
  const { frontmatter, body } = splitFrontmatter(source);
  const data = parseFrontmatter(frontmatter);
  const slug = slugify(path.basename(fileName, ".md"));

  if (!INCLUDE_DRAFTS && data.draft === true) {
    continue;
  }

  const rendered = renderMarkdown(body);
  const plainText = stripMarkdown(body);
  const title = data.title || titleFromSlug(slug);
  const tags = Array.isArray(data.tags) ? data.tags.map(normalizeTag).filter(Boolean) : [];

  posts.push({
    slug,
    title,
    date: data.date || new Date().toISOString().slice(0, 10),
    tags,
    draft: data.draft === true,
    featured: data.featured === true,
    coverImage: data.coverImage || "/images/terminal-grid.svg",
    excerpt: data.excerpt || plainText.slice(0, 160),
    readingTime: calculateReadingTime(plainText),
    html: rendered.html,
    toc: rendered.toc.filter((item) => item.level >= 2 && item.level <= 3),
    searchText: `${title} ${tags.join(" ")} ${plainText}`.toLowerCase()
  });
}

posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

const tagCounts = [...new Set(posts.flatMap((post) => post.tags))]
  .sort((a, b) => a.localeCompare(b))
  .map((tag) => ({
    tag,
    count: posts.filter((post) => post.tags.includes(tag)).length
  }));

await fs.writeFile(
  path.join(GENERATED_DIR, "posts.js"),
  `export const posts = ${JSON.stringify(posts, null, 2)};\n\nexport const tags = ${JSON.stringify(
    tagCounts,
    null,
    2
  )};\n\nexport const generatedAt = ${JSON.stringify(new Date().toISOString())};\n`,
  "utf8"
);

await fs.writeFile(path.join(PUBLIC_DIR, "rss.xml"), generateRss(posts), "utf8");
await fs.writeFile(path.join(PUBLIC_DIR, "sitemap.xml"), generateSitemap(posts, tagCounts), "utf8");
await fs.writeFile(path.join(PUBLIC_DIR, "robots.txt"), generateRobots(), "utf8");

console.log(`Generated ${posts.length} published posts and ${tagCounts.length} tags.`);

function splitFrontmatter(source) {
  if (!source.startsWith("---")) {
    return { frontmatter: "", body: source };
  }

  const end = source.indexOf("\n---", 3);

  if (end === -1) {
    return { frontmatter: "", body: source };
  }

  return {
    frontmatter: source.slice(3, end).trim(),
    body: source.slice(end + 4).trim()
  };
}

function parseFrontmatter(raw) {
  const data = {};
  let currentKey = null;

  for (const line of raw.split(/\r?\n/)) {
    if (!line.trim()) {
      continue;
    }

    const listMatch = line.match(/^\s*[-*]\s+(.+)$/);

    if (listMatch && currentKey) {
      data[currentKey] = Array.isArray(data[currentKey]) ? data[currentKey] : [];
      data[currentKey].push(parseScalar(listMatch[1]));
      continue;
    }

    const keyValue = line.match(/^([A-Za-z][\w-]*):\s*(.*)$/);

    if (keyValue) {
      const [, key, value] = keyValue;
      currentKey = key;
      data[key] = value === "" ? [] : parseScalar(value);
    }
  }

  return data;
}

function parseScalar(value) {
  const trimmed = value.trim();

  if (trimmed === "true") return true;
  if (trimmed === "false") return false;
  if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
    return trimmed.slice(1, -1);
  }

  return trimmed;
}

function renderMarkdown(body) {
  const env = { toc: [], slugCounts: new Map() };
  return {
    html: markdown.render(transformCallouts(body), env),
    toc: env.toc
  };
}

function transformCallouts(source) {
  const lines = source.split(/\r?\n/);
  const output = [];

  for (let index = 0; index < lines.length; index += 1) {
    const match = lines[index].match(/^>\s*\[!(NOTE|TIP|WARNING|DANGER)\]\s*(.*)$/i);

    if (!match) {
      output.push(lines[index]);
      continue;
    }

    const type = match[1].toUpperCase();
    const title = match[2] || type;
    const body = [];

    while (index + 1 < lines.length && lines[index + 1].startsWith(">")) {
      index += 1;
      body.push(lines[index].replace(/^>\s?/, ""));
    }

    output.push(renderCallout(type, title, body.join("\n").trim()));
  }

  return output.join("\n");
}

function renderCallout(type, title, body) {
  const styles = {
    NOTE: "border-cyan-500/60 bg-cyan-50 text-cyan-950 dark:bg-cyan-950/20 dark:text-cyan-100",
    TIP: "border-emerald-500/60 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/20 dark:text-emerald-100",
    WARNING: "border-amber-500/70 bg-amber-50 text-amber-950 dark:bg-amber-950/20 dark:text-amber-100",
    DANGER: "border-red-500/70 bg-red-50 text-red-950 dark:bg-red-950/20 dark:text-red-100"
  };

  return `<aside class="my-6 border-l-2 px-5 py-4 ${styles[type] || styles.NOTE}">
<p class="mb-2 text-xs font-bold uppercase tracking-[0.2em]">${escapeHtml(title)}</p>
<p class="leading-7">${escapeHtml(body)}</p>
</aside>`;
}

function highlightCode(code, language) {
  const lang = normalizeLanguage(language);

  if (lang === "mermaid") {
    return `<div class="my-6 overflow-x-auto border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
<div class="border-b border-zinc-200 px-3 py-2 text-xs uppercase tracking-[0.2em] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">mermaid</div>
<pre class="mermaid min-w-full p-4 text-center">${escapeHtml(code)}</pre>
</div>`;
  }

  let highlighted = escapeHtml(code);
  const label = lang || "text";

  if (lang && hljs.getLanguage(lang)) {
    highlighted = hljs.highlight(code, { language: lang, ignoreIllegals: true }).value;
  } else {
    highlighted = hljs.highlightAuto(code).value;
  }

  return `<div data-code-block class="group my-6 overflow-hidden border border-zinc-200 bg-zinc-950 text-sm dark:border-zinc-800">
<div class="flex items-center justify-between border-b border-zinc-800 bg-zinc-900 px-3 py-2 text-xs">
<span class="font-semibold uppercase tracking-[0.2em] text-terminal-green">${escapeHtml(label)}</span>
<button type="button" data-copy-code class="min-h-9 border border-zinc-700 px-3 text-zinc-300 transition hover:border-terminal-green hover:text-terminal-green focus:outline-none focus:ring-2 focus:ring-terminal-green">copy</button>
</div>
<pre class="overflow-x-auto whitespace-pre-wrap p-4 leading-7 text-zinc-100 sm:whitespace-pre"><code>${colorizeHighlight(
    highlighted
  )}</code></pre>
</div>`;
}

function normalizeLanguage(language = "") {
  const lang = language.trim().toLowerCase().split(/\s+/)[0];
  const aliases = {
    "c++": "cpp",
    sh: "bash",
    shell: "bash",
    ts: "typescript",
    js: "javascript",
    yml: "yaml"
  };

  return aliases[lang] || lang;
}

function colorizeHighlight(html) {
  const classes = {
    "hljs-keyword": "text-fuchsia-300",
    "hljs-built_in": "text-cyan-300",
    "hljs-type": "text-cyan-300",
    "hljs-literal": "text-amber-300",
    "hljs-number": "text-amber-300",
    "hljs-string": "text-emerald-300",
    "hljs-regexp": "text-emerald-300",
    "hljs-title": "text-sky-300",
    "hljs-attr": "text-sky-300",
    "hljs-attribute": "text-sky-300",
    "hljs-variable": "text-orange-300",
    "hljs-params": "text-orange-200",
    "hljs-comment": "text-zinc-500 italic",
    "hljs-meta": "text-zinc-400",
    "hljs-symbol": "text-violet-300",
    "hljs-name": "text-sky-300",
    "hljs-section": "text-sky-300 font-semibold",
    "hljs-selector-tag": "text-fuchsia-300",
    "hljs-selector-class": "text-sky-300",
    "hljs-property": "text-cyan-300"
  };

  return html.replace(/class="([^"]+)"/g, (_, value) => {
    const mapped = value
      .split(/\s+/)
      .map((name) => classes[name])
      .filter(Boolean)
      .join(" ");

    return `class="${mapped || "text-zinc-100"}"`;
  });
}

function normalizeMarkdownAsset(src) {
  if (/^(https?:)?\/\//.test(src) || src.startsWith("data:") || src.startsWith("#")) {
    return src;
  }

  if (src.startsWith(`${BASE_PATH}/`)) {
    return src;
  }

  return src.startsWith("/") ? `${BASE_PATH}${src}` : src;
}

function stripMarkdown(markdownSource) {
  return markdownSource
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/!\[[^\]]*]\([^)]*\)/g, " ")
    .replace(/\[[^\]]+]\(([^)]+)\)/g, "$1")
    .replace(/[#>*_~|-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function calculateReadingTime(text) {
  const words = text.split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 220))} min read`;
}

function titleFromSlug(slug) {
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function normalizeTag(tag) {
  return String(tag).trim().toLowerCase();
}

function slugify(value) {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/\+/g, " plus ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeXml(value) {
  return escapeHtml(value);
}

function absoluteUrl(pathname) {
  if (/^https?:\/\//.test(pathname)) {
    return pathname;
  }

  return `${SITE_URL}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}

function generateRss(items) {
  const feedItems = items
    .map(
      (post) => `<item>
  <title>${escapeXml(post.title)}</title>
  <link>${SITE_URL}/post/${post.slug}</link>
  <guid>${SITE_URL}/post/${post.slug}</guid>
  <pubDate>${new Date(post.date).toUTCString()}</pubDate>
  <description>${escapeXml(post.excerpt)}</description>
  <enclosure url="${absoluteUrl(post.coverImage)}" type="image/svg+xml" />
</item>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
<channel>
  <title>Aadecoder Blogs</title>
  <link>${SITE_URL}</link>
  <description>Technical notes on Linux, embedded systems, robotics, and programming.</description>
  <language>en-us</language>
  <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${feedItems}
</channel>
</rss>
`;
}

function generateSitemap(items, tagCounts) {
  const staticRoutes = ["", "/about", "/search", "/tags"];
  const postRoutes = items.map((post) => `/post/${post.slug}`);
  const tagRoutes = tagCounts.map(({ tag }) => `/tags/${encodeURIComponent(tag)}`);

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...staticRoutes, ...postRoutes, ...tagRoutes]
  .map((route) => `  <url><loc>${SITE_URL}${route}</loc></url>`)
  .join("\n")}
</urlset>
`;
}

function generateRobots() {
  return `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
}
