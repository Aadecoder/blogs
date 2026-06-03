import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import TagPill from "../components/TagPill.jsx";
import { posts } from "../generated/posts.js";
import { assetUrl, formatDate } from "../lib/format.js";
import { useSeo } from "../lib/seo.js";

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = posts.find((item) => item.slug === slug);

  useSeo({
    title: post?.title || "Post not found",
    description: post?.excerpt || "The requested post was not found.",
    image: post?.coverImage,
    path: post ? `/post/${post.slug}` : "/404",
    type: "article"
  });

  useEffect(() => {
    function onCopy(event) {
      const button = event.target.closest("[data-copy-code]");

      if (!button) {
        return;
      }

      const block = button.closest("[data-code-block]");
      const code = block?.querySelector("pre code")?.textContent || "";

      navigator.clipboard.writeText(code).then(() => {
        const original = button.textContent;
        button.textContent = "copied";
        window.setTimeout(() => {
          button.textContent = original;
        }, 1200);
      });
    }

    document.addEventListener("click", onCopy);
    return () => document.removeEventListener("click", onCopy);
  }, [slug]);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll(".mermaid"));

    if (nodes.length === 0) {
      return;
    }

    let cancelled = false;

    loadMermaid().then((mermaid) => {
      if (cancelled) {
        return;
      }

      mermaid.initialize({
        startOnLoad: false,
        securityLevel: "strict",
        theme: document.documentElement.classList.contains("dark") ? "dark" : "default"
      });
      mermaid.run({ nodes });
    });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-terminal-panel">
        <p className="mb-3 text-sm text-zinc-500">$ cat content/blogs/{slug}.md</p>
        <h1 className="text-3xl font-bold">Post not found</h1>
        <p className="mt-4 leading-7 text-zinc-600 dark:text-zinc-400">
          I don't think I wrote that.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex min-h-10 items-center border border-zinc-300 px-3 text-sm hover:border-emerald-600 hover:text-emerald-700 dark:border-zinc-700 dark:hover:border-terminal-green dark:hover:text-terminal-green"
        >
          cd ~/blogs
        </Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-6xl">
      <header className="mb-8">
        <p className="mb-3 text-sm text-zinc-500">
          <span className="text-emerald-700 dark:text-terminal-green">$</span> open content/blogs/{post.slug}.md
        </p>
        <h1 className="max-w-4xl text-4xl font-extrabold leading-tight text-zinc-950 sm:text-5xl dark:text-zinc-50">
          {post.title}
        </h1>
        <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-zinc-500">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>/</span>
          <span>{post.readingTime}</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <TagPill key={tag} tag={tag} />
          ))}
        </div>
      </header>

      <img
        src={assetUrl(post.coverImage)}
        alt=""
        className="mb-10 h-72 w-full border border-zinc-200 object-cover dark:border-zinc-800"
        loading="eager"
        decoding="async"
      />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div
          className="min-w-0 border-t border-zinc-200 pt-2 text-base dark:border-zinc-800"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />

        {post.toc.length > 0 ? (
          <aside className="hidden lg:block">
            <nav
              aria-label="Table of contents"
              className="sticky top-28 border-l border-zinc-200 pl-4 text-sm dark:border-zinc-800"
            >
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">toc</p>
              <ol className="space-y-2">
                {post.toc.map((item) => (
                  <li key={item.id} className={item.level === 3 ? "pl-3" : ""}>
                    <a
                      href={`#${item.id}`}
                      className="text-zinc-600 hover:text-emerald-700 dark:text-zinc-400 dark:hover:text-terminal-green"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
        ) : null}
      </div>
    </article>
  );
}

function loadMermaid() {
  if (window.mermaid) {
    return Promise.resolve(window.mermaid);
  }

  return new Promise((resolve, reject) => {
    const existingScript = document.querySelector('script[data-mermaid-loader="true"]');

    if (existingScript) {
      existingScript.addEventListener("load", () => resolve(window.mermaid), { once: true });
      existingScript.addEventListener("error", reject, { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js";
    script.async = true;
    script.defer = true;
    script.dataset.mermaidLoader = "true";
    script.addEventListener("load", () => resolve(window.mermaid), { once: true });
    script.addEventListener("error", reject, { once: true });
    document.head.appendChild(script);
  });
}
