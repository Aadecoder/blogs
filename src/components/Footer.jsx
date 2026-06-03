import { SITE } from "../lib/site.js";

export default function Footer() {
  const links = [
    ["portfolio", SITE.links.portfolio],
    ["github", SITE.links.github],
    ["linkedin", SITE.links.linkedin],
    ["rss", `${SITE.basePath}${SITE.links.rss}`]
  ];

  return (
    <footer className="border-t border-zinc-200 py-8 text-sm dark:border-zinc-800">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 text-zinc-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 dark:text-zinc-400">
        <p>
          <span className="text-emerald-700 dark:text-terminal-green">exit</span> 0 from ~/blogs
        </p>
        <nav className="flex flex-wrap gap-3" aria-label="Footer links">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              className="min-h-10 border border-zinc-200 px-3 py-2 transition hover:border-emerald-600 hover:text-emerald-700 dark:border-zinc-800 dark:hover:border-terminal-green dark:hover:text-terminal-green"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
