'use client';

import Link from 'next/link';
import { useRef, useState, type FocusEvent, type MouseEvent } from 'react';
import { doors, galleries, type Door as DoorInfo, type DoorKey } from '@/lib/data';
import { prefersReducedMotion } from '@/lib/hooks';
import { TLink, useTransition } from '@/lib/transition';
import DoorArt from '../DoorArt';
import MaskText, { Enter } from '../MaskText';

type EnterFn = (e: MouseEvent<HTMLAnchorElement>, key: DoorKey, art: HTMLElement, ajar: boolean) => void;

/** One door. It stays shut until you hover (or tab to) it; then it opens a crack and says "Click to enter". */
function Door({ d, active, dim, hidden, onActive, onEnter }: { d: DoorInfo; active: boolean; dim: boolean; hidden: boolean; onActive: () => void; onEnter: EnterFn }) {
  const art = useRef<HTMLDivElement>(null);
  const count = galleries[d.key].projects.length;
  return (
    <Link
      href={`/${d.key}/`}
      onMouseEnter={onActive}
      onFocus={onActive}
      onClick={(e) => art.current && onEnter(e, d.key, art.current, active)}
      className="block rounded-[10px] transition-opacity duration-500 focus-visible:outline-offset-8"
      style={{ opacity: hidden ? 0 : dim ? 0.14 : 1 }}
      aria-label={`${d.title}: ${d.tagline}. ${count} projects`}
    >
      <div ref={art} className="relative">
        <DoorArt
          color={d.color}
          plate={d.plate}
          leafClassName={`transition-transform duration-[650ms] ease-[cubic-bezier(.2,.8,.2,1)] ${active ? '[transform:rotateY(-24deg)]' : ''}`}
        />
        <span
          className={`pointer-events-none absolute left-1/2 top-[62%] -translate-x-1/2 whitespace-nowrap rounded-full bg-[#111] px-3.5 py-1.5 text-[12px] font-medium text-white shadow-lg transition-[opacity,transform] duration-300 ${
            active ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'
          }`}
          aria-hidden
        >
          Click to enter
        </span>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-3">
        <span className="text-[1.05rem] font-semibold">{d.title}</span>
        <span className={`text-[13px] transition-colors ${active ? 'text-fg' : 'text-subtle'}`}>
          {count} {count === 1 ? 'project' : 'projects'} <span aria-hidden>→</span>
        </span>
      </div>
    </Link>
  );
}

/** What is behind a door: shown beside it while it is hovered. */
function DoorDetails({ d, side }: { d: DoorInfo; side: 'left' | 'right' }) {
  const count = galleries[d.key].projects.length;
  return (
    <div className="panel-in" style={{ ['--from' as string]: side === 'right' ? '-14px' : '14px' }}>
      <p className="text-[clamp(1.8rem,2.7vw,2.5rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">{d.title}</p>
      <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.14em] text-accent">{d.tagline}</p>
      <ul className="mt-6 space-y-3">
        {d.points.map((pt, i) => (
          <li key={pt} className="panel-in flex items-center gap-3 text-[15px] text-fg/85" style={{ animationDelay: `${80 + i * 45}ms` }}>
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent text-canvas">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            {pt}
          </li>
        ))}
      </ul>
      <p className="mt-6 text-[13px] text-subtle">
        {count} {count === 1 ? 'project' : 'projects'} inside →
      </p>
    </div>
  );
}

export default function Doors() {
  const { go, doorGo } = useTransition();
  const [hover, setHover] = useState<number | null>(null);
  const [opening, setOpening] = useState<DoorKey | null>(null);

  const enter: EnterFn = (e, key, art, ajar) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (opening) return;
    const href = `/${key}/`;
    if (prefersReducedMotion()) {
      go(href);
      return;
    }
    // a copy of this door takes over in the transition layer: it opens fully and we walk in
    const r = art.getBoundingClientRect();
    setOpening(key);
    doorGo(href, { left: r.left, top: r.top, width: r.width, height: r.height }, ajar);
  };

  // details sit to the right of the first two doors and to the left of the last two
  const side = hover !== null && hover >= 2 ? 'left' : 'right';
  const col = hover === null ? 0 : side === 'right' ? hover + 1 : hover - 2;

  return (
    <section id="doors" className="relative bg-canvas py-28 text-fg sm:py-36" aria-labelledby="doors-title">
      <div className="page">
        <p className="tag text-accent">The work</p>
        <MaskText as="h2" id="doors-title" className="display mt-4 text-[clamp(2.4rem,6.5vw,5.2rem)]" lines={['Pick a door,', 'see the work.']} />
        <Enter as="p" className="mt-6 max-w-[36rem] text-[1.05rem] text-muted" delay={150}>
          One room for each kind of work I do. Everything inside is real: shipped products, client work and research,
          with a live simulation where I could build one.
        </Enter>

        {/* doors, from md up */}
        <div
          className="relative mt-16 hidden grid-cols-4 gap-[var(--gap)] [--gap:24px] md:grid lg:[--gap:40px]"
          onMouseLeave={() => setHover(null)}
          onBlur={(e: FocusEvent<HTMLDivElement>) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHover(null);
          }}
        >
          {doors.map((d, i) => (
            <Enter key={d.key} delay={i * 90}>
              <Door
                d={d}
                active={hover === i}
                dim={hover !== null && hover !== i}
                hidden={opening === d.key}
                onActive={() => setHover(i)}
                onEnter={enter}
              />
            </Enter>
          ))}

          {/* the hovered door's details, over the faded doors beside it */}
          <div
            className="pointer-events-none absolute top-[16%] transition-opacity duration-300"
            style={{
              left: `calc((100% + var(--gap)) * ${col} / 4)`,
              width: `calc((100% + var(--gap)) / 2 - var(--gap))`,
              opacity: hover === null ? 0 : 1,
            }}
            aria-hidden
          >
            {hover !== null && <DoorDetails key={hover} d={doors[hover]} side={side} />}
          </div>
        </div>

        {/* phones: a simple list */}
        <ul className="mt-12 divide-y divide-fg/10 border-y border-fg/10 md:hidden">
          {doors.map((d) => {
            const count = galleries[d.key].projects.length;
            return (
              <li key={d.key}>
                <TLink href={`/${d.key}/`} className="flex items-center gap-4 py-5">
                  <span className="relative h-16 w-9 shrink-0 rounded-t-[3px] border-[3px] border-b-0 border-[#3a332b]" style={{ background: d.color }} aria-hidden>
                    <span className="absolute left-1/2 top-[42%] h-1.5 w-5 -translate-x-1/2 rounded-[1px] bg-brass" />
                    <span className="absolute right-1 top-[55%] h-1.5 w-1.5 rounded-full bg-brass" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[1.1rem] font-semibold">{d.title}</span>
                    <span className="block text-[13px] text-subtle">
                      {d.tagline} · {count} {count === 1 ? 'project' : 'projects'}
                    </span>
                  </span>
                  <span aria-hidden className="text-subtle">
                    →
                  </span>
                </TLink>
              </li>
            );
          })}
        </ul>

        <p className="mt-12 text-[14px] text-subtle">
          Want the full list instead?{' '}
          <TLink href="/work/" className="text-fg underline decoration-fg/30 underline-offset-4 hover:decoration-fg">
            See all work in one place
          </TLink>
        </p>
      </div>
    </section>
  );
}
