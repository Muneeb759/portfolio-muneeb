'use client';

import { useEffect, useRef, useState } from 'react';
import { bio, story } from '@/lib/data';
import { useMedia } from '@/lib/hooks';
import MaskText, { Enter } from './MaskText';


/** Big year with sonar rings pulsing out behind it. The old year fades out as the new one fades in. */
function Year({ year }: { year: string }) {
  const [cur, setCur] = useState(year);
  const [old, setOld] = useState<string | null>(null);
  if (year !== cur) {
    setOld(cur);
    setCur(year);
  }
  useEffect(() => {
    if (!old) return;
    const id = window.setTimeout(() => setOld(null), 460);
    return () => clearTimeout(id);
  }, [old]);
  return (
    <div className="relative grid h-[min(46vh,360px)] w-full place-items-center">
      <div className="absolute aspect-square h-full" aria-hidden>
        {[0, 1, 2].map((r) => (
          <span key={r} className="sonar-ring" style={{ animationDelay: `${r * 1.33}s` }} />
        ))}
      </div>
      {old && (
        <span key={`out-${old}`} className="absolute text-[clamp(6rem,13vw,11rem)] font-extrabold leading-none tracking-[-0.06em] text-fg" style={{ animation: 'fadeOut 450ms ease forwards' }} aria-hidden>
          {old}
        </span>
      )}
      <span key={`in-${cur}`} className="absolute text-[clamp(6rem,13vw,11rem)] font-extrabold leading-none tracking-[-0.06em] text-fg" style={old ? { animation: 'fadeSwap 450ms ease both' } : undefined}>
        {cur}
      </span>
    </div>
  );
}

/** Desktop: the section pins, a green dot slides down the line, and each step of the story takes its turn. */
function Pinned() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ctx: { revert: () => void } | undefined;
    let dead = false;
    (async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      if (dead || !section.current) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: section.current,
          start: 'top top',
          end: () => `+=${window.innerHeight * 0.75 * story.length}`,
          pin: true,
          scrub: true,
          onUpdate: (self) => {
            setProgress(self.progress);
            setActive(Math.min(story.length - 1, Math.floor(self.progress * story.length)));
          },
        });
      }, section);
    })();
    return () => {
      dead = true;
      ctx?.revert();
    };
  }, []);

  const s = story[active];
  return (
    // GSAP moves the pinned section into a spacer element. This plain wrapper keeps
    // React's parent node the same, so unmounting (leaving the page) cannot crash.
    <div>
      <section ref={section} className="relative h-[100svh] overflow-hidden" aria-label="Timeline">
        <div className="grid h-full grid-cols-[1fr_1fr]">
          {/* left: the year, on a background that cools from warm to blue */}
          <div className="relative flex items-center justify-center bg-[rgb(var(--story-a))]">
            {/* the cool colour fades in over the warm one as you scroll (both change with the theme) */}
            <div className="absolute inset-0 bg-[rgb(var(--story-b))]" style={{ opacity: progress }} aria-hidden />
            <Year year={s.year} />
            <p className="tag absolute bottom-10 left-10 text-muted">Scroll to go back in time</p>
          </div>

          {/* right: the line, the dot, and the story */}
          <div className="relative flex items-center bg-canvas">
            <div className="absolute bottom-[14%] left-10 top-[14%] w-px bg-fg/15" aria-hidden>
              {story.map((_, i) => (
                <span
                  key={i}
                  className={`absolute left-1/2 h-2 w-2 -translate-x-1/2 rounded-full transition-colors duration-300 ${i <= active ? 'bg-fg/70' : 'bg-fg/20'}`}
                  style={{ top: `${(i / (story.length - 1)) * 100}%` }}
                />
              ))}
              <span
                className="absolute left-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-live shadow-[0_0_0_6px_rgba(74,222,128,0.15),0_0_24px_rgba(74,222,128,0.6)]"
                style={{ top: `${progress * 100}%` }}
              />
            </div>
            <div className="pl-24 pr-12" aria-live="polite">
              <div key={active} style={{ animation: 'enter-up 450ms ease-out both' }}>
                <p className="tag text-accent">{s.range}</p>
                <h2 className="mt-4 max-w-[30rem] text-[clamp(2rem,3.4vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">{s.title}</h2>
                <p className="mt-3 text-[15px] text-subtle">{s.place}</p>
                <ul className="mt-6 space-y-2 text-[1.02rem] text-fg/75">
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <p className="mt-10 font-mono text-[12px] text-subtle">
                  {String(active + 1).padStart(2, '0')} / {String(story.length).padStart(2, '0')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/** Phones, short screens and reduced motion: a plain vertical timeline. */
function List() {
  return (
    <ol className="page relative pb-24 pt-4">
      <span className="absolute bottom-24 left-[calc(1.25rem+5px)] top-4 w-px bg-fg/15 sm:left-[calc(2rem+5px)]" aria-hidden />
      {story.map((s, i) => (
        <Enter key={s.title} as="li" className="relative pb-12 pl-10" delay={i * 40}>
          <span className={`absolute left-0 top-2 h-[11px] w-[11px] rounded-full ${i === 0 ? 'bg-live' : 'bg-fg/50'}`} aria-hidden />
          <p className="tag text-accent">{s.range}</p>
          <h2 className="mt-2 text-[1.6rem] font-extrabold leading-tight tracking-tight">{s.title}</h2>
          <p className="mt-1 text-[14px] text-subtle">{s.place}</p>
          <ul className="mt-3 space-y-1 text-fg/75">
            {s.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </Enter>
      ))}
    </ol>
  );
}

export default function Story() {
  const big = useMedia('(min-width: 1024px) and (min-height: 640px)');
  const reduced = useMedia('(prefers-reduced-motion: reduce)');
  const motion = !reduced;
  return (
    <>
      <section className="page pb-16 pt-32 sm:pt-40">
        <p className="tag text-accent">My story</p>
        <MaskText as="h1" now slow className="display mt-4 text-[clamp(2.8rem,8.5vw,7rem)]" lines={['From a CS classroom', 'to production code.']} />
        <Enter as="p" className="mt-6 max-w-[38rem] text-[1.08rem] leading-relaxed text-muted" delay={250}>
          Based in Karachi, and happiest when something I built is being used by real people. Here is how I got
          here, starting with now.
        </Enter>
        <Enter as="p" className="mt-5 max-w-[38rem] text-[1rem] leading-relaxed text-subtle" delay={300}>
          {bio}
        </Enter>
      </section>
      {big && motion ? <Pinned /> : <List />}
    </>
  );
}
