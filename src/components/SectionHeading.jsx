export default function SectionHeading({ command, title, children }) {
  return (
    <div className="mb-5">
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-500">
        <span className="text-emerald-700 dark:text-terminal-green">$</span> {command}
      </p>
      <h2 className="text-2xl font-bold text-zinc-950 dark:text-zinc-50">{title}</h2>
      {children ? <p className="mt-3 max-w-3xl leading-7 text-zinc-600 dark:text-zinc-400">{children}</p> : null}
    </div>
  );
}
