import { useMemo, useState } from "react";
import PostCard from "../components/PostCard.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { posts } from "../generated/posts.js";
import { useSeo } from "../lib/seo.js";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  useSeo({
    title: "Search",
    description: "Search Aadecoder's published technical notes by title, tag, and full post content.",
    path: "/search"
  });

  const results = useMemo(() => {
    if (!normalizedQuery) {
      return posts;
    }

    return posts.filter((post) => post.searchText.includes(normalizedQuery));
  }, [normalizedQuery]);

  return (
    <div className="space-y-8">
      <SectionHeading command="grep --ignore-case" title="Search Stuff">
        Search title, tags, and full post content.
      </SectionHeading>

      <label className="block">
        <span className="sr-only">Search query</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          inputMode="search"
          autoComplete="off"
          placeholder="linux, c, rust, life..."
          className="min-h-14 w-full border border-zinc-300 bg-white px-4 text-base text-zinc-950 outline-none transition placeholder:text-zinc-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500 dark:border-zinc-800 dark:bg-terminal-panel dark:text-zinc-100 dark:focus:border-terminal-green dark:focus:ring-terminal-green"
        />
      </label>

      <p className="text-sm text-zinc-500">
        {results.length} result{results.length === 1 ? "" : "s"}
        {normalizedQuery ? ` for "${query}"` : ""}
      </p>

      <div className="grid gap-4">
        {results.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
