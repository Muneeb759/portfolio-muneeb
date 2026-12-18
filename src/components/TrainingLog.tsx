import { useEffect, useRef, useState } from 'react';
import { trainingLog } from '../data';

const entries = [...trainingLog].reverse(); // oldest first: epoch 1 → now
// a falling "loss" for each epoch
const losses = [0.92, 0.41, 0.17];

function LossCurve({ active }: { active: number }) {
  const W = 260;
  const H = 110;
  const pts = Array.from({ length: 41 }, (_, i) => {
    const t = i / 40;
    const v = 0.06 + 0.9 * Math.exp(-3.1 * t) + Math.sin(i * 1.7) * 0.018;
    return [t * W, H - 8 - v * (H - 16)] as const;
  });
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const progress = (active + 1) / entries.length;
  const [cx, cy] = pts[Math.round(progress * 40)];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-[260px]" aria-hidden>
      <line x1="0" x2={W} y1={H - 1} y2={H - 1} stroke="#DCD5C6" />
      <line x1="1" x2="1" y1="0" y2={H} stroke="#DCD5C6" />
      <path d={d} fill="none" stroke="#DCD5C6" strokeWidth="2" />
      <path
        d={d}
        fill="none"
        stroke="#2340D9"
        strokeWidth="2.25"
        pathLength={1}
        strokeDasharray="1"
        strokeDashoffset={1 - progress}
        style={{ transition: 'stroke-dashoffset .8s cubic-bezier(.2,.7,.2,1)' }}
      />
      <circle cx={cx} cy={cy} r="4.5" fill="#2340D9" style={{ transition: 'cx .8s, cy .8s' }} />
    </svg>
  );
}

export default function TrainingLog() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const cur = entries[active];

  return (
    <section id="log" className="relative border-y border-rule bg-sheet/70 py-24 lg:py-32">
      <div className="page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* sticky column */}
        <div className="lg:sticky lg:top-24 lg:h-fit">
          <p className="label mb-4">§ 02 — Training log</p>
          <h2 className="section-title">
            How the model
            <br />
            <span className="font-serif font-normal italic text-flood">got trained.</span>
          </h2>

          <div className="mt-10 hidden lg:block" aria-hidden>
            <div className="relative h-[150px] overflow-hidden">
              {entries.map((e, i) => (
                <div
                  key={e.year}
                  className="absolute inset-0 font-display text-[150px] font-extrabold leading-none tracking-[-0.06em] transition-[transform,opacity] duration-700 ease-[cubic-bezier(.2,.7,.2,1)]"
                  style={{
                    transform: `translateY(${(i - active) * 100}%)`,
                    opacity: i === active ? 1 : 0,
                  }}
                >
                  {e.year}
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-end gap-8">
              <LossCurve active={active} />
              <div className="font-mono text-[12px] leading-6 text-graphite">
                <div>
                  epoch <span className="text-ink">{String(active + 1).padStart(2, '0')}</span> / {String(entries.length).padStart(2, '0')}
                </div>
                <div>
                  loss <span className="text-ink">{losses[active].toFixed(2)}</span>
                </div>
                <div className="text-ink">{cur.period}</div>
              </div>
            </div>
          </div>
        </div>

        {/* entries */}
        <ol className="relative border-l border-ink/15 pl-8 sm:pl-12">
          {entries.map((e, i) => (
            <li
              key={e.org}
              ref={(el) => (refs.current[i] = el)}
              data-i={i}
              className={`relative pb-20 transition-opacity duration-500 last:pb-0 lg:min-h-[48vh] ${
                i === active ? 'opacity-100' : 'lg:opacity-40'
              }`}
            >
              <span
                className={`absolute -left-[calc(2rem+5px)] top-2 h-[9px] w-[9px] rounded-full border-2 sm:-left-[calc(3rem+5px)] ${
                  i === active ? 'border-flood bg-flood' : 'border-ink/30 bg-sheet'
                }`}
                aria-hidden
              />
              <div className="label mb-3 flex flex-wrap gap-x-3">
                <span className="text-flood">epoch {String(i + 1).padStart(2, '0')}</span>
                <span>{e.period}</span>
                <span>· {e.place}</span>
              </div>
              <h3 className="font-display text-[clamp(1.7rem,3vw,2.4rem)] font-bold leading-tight tracking-[-0.02em]">{e.role}</h3>
              <p className="mt-1 font-serif text-xl italic text-graphite">{e.org}</p>
              <ul className="mt-5 space-y-3">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[16px] leading-relaxed text-ink/80">
                    <span className="mt-[0.75em] h-px w-3 shrink-0 bg-ink/40" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
