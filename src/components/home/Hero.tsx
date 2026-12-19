'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { portrait, profile, roles } from '@/lib/data';
import { prefersReducedMotion } from '@/lib/hooks';
import { useTransition } from '@/lib/transition';
import AbilityCard from './AbilityCard';

const FLIP_MS = 2600;

/**
 * Light hero. A notepad on the right flips through roles: the old line slides
 * down and out, the new one slides down into place, and the photo crossfades
 * to a different crop at the same moment.
 */
export default function Hero() {
  const { openHire } = useTransition();
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [abilities, setAbilities] = useState<{ x: number; y: number } | null>(null);
  const root = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const pad = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setI((cur) => {
        setPrev(cur);
        return (cur + 1) % roles.length;
      });
    }, FLIP_MS);
    return () => clearInterval(id);
  }, []);

  // Hero parallax: words drift up faster than the notepad as you scroll away.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx: { revert: () => void } | undefined;
    let dead = false;
    (async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      if (dead || !root.current) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
        gsap.to(copy.current, { yPercent: -18, opacity: 0.2, ease: 'none', scrollTrigger: st });
        gsap.to(pad.current, { yPercent: -6, ease: 'none', scrollTrigger: st });
      }, root);
    })();
    return () => {
      dead = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section id="hero" ref={root} className="relative flex min-h-[100svh] items-center overflow-hidden bg-cream pb-16 pt-28 text-coal">
      <div className="page grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div ref={copy}>
          <p className="enter is-in tag flex items-center gap-2 text-coal/60">
            <span className="live-dot h-2 w-2 rounded-full bg-[#16a34a]" aria-hidden />
            Software Developer at gulfHR · {profile.city}
          </p>
          <h1 className="display mt-6 text-[clamp(2.9rem,8.4vw,7.2rem)]">
            <span className="mask is-in">
              <span>I build software</span>
            </span>
            <span className="mask is-in slow">
              <span>
                that <em className="font-extrabold not-italic text-[#8B5E3C]">sees</em> and ships.
              </span>
            </span>
          </h1>
          <p className="enter is-in mt-7 max-w-[34rem] text-[1.08rem] leading-relaxed text-coal/70" style={{ animationDelay: '250ms' }}>
            Full-stack products on FastAPI, React and SQL Server, computer-vision systems, and flood-risk machine
            learning that passed peer review twice. I build things end to end, by myself if I have to.
          </p>
          <div className="enter is-in mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: '350ms' }}>
            <button type="button" onClick={openHire} className="btn-fill">
              Hire me
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-coal" aria-hidden>
                →
              </span>
            </button>
            <button
              type="button"
              className="btn-ghost"
              onClick={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                setAbilities({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
              }}
              aria-haspopup="dialog"
            >
              What I can do
            </button>
          </div>
        </div>

        {/* notepad: ruled paper, spiral on top, role line flips, photo crossfades */}
        <div ref={pad} className="enter is-in mx-auto w-full max-w-[440px]" style={{ animationDelay: '200ms' }}>
          <div className="relative rotate-[1.5deg] rounded-[6px] bg-[#fbfaf6] px-7 pb-7 pt-10 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.35),0_2px_6px_rgba(0,0,0,0.08)]">
            {/* spiral rings */}
            <div className="absolute inset-x-6 -top-3 flex justify-between" aria-hidden>
              {Array.from({ length: 11 }).map((_, k) => (
                <span key={k} className="h-6 w-[7px] rounded-full border-2 border-[#9b958a] bg-cream" />
              ))}
            </div>
            {/* red margin line */}
            <span className="absolute bottom-0 left-12 top-0 w-px bg-[#e8a0a0]" aria-hidden />

            <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-[#e7e2d8]">
              {roles.map((r, k) => (
                <Image
                  key={r.text}
                  src={portrait}
                  alt={k === 0 ? `Photo of ${profile.name}` : ''}
                  fill
                  priority={k === 0}
                  sizes="(min-width: 1024px) 400px, 90vw"
                  className="object-cover transition-[opacity,transform] duration-700 ease-out"
                  style={{
                    objectPosition: r.photo.pos,
                    transform: `scale(${r.photo.zoom})`,
                    opacity: k === i ? 1 : 0,
                  }}
                />
              ))}
            </div>

            <div
              className="mt-6 pl-8 font-mono text-[13px] text-coal/60"
              style={{ backgroundImage: 'linear-gradient(transparent 31px, #d9e2ef 31px)', backgroundSize: '100% 32px' }}
            >
              <p className="leading-8">Muneeb is a…</p>
              <p className="relative h-12 overflow-hidden text-[clamp(1.35rem,3.6vw,1.85rem)] font-sans font-bold leading-[3rem] text-coal" aria-live="polite">
                {prev !== null && prev !== i && (
                  <span key={`out-${prev}-${i}`} className="absolute inset-0" style={{ animation: 'slideDown 450ms cubic-bezier(.7,0,.3,1) forwards' }} aria-hidden>
                    {roles[prev].text}
                  </span>
                )}
                <span key={`in-${i}`} className="absolute inset-0" style={prev !== null ? { animation: 'slideUp 450ms cubic-bezier(.7,0,.3,1) both' } : undefined}>
                  {roles[i].text}
                </span>
              </p>
              <p className="leading-8">
                {i + 1}/{roles.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      <a href="#doors" className="tag absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-coal/60 transition-colors hover:text-coal sm:flex">
        Scroll to the work <span aria-hidden>↓</span>
      </a>

      {abilities && <AbilityCard origin={abilities} onClose={() => setAbilities(null)} />}
    </section>
  );
}
