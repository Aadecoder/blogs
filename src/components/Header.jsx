import { NavLink } from "react-router-dom";
import { SITE } from "../lib/site.js";

const navItems = [
  { label: "home", to: "/" },
  { label: "tags", to: "/tags" },
  { label: "search", to: "/search" },
  { label: "about", to: "/about" }
];

export default function Header({ theme, onToggleTheme }) {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-stone-50/95 backdrop-blur dark:border-zinc-800 dark:bg-terminal-black/95">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          <NavLink to="/" className="group flex min-h-10 items-center gap-2 text-sm font-bold">
            <span className="text-emerald-700 dark:text-terminal-green">aditya</span>
            <span className="text-zinc-500 dark:text-zinc-500">@</span>
            <span className="text-zinc-950 group-hover:text-emerald-700 dark:text-zinc-100 dark:group-hover:text-terminal-green">
              {SITE.shortName}
            </span>
            <span className="hidden text-zinc-500 sm:inline">:~/blogs$</span>
          </NavLink>
          <button
            type="button"
            onClick={onToggleTheme}
            className="min-h-10 border border-zinc-300 px-3 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-700 transition hover:border-emerald-600 hover:text-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-terminal-green dark:hover:text-terminal-green"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? "light" : "dark"}
          </button>
        </div>

        <nav className="flex flex-wrap gap-2" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                [
                  "min-h-10 border px-3 py-2 text-sm transition focus:outline-none focus:ring-2 focus:ring-emerald-500",
                  isActive
                    ? "border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-terminal-green dark:bg-emerald-950/20 dark:text-terminal-green"
                    : "border-zinc-200 text-zinc-600 hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-zinc-100"
                ].join(" ")
              }
            >
              ./ {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
