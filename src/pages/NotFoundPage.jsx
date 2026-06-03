import { Link } from "react-router-dom";
import { useSeo } from "../lib/seo.js";

export default function NotFoundPage() {
  useSeo({
    title: "404",
    description: "The requested page was not found.",
    path: "/404"
  });

  return (
    <div className="mx-auto max-w-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-terminal-panel">
      <p className="mb-3 text-sm text-zinc-500">$ ./route</p>
      <h1 className="text-3xl font-bold text-zinc-950 dark:text-zinc-50">404: command not found</h1>
      <p className="mt-4 leading-7 text-zinc-600 dark:text-zinc-400">
        This route does not exist in the static build.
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
