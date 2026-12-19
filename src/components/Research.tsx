import { papers } from '../data';

export default function Research() {
  return (
    <section id="research" aria-labelledby="research-title" className="border-y border-rule bg-sheet/70 py-24 lg:py-32">
      <div className="page">
        <header className="reveal mb-14 max-w-3xl">
          <p className="label mb-4">§ 04 — Research &amp; publications</p>
          <h2 id="research-title" className="section-title">
            Peer-reviewed,
            <span className="accent"> twice.</span>
          </h2>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-graphite">
            FloodSight started as a final-year project and was accepted at two venues in 2026.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          {papers.map((p, i) => (
            // reveal and lift both animate transform, so they sit on separate elements
            <div key={p.venue} className="reveal" style={{ transitionDelay: `${i * 90}ms` }}>
              <article className="sheet lift relative flex h-full flex-col p-7 sm:p-9">
                <div className="mb-6 flex items-center justify-between">
                  <span className="rounded-full bg-ok/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-ok">
                    Accepted · {p.year}
                  </span>
                  <span className="font-mono text-[12px] text-graphite">[{i + 1}]</span>
                </div>
                <h3 className="font-display text-[22px] font-bold leading-snug tracking-[-0.01em]">{p.title}</h3>
                <p className="mt-3 text-[15px] text-graphite">
                  {p.authors.split(', ').map((a, j) => (
                    <span key={a}>
                      {j > 0 && ', '}
                      <span className={a === 'Muhammad Muneeb' ? 'font-medium text-ink underline decoration-flood decoration-2 underline-offset-4' : ''}>
                        {a}
                      </span>
                    </span>
                  ))}
                </p>
                <p className="mt-1 font-serif text-[19px] italic text-ink">{p.venue}</p>
                <p className="mt-5 border-t border-dashed border-rule pt-5 text-[15px] leading-relaxed text-graphite">{p.note}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
