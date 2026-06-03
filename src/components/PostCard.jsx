import { Link } from "react-router-dom";
import { assetUrl, formatDate } from "../lib/format.js";
import TagPill from "./TagPill.jsx";

export default function PostCard({ post, compact = false }) {
  return (
    <article className="grid gap-4 border border-zinc-200 bg-white p-3 transition hover:border-emerald-600 dark:border-zinc-800 dark:bg-terminal-panel dark:hover:border-terminal-green sm:grid-cols-[180px_1fr]">
      {!compact ? (
        <Link to={`/post/${post.slug}`} className="block overflow-hidden border border-zinc-200 dark:border-zinc-800">
          <img
            src={assetUrl(post.coverImage)}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-44 w-full object-cover transition duration-200 hover:scale-[1.02] sm:h-full"
          />
        </Link>
      ) : null}
      <div className="flex min-w-0 flex-col gap-3 p-1">
        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-500">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>/</span>
          <span>{post.readingTime}</span>
          {post.featured ? (
            <>
              <span>/</span>
              <span className="text-emerald-700 dark:text-terminal-green">featured</span>
            </>
          ) : null}
        </div>

        <h2 className="text-xl font-bold leading-snug text-zinc-950 dark:text-zinc-100">
          <Link to={`/post/${post.slug}`} className="hover:text-emerald-700 dark:hover:text-terminal-green">
            {post.title}
          </Link>
        </h2>

        <p className="leading-7 text-zinc-600 dark:text-zinc-400">{post.excerpt}</p>

        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <TagPill key={tag} tag={tag} />
          ))}
        </div>
      </div>
    </article>
  );
}
