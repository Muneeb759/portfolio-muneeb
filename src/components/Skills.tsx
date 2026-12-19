import { stack } from '../data';

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="page py-24 lg:py-32">
      <header className="reveal mb-14 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="label mb-4">§ 03 — Technical skills</p>
          <h2 id="skills-title" className="section-title">
            No percentages.
            <br />
            <span className="accent">Just where I&apos;ve used it.</span>
          </h2>
        </div>
        <ul className="flex gap-5 font-mono text-[12px] text-graphite" aria-label="Key">
          <li className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-ink" aria-hidden /> in production
          </li>
          <li className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full border border-ink/50" aria-hidden /> in projects
          </li>
        </ul>
      </header>

      <div className="divide-y divide-rule border-y border-rule">
        {stack.map((g) => (
          <div key={g.group} className="reveal grid gap-4 py-7 md:grid-cols-[260px_1fr] md:gap-10">
            <h3 className="font-serif text-2xl italic">{g.group}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.production.map((s) => (
                <li key={s} className="inline-flex items-center rounded-full bg-ink px-3.5 py-1.5 font-mono text-[12.5px] text-paper">
                  {s}
                  <span className="sr-only"> (used in production)</span>
                </li>
              ))}
              {g.projects.map((s) => (
                <li key={s} className="inline-flex items-center rounded-full border border-ink/25 px-3.5 py-1.5 font-mono text-[12.5px] text-ink">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
