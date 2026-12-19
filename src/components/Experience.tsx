import { experience } from '../data';

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2.5">
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-[15.5px] leading-relaxed text-ink/85">
          <span className="mt-[0.7em] h-px w-3 shrink-0 bg-ink/40" aria-hidden />
          {t}
        </li>
      ))}
    </ul>
  );
}

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-y border-rule bg-sheet/70 py-24 lg:py-32">
      <div className="page">
        <header className="reveal mb-14 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="label mb-4">§ 02 — Experience</p>
            <h2 id="experience-title" className="section-title">
              Built for clients,
              <br />
              <span className="accent">not just for grades.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[16px] leading-relaxed text-graphite">
            Two developer roles since 2024, shipping HR, payroll and ERP software that companies run every day.
          </p>
        </header>

        <ol className="space-y-6">
          {experience.map((job) => (
            <li key={job.org} className="reveal">
              <article
                className="sheet grid gap-6 p-6 sm:p-9 lg:grid-cols-[220px_1fr] lg:gap-12"
                aria-labelledby={`${job.org}-role`}
              >
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 lg:block">
                  {job.current && (
                    <span className="inline-flex items-center gap-2 rounded-full bg-ok/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-ok lg:mb-4">
                      <span className="live-dot h-1.5 w-1.5 rounded-full bg-ok" aria-hidden />
                      Current role
                    </span>
                  )}
                  <p className="font-mono text-[13px] text-ink">{job.period}</p>
                  <p className="font-mono text-[13px] text-graphite lg:mt-1">{job.place}</p>
                </div>

                <div>
                  <h3 id={`${job.org}-role`} className="font-display text-[clamp(1.7rem,3vw,2.3rem)] font-bold leading-tight tracking-[-0.02em]">
                    {job.role}
                  </h3>
                  <p className="mt-1 font-serif text-xl italic text-graphite">
                    {job.org} · {job.orgNote}
                  </p>

                  <div className="mt-7 grid gap-8 md:grid-cols-2">
                    <div>
                      <h4 className="label">Responsibilities</h4>
                      <List items={job.responsibilities} />
                    </div>
                    <div>
                      <h4 className="label">What I built</h4>
                      <List items={job.built} />
                    </div>
                  </div>

                  <div className="mt-7 border-t border-dashed border-rule pt-5">
                    <h4 className="label mb-3">Technologies used</h4>
                    <ul className="flex flex-wrap gap-1.5">
                      {job.stack.map((s) => (
                        <li key={s} className="chip">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
