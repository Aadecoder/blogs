import SectionHeading from "../components/SectionHeading.jsx";
import { SITE } from "../lib/site.js";
import { useSeo } from "../lib/seo.js";

export default function AboutPage() {
  useSeo({
    title: "About",
    description: "About Aadecoder and the technical focus of this blog.",
    path: "/about"
  });

  const interests = [
    "Linux and Embedded Linux",
    "Embedded systems and Electronics",
    "Machine Learning",
    "C, C++, Rust",
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <SectionHeading command="whoami" title="About">
        A personal blog for some technical stuffs and anything I see fit.
      </SectionHeading>


      <section>
        <h2 className="mb-4 text-xl font-bold text-zinc-950 dark:text-zinc-50">Interests</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {interests.map((interest) => (
            <li
              key={interest}
              className="border border-zinc-200 bg-white px-4 py-3 text-zinc-700 dark:border-zinc-800 dark:bg-terminal-panel dark:text-zinc-300"
            >
              <span className="text-emerald-700 dark:text-terminal-green">-</span> {interest}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold text-zinc-950 dark:text-zinc-50">Links</h2>
        <div className="flex flex-wrap gap-3">
          <ProfileLink href={SITE.links.portfolio} label="portfolio" />
          <ProfileLink href={SITE.links.github} label="github" />
          <ProfileLink href={SITE.links.linkedin} label="linkedin" />
        </div>
      </section>
    </div>
  );
}

function ProfileLink({ href, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex min-h-11 items-center border border-zinc-300 px-4 text-sm font-semibold transition hover:border-emerald-600 hover:text-emerald-700 dark:border-zinc-700 dark:hover:border-terminal-green dark:hover:text-terminal-green"
    >
      {label}
    </a>
  );
}
