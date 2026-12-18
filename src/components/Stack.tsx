import { ArrowUpRight, BadgeCheck } from 'lucide-react';
import { certifications, profile, stack } from '../data';

export default function Stack() {
  return (
    <section id="stack" className="border-t border-rule bg-sheet/70 py-24 lg:py-32">
      <div className="page">
        <header className="reveal mb-14 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="label mb-4">§ 04 — Stack</p>
            <h2 className="section-title">
              No percentages.
              <br />
              <span className="font-serif font-normal italic text-flood">Just where I&apos;ve used it.</span>
            </h2>
          </div>
          <div className="flex gap-5 font-mono text-[12px] text-graphite">
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-ink" /> in production
            </span>
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full border border-ink/50" /> in projects
            </span>
          </div>
        </header>

        <div className="divide-y divide-rule border-y border-rule">
          {stack.map((g) => (
            <div key={g.group} className="reveal grid gap-4 py-7 md:grid-cols-[260px_1fr] md:gap-10">
              <h3 className="font-serif text-2xl italic">{g.group}</h3>
              <div className="flex flex-wrap gap-2">
                {g.production.map((s) => (
                  <span key={s} className="inline-flex items-center rounded-full bg-ink px-3.5 py-1.5 font-mono text-[12.5px] text-paper">
                    {s}
                  </span>
                ))}
                {g.projects.map((s) => (
                  <span key={s} className="inline-flex items-center rounded-full border border-ink/25 px-3.5 py-1.5 font-mono text-[12.5px] text-ink">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="reveal mt-20">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="font-display text-3xl font-bold tracking-tight">Certifications</h3>
            <a
              href={profile.credly}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[13px] text-flood hover:underline"
            >
              verify on Credly <ArrowUpRight size={15} aria-hidden />
            </a>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((c) => (
              <li key={c.name} className="sheet flex items-start gap-3 !rounded-2xl p-5">
                <BadgeCheck size={20} className="mt-0.5 shrink-0 text-flood" aria-hidden />
                <div>
                  <div className="text-[15.5px] font-medium leading-snug">{c.name}</div>
                  <div className="mt-1 font-mono text-[12px] text-graphite">{c.issuer}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
