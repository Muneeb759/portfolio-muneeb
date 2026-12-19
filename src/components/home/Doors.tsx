'use client';

import Link from 'next/link';
import { useRef, useState, type MouseEvent } from 'react';
import { doors, galleries, type DoorKey } from '@/lib/data';
import { prefersReducedMotion } from '@/lib/hooks';
import { TLink, useTransition } from '@/lib/transition';
import DoorArt from '../DoorArt';
import MaskText, { Enter } from '../MaskText';

type Rect = { t: number; r: number; b: number; l: number };

/** One door: frame, dark room behind, and a leaf that swings open on its left hinge. */
function Door({ k, opening, onEnter }: { k: (typeof doors)[number]; opening: boolean; onEnter: (e: MouseEvent<HTMLAnchorElement>, key: DoorKey, room: HTMLElement) => void }) {
  const room = useRef<HTMLDivElement>(null);
  const count = galleries[k.key].projects.length;
  return (
    <Link
      href={`/${k.key}/`}
      onClick={(e) => room.current && onEnter(e, k.key, room.current)}
      className="group block rounded-[10px] focus-visible:outline-offset-8"
      aria-label={`${k.title}: ${count} projects`}
    >
      <DoorArt
        color={k.color}
        plate={k.plate}
        roomRef={room}
        leafClassName={`transition-transform ${
          opening
            ? 'duration-[500ms] ease-[cubic-bezier(.5,0,.3,1)] [transform:rotateY(-105deg)]'
            : 'duration-[600ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:[transform:rotateY(-28deg)] group-focus-visible:[transform:rotateY(-28deg)]'
        }`}
      />
      <div className="mt-4 flex items-baseline justify-between gap-3">
        <span className="text-[1.05rem] font-semibold">{k.title}</span>
        <span className="text-[13px] text-white/55 transition-colors group-hover:text-white">
          {count} {count === 1 ? 'project' : 'projects'} <span aria-hidden>→</span>
        </span>
      </div>
    </Link>
  );
}

export default function Doors() {
  const { go, doorGo } = useTransition();
  const [opening, setOpening] = useState<DoorKey | null>(null);
  const [voidRect, setVoidRect] = useState<Rect | null>(null);
  const [full, setFull] = useState(false);

  const enter = (e: MouseEvent<HTMLAnchorElement>, key: DoorKey, room: HTMLElement) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (opening) return;
    const href = `/${key}/`;
    if (prefersReducedMotion()) {
      go(href);
      return;
    }
    // 0–600ms: the door swings open and the dark room behind it grows to fill the screen
    const r = room.getBoundingClientRect();
    setOpening(key);
    // once the door is mostly open, the room takes over and grows
    window.setTimeout(() => {
      setVoidRect({ t: r.top, r: window.innerWidth - r.right, b: window.innerHeight - r.bottom, l: r.left });
      requestAnimationFrame(() => requestAnimationFrame(() => setFull(true)));
    }, 300);
    // 600ms: hold black · 900ms: navigate
    doorGo(href);
  };

  return (
    <section id="doors" className="relative bg-coal py-28 text-white sm:py-36" aria-labelledby="doors-title">
      <div className="page">
        <p className="tag text-brass">The work</p>
        <MaskText as="h2" id="doors-title" className="display mt-4 text-[clamp(2.4rem,6.5vw,5.2rem)]" lines={['Pick a door,', 'see the work.']} />
        <Enter as="p" className="mt-6 max-w-[36rem] text-[1.05rem] text-white/60" delay={150}>
          One room for each kind of work I do. Everything inside is real: shipped products, client work and research,
          with a live simulation where I could build one.
        </Enter>

        {/* doors, from md up */}
        <div className="mt-16 hidden grid-cols-4 gap-6 md:grid lg:gap-10">
          {doors.map((d, i) => (
            <Enter key={d.key} delay={i * 90}>
              <Door k={d} opening={opening === d.key} onEnter={enter} />
            </Enter>
          ))}
        </div>

        {/* phones: a simple list */}
        <ul className="mt-12 divide-y divide-white/10 border-y border-white/10 md:hidden">
          {doors.map((d) => {
            const count = galleries[d.key].projects.length;
            return (
              <li key={d.key}>
                <TLink href={`/${d.key}/`} className="flex items-center gap-4 py-5">
                  <span className="relative h-16 w-9 shrink-0 rounded-t-[3px] border-[3px] border-b-0 border-[#3a332b]" style={{ background: d.color }} aria-hidden>
                    <span className="absolute left-1/2 top-[42%] h-1.5 w-5 -translate-x-1/2 rounded-[1px] bg-brass" />
                    <span className="absolute right-1 top-[55%] h-1.5 w-1.5 rounded-full bg-brass" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-[1.1rem] font-semibold">{d.title}</span>
                    <span className="text-[13px] text-white/50">
                      {count} {count === 1 ? 'project' : 'projects'}
                    </span>
                  </span>
                  <span aria-hidden className="text-white/50">
                    →
                  </span>
                </TLink>
              </li>
            );
          })}
        </ul>

        <p className="mt-12 text-[14px] text-white/50">
          Want the full list instead?{' '}
          <TLink href="/work/" className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
            See all work in one place
          </TLink>
        </p>
      </div>

      {/* the room behind the door, growing to fill the screen */}
      {voidRect && (
        <div
          aria-hidden
          className="fixed inset-0 z-[70] bg-black"
          style={{
            clipPath: full ? 'inset(0px 0px 0px 0px)' : `inset(${voidRect.t}px ${voidRect.r}px ${voidRect.b}px ${voidRect.l}px)`,
            transition: 'clip-path 280ms cubic-bezier(.6,0,.4,1)',
          }}
        />
      )}
    </section>
  );
}
