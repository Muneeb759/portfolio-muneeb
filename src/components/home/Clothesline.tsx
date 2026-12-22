'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { snapshots } from '@/lib/data';
import { prefersReducedMotion, useMedia } from '@/lib/hooks';
import { useTheme } from '@/lib/theme';
import MaskText from '../MaskText';

const cards = snapshots.flatMap((s) => s.images.map((img) => ({ ...img, project: s.project, bg: s.bg, bgDark: s.bgDark })));
const tilt = [-2.2, 1.6, -1.2, 2.4, -1.8, 1.1, -2.6];

/** A wooden peg holding the photo on the line. */
function Peg() {
  return (
    <span className="absolute -top-5 left-1/2 z-10 h-9 w-3.5 -translate-x-1/2 rounded-[3px] bg-gradient-to-b from-[#c9a26b] to-[#9a7444] shadow-[0_2px_3px_rgba(0,0,0,0.3)]" aria-hidden>
      <span className="absolute inset-x-0 top-3 h-px bg-black/25" />
      <span className="absolute left-1/2 top-[13px] h-2 w-2 -translate-x-1/2 rounded-full border border-[#6b6b6b] bg-[#bdbdbd]" />
    </span>
  );
}

function Card({ c, i }: { c: (typeof cards)[number]; i: number }) {
  return (
    <figure className="relative shrink-0" style={{ transform: `rotate(${tilt[i % tilt.length]}deg)`, transformOrigin: '50% -20px' }}>
      <div className="sway" style={{ animationDelay: `${-i * 0.7}s` }}>
        <Peg />
        <div className="w-[min(78vw,460px)] bg-[#fbfaf6] p-3 pb-12 shadow-[0_25px_40px_-20px_rgba(0,0,0,0.45)]">
          <div className="relative aspect-[16/10] overflow-hidden bg-[#ddd]">
            <Image src={c.src} alt={c.alt} fill sizes="460px" className="object-cover object-top" />
          </div>
          <figcaption className="absolute bottom-3 left-4 right-4 flex justify-between font-mono text-[12px] text-coal/60">
            <span>
              {c.project}
              {c.concept && ' · concept art'}
            </span>
            <span>
              {String(i + 1).padStart(2, '0')}/{String(cards.length).padStart(2, '0')}
            </span>
          </figcaption>
        </div>
      </div>
    </figure>
  );
}

/**
 * Screenshots pegged to a line. On wide screens the section pins and scrolling
 * moves the line sideways; the background shifts to each project's colour.
 * On phones it is a plain swipeable row.
 */
export default function Clothesline() {
  const wide = useMedia('(min-width: 768px)');
  const theme = useTheme();
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!wide || prefersReducedMotion()) return;
    let ctx: { revert: () => void } | undefined;
    let dead = false;
    (async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      if (dead || !section.current || !track.current) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        const distance = () => Math.max(0, track.current!.scrollWidth - window.innerWidth);
        let last = -1;
        gsap.to(track.current, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(cards.length - 1, Math.round(self.progress * (cards.length - 1)));
              if (idx === last) return;
              last = idx;
              setActive(idx);
            },
          },
        });
      }, section);
    })();
    return () => {
      dead = true;
      ctx?.revert();
    };
  }, [wide]);

  return (
    // GSAP moves the pinned section into a spacer element. This plain wrapper keeps
    // React's parent node the same, so unmounting (leaving the page) cannot crash.
    <div>
      <section
        ref={section}
        className="relative overflow-hidden text-fg"
        // each project has its own colour, in a light and a dark shade; CSS eases between them
        style={{ backgroundColor: theme === 'dark' ? cards[active].bgDark : cards[active].bg, transition: 'background-color 600ms ease' }}
        aria-labelledby="line-title"
      >
        <div className="flex flex-col justify-center py-24 md:min-h-[100svh]">
          <div className="page flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="tag text-muted">From the workbench</p>
              <MaskText as="h2" id="line-title" className="display mt-4 text-[clamp(2.2rem,5.5vw,4.4rem)]" lines={['Work in pictures,', 'pegged up to dry.']} />
            </div>
            <p className="max-w-[22rem] text-[15px] text-muted">
              Screens, maps and charts from my projects. Concept art is marked.{' '}
              <span className="hidden md:inline">Keep scrolling to move along the line.</span>
              <span className="md:hidden">Swipe to move along the line.</span>
            </p>
          </div>

          <div className="relative mt-16">
            {/* the line */}
            <span className="absolute inset-x-0 top-0 h-[2px] bg-[#7a6a55]/60" aria-hidden />
            <div
              ref={track}
              className={`flex gap-[clamp(28px,5vw,72px)] px-[max(20px,calc((100vw-1200px)/2+32px))] pt-1 ${
                wide ? '' : 'snap-x snap-mandatory overflow-x-auto pb-6 [scrollbar-width:none]'
              }`}
              tabIndex={wide ? undefined : 0}
              aria-label="Project pictures"
            >
              {cards.map((c, i) => (
                <div key={c.src} className="snap-center">
                  <Card c={c} i={i} />
                </div>
              ))}
              <span className="w-px shrink-0" aria-hidden />
            </div>
          </div>

          {wide && (
            <div className="page mt-10 flex items-center gap-4 font-mono text-[12px] text-muted" aria-hidden>
              <span className="w-28">{cards[active].project}</span>
              <span className="relative h-[2px] flex-1 bg-fg/10">
                <span className="absolute inset-y-0 left-0 bg-fg/50 transition-[width] duration-300" style={{ width: `${((active + 1) / cards.length) * 100}%` }} />
              </span>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
