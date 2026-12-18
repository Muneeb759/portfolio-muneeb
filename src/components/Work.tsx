import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects, type Project, type DemoKind } from '../data';
import FloodDemo from './demos/FloodDemo';
import TrafficDemo from './demos/TrafficDemo';
import CryptoDemo from './demos/CryptoDemo';
import FlowerDemo from './demos/FlowerDemo';

const demos: Record<DemoKind, () => JSX.Element> = {
  flood: FloodDemo,
  traffic: TrafficDemo,
  crypto: CryptoDemo,
  flower: FlowerDemo,
};

function Panel({ p }: { p: Project }) {
  const [tab, setTab] = useState<'sim' | 'shot'>('sim');
  const Demo = demos[p.demo];
  return (
    <div className="sheet flex min-h-[420px] flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b border-rule px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-rule" />
          <span className="h-2.5 w-2.5 rounded-full bg-rule" />
          <span className="h-2.5 w-2.5 rounded-full bg-rule" />
        </div>
        <div className="flex rounded-full bg-paper p-0.5 font-mono text-[11px]" role="tablist" aria-label={`${p.title} view`}>
          {(
            [
              ['sim', 'Simulation'],
              ['shot', 'Dashboard'],
            ] as const
          ).map(([k, l]) => (
            <button
              key={k}
              role="tab"
              aria-selected={tab === k}
              onClick={() => setTab(k)}
              className={`rounded-full px-3 py-1 transition-colors ${tab === k ? 'bg-ink text-paper' : 'text-graphite hover:text-ink'}`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
      <div className="relative flex-1">
        {tab === 'sim' ? (
          <Demo />
        ) : (
          <img
            src={p.image}
            alt={`${p.title} dashboard concept`}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
      </div>
    </div>
  );
}

function ProjectRow({ p, i }: { p: Project; i: number }) {
  const flip = i % 2 === 1;
  return (
    <article className="reveal grid items-start gap-8 lg:grid-cols-2 lg:gap-14" aria-labelledby={`${p.id}-title`}>
      <div className={flip ? 'lg:order-2' : ''}>
        <Panel p={p} />
      </div>

      <div className="lg:pt-4">
        <div className="mb-4 flex items-center gap-3">
          <span className="font-mono text-[13px] text-flood">{String(i + 1).padStart(2, '0')}</span>
          <span className="h-px w-8 bg-rule" />
          <span className="label">{p.tag}</span>
        </div>
        <h3 id={`${p.id}-title`} className="font-display text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[0.98] tracking-[-0.03em]">
          {p.title}
        </h3>
        <p className="mt-2 font-serif text-2xl italic text-graphite">{p.subtitle}</p>
        <p className="mt-5 text-[17px] leading-relaxed text-ink/85">{p.summary}</p>

        <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-4 border-y border-rule py-5">
          {p.metrics.map((m) => (
            <div key={m.label}>
              <dd className="font-display text-3xl font-bold tracking-tight">{m.value}</dd>
              <dt className="label mt-0.5 !normal-case !tracking-normal">{m.label}</dt>
            </div>
          ))}
        </dl>

        <ul className="mt-5 space-y-2.5">
          {p.points.map((pt) => (
            <li key={pt} className="flex gap-3 text-[15.5px] leading-relaxed text-graphite">
              <span className="mt-[0.7em] h-px w-3 shrink-0 bg-ink/40" aria-hidden />
              {pt}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
        </div>

        <a
          href={p.repo}
          target="_blank"
          rel="noreferrer"
          className="group mt-7 inline-flex items-center gap-1.5 border-b-2 border-ink pb-0.5 text-[15px] font-medium transition-colors hover:border-flood hover:text-flood"
        >
          Read the code
          <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
        </a>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className="page py-24 lg:py-32">
      <header className="reveal mb-16 grid gap-6 lg:mb-24 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="label mb-4">§ 01 — Systems I&apos;ve built</p>
          <h2 className="section-title">
            Don&apos;t read about them.
            <br />
            <span className="font-serif font-normal italic tracking-[-0.02em] text-flood">Poke them.</span>
          </h2>
        </div>
        <p className="max-w-sm text-[16px] leading-relaxed text-graphite">
          Each project has a small live simulation of what it does. Drag the rain, watch the cars, read the signal.
        </p>
      </header>

      <div className="space-y-24 lg:space-y-36">
        {projects.map((p, i) => (
          <ProjectRow key={p.id} p={p} i={i} />
        ))}
      </div>
    </section>
  );
}
