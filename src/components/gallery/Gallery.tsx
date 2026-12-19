'use client';

import { useEffect, useState } from 'react';
import { doors, galleries, type DoorKey, type Project } from '@/lib/data';
import { useInView } from '@/lib/hooks';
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
      className="scroll-mt-24 rounded-[24px] border border-white/[0.07] bg-card p-6 transition-[opacity,transform] duration-700 ease-[cubic-bezier(.16,1,.3,1)] sm:p-9"
      style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(48px)' }}
    >
      <div className={`grid items-center gap-9 lg:grid-cols-2 lg:gap-12 ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        <div className="min-w-0">
          <p className="tag text-brass">{p.category}</p>
          <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,2.8rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">{p.name}</h2>
          <p className="mt-2 font-mono text-[12px] text-white/55">{p.type}</p>
          <p className="mt-5 text-[1.02rem] leading-relaxed text-white/70">{p.description}</p>
          <ul className="mt-5 space-y-2 text-[14.5px] text-white/65">
            {p.bullets.map((b) => (
              <li key={b.text} className="flex gap-3">
                <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-brass" aria-hidden />
                {b.href ? (
                  <a href={b.href} target="_blank" rel="noreferrer" className="break-all text-white underline decoration-white/30 underline-offset-4 hover:decoration-white sm:break-normal">
                    {b.text}
                    <span className="sr-only"> (opens in a new tab)</span> ↗
                  </a>
                ) : (
                  <span>{b.text}</span>
                )}
              </li>
            ))}
          </ul>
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
    <div className="fixed inset-x-0 bottom-0 z-40 h-[3px] bg-white/5" aria-hidden>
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
      <section className="relative overflow-hidden pb-14 pt-32 sm:pt-40" style={{ background: `radial-gradient(ellipse 80% 60% at 20% 0%, ${door.color} 0%, transparent 70%)` }}>
        <div className="page">
          <TLink href="/#doors" className={`enter ${ready ? 'is-in' : ''} tag inline-flex items-center gap-2 text-white/55 hover:text-white`}>
            <span aria-hidden>←</span> Back to the doors
          </TLink>
          <p className={`enter ${ready ? 'is-in' : ''} tag mt-10 text-brass`} style={{ animationDelay: '80ms' }}>
            Door {String(n).padStart(2, '0')} · {g.projects.length} projects
          </p>
          <MaskText as="h1" now={ready} slow className="display mt-4 text-[clamp(2.8rem,9vw,7.5rem)]" lines={[g.title]} />
          <p className={`enter ${ready ? 'is-in' : ''} mt-6 max-w-[40rem] text-[1.08rem] leading-relaxed text-white/60`} style={{ animationDelay: '300ms' }}>
            {g.subtitle}
          </p>
        </div>
      </section>

      <div className="page space-y-8 pb-24 sm:space-y-12">
        {g.projects.map((p, i) => (
          <ProjectCard key={p.id} p={p} i={i} />
        ))}
      </div>

      <nav className="page flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-10" aria-label="Other doors">
        <TLink href="/#doors" className="btn-ghost-light">
          ← Back to the doors
        </TLink>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-white/55">
          {doors
            .filter((d) => d.key !== k)
            .map((d) => (
              <li key={d.key}>
                <TLink href={`/${d.key}/`} className="hover:text-white">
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
