import { Link } from "react-router-dom";
import { encodeTag } from "../lib/format.js";

export default function TagPill({ tag, count }) {
  return (
    <Link
      to={`/tags/${encodeTag(tag)}`}
      className="inline-flex min-h-8 items-center gap-2 border border-zinc-200 px-2.5 py-1 text-xs font-semibold text-zinc-600 transition hover:border-emerald-600 hover:text-emerald-700 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-terminal-green dark:hover:text-terminal-green"
    >
      <span># {tag}</span>
      {typeof count === "number" ? <span className="text-zinc-400 dark:text-zinc-600">{count}</span> : null}
    </Link>
  );
}
