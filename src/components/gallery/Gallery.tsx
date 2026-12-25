'use client';

import { useEffect, useRef, useState } from 'react';
import { caseStudyPath } from '@/lib/paths';
import { doors, galleries, type DoorKey, type Project } from '@/lib/data';
import { prefersReducedMotion, useInView } from '@/lib/hooks';
import { TLink } from '@/lib/transition';
import MaskText from '../MaskText';
import Mockup from './Mockup';

/** One project. The card lifts in when it scrolls into view, then its tags pop in one by one. */
function ProjectCard({ p, i }: { p: Project; i: number }) {
  const [ref, inView] = useInView<HTMLElement>(0.12);
  const flip = i % 2 === 1;
  return (
    <article
      id={p.id}
      ref={ref}
      className="scroll-mt-24 rounded-[24px] border border-fg/[0.08] bg-surface p-6 shadow-[0_-18px_50px_-28px_rgba(0,0,0,0.45)] transition-[opacity,transform] duration-700 ease-[cubic-bezier(.16,1,.3,1)] sm:p-9"
      style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(48px)' }}
    >
      <div className={`grid items-center gap-9 lg:grid-cols-2 lg:gap-12 ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        <div className="min-w-0">
          <p className="tag text-accent">{p.category}</p>
          <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,2.8rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">{p.name}</h2>
          <p className="mt-2 font-mono text-[12px] text-subtle">{p.type}</p>
          <p className="mt-5 text-[1.02rem] leading-relaxed text-fg/75">{p.description}</p>
          <ul className="mt-5 space-y-2 text-[14.5px] text-muted">
            {p.bullets.map((b) => (
              <li key={b.text} className="flex gap-3">
                <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-brass" aria-hidden />
                {b.href ? (
                  <a href={b.href} target="_blank" rel="noreferrer" className="[overflow-wrap:anywhere] text-fg underline decoration-fg/30 underline-offset-4 hover:decoration-fg sm:break-normal">
                    {b.text}
                    <span className="sr-only"> (opens in a new tab)</span> ↗
                  </a>
                ) : (
                  <span>{b.text}</span>
                )}
              </li>
            ))}
          </ul>
          {p.page && (
            <TLink href={caseStudyPath(p.page)} className="mt-5 inline-block text-[15px] font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">
              How {p.name} works <span aria-hidden>→</span>
            </TLink>
          )}
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Built with">
            {p.tags.map((t, k) => (
              <li
                key={t}
                className="chip transition-[opacity,transform] duration-300"
                style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(8px)', transitionDelay: `${400 + k * 40}ms` }}
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0">
          <Mockup m={p.mockup} name={p.name} />
        </div>
      </div>
    </article>
  );
}

const STACK_TOP = 88; // px below the top of the screen where the first card stops
const CARD_RADIUS = 24; // corner radius of a card, in px
const STACK_STEP = 18; // each later card stops a little lower, so the edges of the cards below show

/**
 * Project cards that stack as you scroll: each card stops near the top and the
 * next one slides up over it, while the cards underneath shrink a little and
 * dim. A card that is taller than the one on top of it is cut off, so no strip
 * of it shows below. Only on screens tall enough to show a whole card; elsewhere the cards
 * simply follow one another.
 */
function CardStack({ projects }: { projects: Project[] }) {
  const slots = useRef<(HTMLDivElement | null)[]>([]);
  const inner = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px) and (min-height: 700px)');
    let raf = 0;
    const update = () => {
      raf = 0;
      const on = mq.matches && !prefersReducedMotion();
      const vh = window.innerHeight;
      // Last card first: each card needs to know where the one on top of it ends.
      let coverBottom = Infinity;
      for (let i = slots.current.length - 1; i >= 0; i--) {
        const slot = slots.current[i];
        const card = inner.current[i];
        if (!slot || !card) continue;
        const top = STACK_TOP + i * STACK_STEP;
        const fits = card.offsetHeight + top <= vh - 12;
        slot.style.position = on && fits ? 'sticky' : 'static';
        slot.style.top = `${top}px`;
        // how far the next card has slid over this one: 0 = not yet, 1 = fully on top
        const next = slots.current[i + 1];
        let p = 0;
        if (on && fits && next) {
          const h = card.offsetHeight;
          const nextTop = next.getBoundingClientRect().top;
          p = Math.min(1, Math.max(0, (top + h - nextTop) / Math.max(1, h - STACK_STEP)));
        }
        const scale = 1 - 0.06 * p;
        card.style.transform = p ? `scale(${scale})` : '';
        card.style.filter = p ? `brightness(${1 - 0.22 * p})` : '';
        const bottom = slot.getBoundingClientRect().top + card.offsetHeight * scale;
        const extra = p ? bottom - coverBottom : 0;
        // Cut a little higher than needed, to stay clear of the rounded corners.
        // The negative sides keep the card's shadow.
        card.style.clipPath = extra > 0 ? `inset(-80px -80px ${extra / scale + CARD_RADIUS}px)` : '';
        coverBottom = extra > 0 ? coverBottom : bottom;
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    mq.addEventListener('change', schedule);
    // cards change height when their images and demos load
    const ro = new ResizeObserver(schedule);
    inner.current.forEach((el) => el && ro.observe(el));
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      mq.removeEventListener('change', schedule);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="page space-y-8 pb-24 sm:space-y-12">
      {projects.map((p, i) => (
        <div
          key={p.id}
          ref={(el) => {
            slots.current[i] = el;
          }}
        >
          <div
            ref={(el) => {
              inner.current[i] = el;
            }}
            className="origin-top"
          >
            <ProjectCard p={p} i={i} />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Thin bar along the bottom of the screen that fills as you read down the page. */
function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setP(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      });
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, []);
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 h-[3px] bg-fg/5" aria-hidden>
      <div className="h-full origin-left bg-brass" style={{ transform: `scaleX(${p})` }} />
    </div>
  );
}

export default function Gallery({ k }: { k: DoorKey }) {
  const g = galleries[k];
  const door = doors.find((d) => d.key === k)!;
  const n = doors.findIndex((d) => d.key === k) + 1;
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <>
      <section className="relative overflow-hidden pb-14 pt-32 sm:pt-40">
        {/* a glow in the door's colour; softer in light mode (see --glow) */}
        <div
          className="absolute inset-0"
          style={{ background: `radial-gradient(ellipse 80% 60% at 20% 0%, ${door.color} 0%, transparent 70%)`, opacity: 'var(--glow)' }}
          aria-hidden
        />
        <div className="page relative">
          <TLink href="/#doors" className={`enter ${ready ? 'is-in' : ''} tag inline-flex items-center gap-2 text-subtle hover:text-fg`}>
            <span aria-hidden>←</span> Back to the doors
          </TLink>
          <p className={`enter ${ready ? 'is-in' : ''} tag mt-10 text-accent`} style={{ animationDelay: '80ms' }}>
            Door {String(n).padStart(2, '0')} · {g.projects.length} projects
          </p>
          <MaskText as="h1" now={ready} slow className="display mt-4 text-[clamp(2.8rem,9vw,7.5rem)]" lines={[g.title]} />
          <p className={`enter ${ready ? 'is-in' : ''} mt-6 max-w-[40rem] text-[1.08rem] leading-relaxed text-muted`} style={{ animationDelay: '300ms' }}>
            {g.subtitle}
          </p>
        </div>
      </section>

      <CardStack projects={g.projects} />

      <nav className="page flex flex-wrap items-center justify-between gap-4 border-t border-fg/10 py-10" aria-label="Other doors">
        <TLink href="/#doors" className="btn-outline">
          ← Back to the doors
        </TLink>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-subtle">
          {doors
            .filter((d) => d.key !== k)
            .map((d) => (
              <li key={d.key}>
                <TLink href={`/${d.key}/`} className="hover:text-fg">
                  {d.title} →
                </TLink>
              </li>
            ))}
        </ul>
      </nav>
      <ScrollProgress />
    </>
  );
}
