import PostCard from "../components/PostCard.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { posts, tags } from "../generated/posts.js";
import { useSeo } from "../lib/seo.js";

export default function HomePage() {
  const featuredPosts = posts.filter((post) => post.featured).slice(0, 3);
  const recentPosts = posts.slice(0, 6);

  useSeo({
    title: "Aditya Rajput Blogs",
    description: "Technical blogs by Aditya Rajput."
  });

  return (
    <div className="space-y-12">
      <section className="border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-terminal-panel">
        <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
          <div className="flex gap-2" aria-hidden="true">
            <span className="h-3 w-3 border border-red-400 bg-red-500/80" />
            <span className="h-3 w-3 border border-amber-400 bg-amber-400/80" />
            <span className="h-3 w-3 border border-emerald-400 bg-emerald-400/80" />
          </div>
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">ssh://aadecoder/blogs</p>
        </div>

        <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[1fr_280px] lg:p-10">
          <div>
            <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
              <span className="text-emerald-700 dark:text-terminal-green">aditya@aadecoder</span>
              <span className="text-zinc-500">:</span>
              <span className="text-cyan-700 dark:text-terminal-cyan">~/blogs</span>
              <span className="text-zinc-500">$</span> cat README.md
            </p>
            <h1 className="max-w-4xl text-4xl font-extrabold leading-tight text-zinc-950 sm:text-5xl dark:text-zinc-50">
              Just some yapping
            </h1>
            <p className="mt-5 max-w-3xl leading-8 text-zinc-600 dark:text-zinc-400">
              You will get to read random stuff about Linux, embedded systems, low-level and life.
            </p>
          </div>

          <div className="border border-zinc-200 bg-stone-50 p-4 text-sm dark:border-zinc-800 dark:bg-zinc-950">
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-zinc-500">status</p>
            <dl className="space-y-3">
              <div className="flex justify-between gap-4">
                <dt className="text-zinc-500">posts</dt>
                <dd className="font-bold text-zinc-950 dark:text-zinc-100">{posts.length}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-zinc-500">tags</dt>
                <dd className="font-bold text-zinc-950 dark:text-zinc-100">{tags.length}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-zinc-500">mode</dt>
                <dd className="font-bold text-emerald-700 dark:text-terminal-green">yapping</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {featuredPosts.length > 0 ? (
        <section>
          <SectionHeading command="grep --featured content/blogs" title="Featured Posts">
            Selected deep dives and  yapps.
          </SectionHeading>
          <div className="grid gap-4">
            {featuredPosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      ) : null}

      <section>
        <SectionHeading command="ls -t content/blogs | head" title="Recent Posts">
          Fresh notes sorted by publication date.
        </SectionHeading>
        <div className="grid gap-4">
          {recentPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}
