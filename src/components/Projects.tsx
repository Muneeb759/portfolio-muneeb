import { useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { moreProjects, profile, projects, type DemoKind, type Project } from '../data';
import FloodDemo from './demos/FloodDemo';
import TrafficDemo from './demos/TrafficDemo';
import CryptoDemo from './demos/CryptoDemo';

const demos: Record<DemoKind, () => JSX.Element> = {
  flood: FloodDemo,
  traffic: TrafficDemo,
  crypto: CryptoDemo,
};

const views = [
  ['sim', 'Simulation'],
  ['shot', 'Dashboard'],
] as const;

function Panel({ p }: { p: Project }) {
  const [view, setView] = useState<'sim' | 'shot'>('sim');
  const Demo = demos[p.demo];
  return (
    <div className="sheet flex min-h-[420px] flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b border-rule px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-rule" />
          <span className="h-2.5 w-2.5 rounded-full bg-rule" />
          <span className="h-2.5 w-2.5 rounded-full bg-rule" />
        </div>
        <div className="flex rounded-full bg-paper p-0.5 font-mono text-[11px]" role="group" aria-label={`${p.title}: choose a view`}>
          {views.map(([k, l]) => (
            <button
              key={k}
              type="button"
              aria-pressed={view === k}
              onClick={() => setView(k)}
              className={`rounded-full px-3 py-1 transition-colors ${view === k ? 'bg-ink text-paper' : 'text-graphite hover:text-ink'}`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
      <div className="relative flex-1">
        {view === 'sim' ? (
          <Demo />
        ) : (
          <img
            src={p.image}
            alt={`${p.title} dashboard`}
            loading="lazy"
            decoding="async"
            width={960}
            height={960}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
      </div>
    </div>
  );
}

function ProjectRow({ p, i }: { p: Project; i: number }) {
  // panel on the left for even rows, on the right for odd rows (large screens only)
  const flip = i % 2 === 1;
  const textCol = flip ? 'lg:col-start-1' : 'lg:col-start-2';
  const panelCol = flip ? 'lg:col-start-2' : 'lg:col-start-1';
  return (
    <article
      className="reveal grid gap-7 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-0"
      aria-labelledby={`${p.id}-title`}
    >
      <header className={`${textCol} lg:row-start-1 lg:pt-4`}>
        <div className="mb-4 flex items-center gap-3">
          <span className="font-mono text-[13px] text-flood">{String(i + 1).padStart(2, '0')}</span>
          <span className="h-px w-8 bg-rule" />
          <span className="label">{p.tag}</span>
        </div>
        <h3 id={`${p.id}-title`} className="sub-title">
          {p.title}
        </h3>
        <p className="mt-2 font-serif text-2xl italic text-graphite">{p.subtitle}</p>
        <p className="mt-5 text-[17px] leading-relaxed text-ink/85">{p.summary}</p>
      </header>

      <div className={`${panelCol} lg:row-span-2 lg:row-start-1`}>
        <Panel p={p} />
      </div>

      <div className={`${textCol} lg:row-start-2`}>
        <dl className="mt-1 flex flex-wrap gap-x-8 gap-y-4 border-y border-rule py-5">
          {p.metrics.map((m) => (
            <div key={m.label} className="flex flex-col-reverse">
              <dt className="label mt-0.5 !normal-case !tracking-normal">{m.label}</dt>
              <dd className="font-display text-3xl font-bold tracking-tight">{m.value}</dd>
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

        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Built with">
          {p.stack.map((s) => (
            <li key={s} className="chip">
              {s}
            </li>
          ))}
        </ul>

        <a
          href={p.repo}
          target="_blank"
          rel="noreferrer"
          className="group mt-7 inline-flex items-center gap-1.5 border-b-2 border-ink pb-0.5 text-[15px] font-medium transition-colors hover:border-flood hover:text-flood"
        >
          Read the code<span className="sr-only"> for {p.title}</span>
          <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
        </a>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="page py-24 lg:py-32">
      <header className="reveal mb-14 grid gap-6 lg:mb-24 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="label mb-4">§ 01 — Selected projects</p>
          <h2 id="projects-title" className="section-title">
            Don&apos;t read about them.
            <br />
            <span className="accent">Poke them.</span>
          </h2>
        </div>
        <p className="max-w-sm text-[16px] leading-relaxed text-graphite">
          My three strongest projects, each with a small live simulation of what it does. Drag the rain, watch the cars,
          read the signal.
        </p>
      </header>

      <div className="space-y-20 lg:space-y-32">
        {projects.map((p, i) => (
          <ProjectRow key={p.id} p={p} i={i} />
        ))}
      </div>

      <div className="reveal mt-20 border-t border-rule pt-10 lg:mt-28">
        <h3 className="mb-6 font-display text-2xl font-bold tracking-tight">More on GitHub</h3>
        <ul className="grid gap-4 md:grid-cols-2">
          {moreProjects.map((m) => (
            <li key={m.title}>
              <a
                href={m.repo}
                target="_blank"
                rel="noreferrer"
                className="sheet lift group flex h-full items-start justify-between gap-4 !rounded-2xl p-5"
              >
                <span>
                  <span className="block text-[17px] font-bold">{m.title}</span>
                  <span className="mt-1 block text-[15px] leading-relaxed text-graphite">{m.summary}</span>
                  <span className="mt-3 block font-mono text-[12px] text-graphite">{m.stack.join(' · ')}</span>
                </span>
                <ArrowUpRight
                  size={18}
                  className="mt-1 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </a>
            </li>
          ))}
          <li>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="lift group flex h-full items-center justify-between gap-4 rounded-2xl border border-dashed border-ink/25 p-5 hover:border-solid"
            >
              <span className="flex items-center gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-paper" aria-hidden>
                  <Github size={19} />
                </span>
                <span>
                  <span className="block text-[17px] font-bold">All repositories</span>
                  <span className="mt-0.5 block font-mono text-[13px] text-graphite">github.com/Muneeb759</span>
                </span>
              </span>
              <ArrowUpRight
                size={18}
                className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
