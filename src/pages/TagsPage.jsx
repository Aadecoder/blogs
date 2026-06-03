import { Link, useParams } from "react-router-dom";
import PostCard from "../components/PostCard.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import TagPill from "../components/TagPill.jsx";
import { posts, tags } from "../generated/posts.js";
import { useSeo } from "../lib/seo.js";

export default function TagsPage() {
  const { tag } = useParams();
  const activeTag = tag ? decodeURIComponent(tag) : "";
  const matchingPosts = activeTag ? posts.filter((post) => post.tags.includes(activeTag)) : [];

  useSeo({
    title: activeTag ? `#${activeTag}` : "Tags",
    description: activeTag
      ? `Posts tagged ${activeTag} on Aadecoder Blogs.`
      : "Browse all tags across Aadecoder's technical notes.",
    path: activeTag ? `/tags/${encodeURIComponent(activeTag)}` : "/tags"
  });

  if (activeTag) {
    return (
      <div className="space-y-8">
        <SectionHeading command={`find content/blogs -tag ${activeTag}`} title={`# ${activeTag}`}>
          {matchingPosts.length} published post{matchingPosts.length === 1 ? "" : "s"} with this tag.
        </SectionHeading>
        <Link
          to="/tags"
          className="inline-flex min-h-10 items-center border border-zinc-300 px-3 text-sm hover:border-emerald-600 hover:text-emerald-700 dark:border-zinc-700 dark:hover:border-terminal-green dark:hover:text-terminal-green"
        >
          back to all tags
        </Link>
        <div className="grid gap-4">
          {matchingPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <SectionHeading command="awk '{print $tags}' content/blogs/*.md" title="Tags">
        Browse posts by topic.
      </SectionHeading>
      <div className="flex flex-wrap gap-2">
        {tags.map(({ tag: label, count }) => (
          <TagPill key={label} tag={label} count={count} />
        ))}
      </div>
    </div>
  );
}
