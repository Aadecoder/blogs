import Footer from "./Footer.jsx";
import Header from "./Header.jsx";

export default function Layout({ children, theme, onToggleTheme }) {
  return (
    <div className="min-h-screen bg-stone-50 text-zinc-950 dark:bg-terminal-black dark:text-zinc-100">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border focus:border-emerald-500 focus:bg-zinc-950 focus:px-4 focus:py-2 focus:text-terminal-green"
      >
        Skip to content
      </a>
      <Header theme={theme} onToggleTheme={onToggleTheme} />
      <main id="main" className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
      <Footer />
    </div>
  );
}
