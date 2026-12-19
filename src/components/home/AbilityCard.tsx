'use client';

import { useEffect, useRef, useState } from 'react';
import { abilities } from '@/lib/data';
import { prefersReducedMotion } from '@/lib/hooks';

type P = { x: number; y: number; vx: number; vy: number; life: number; size: number; color: string };
const COLORS = ['#c9a96e', '#8B5E3C', '#f0ede8', '#4ade80', '#e8d5d0'];

/**
 * "What I can do" overlay. A burst of particles flies out from the button that
 * opened it, then the card scales up in the middle of the screen.
 */
export default function AbilityCard({ origin, onClose }: { origin: { x: number; y: number }; onClose: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  const close = () => {
    setShown(false);
    window.setTimeout(onClose, 250);
  };

  useEffect(() => {
    const id = requestAnimationFrame(() => setShown(true));
    document.documentElement.style.overflow = 'hidden';
    const prev = document.activeElement as HTMLElement | null;
    card.current?.querySelector<HTMLElement>('button')?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') {
        // only one button inside: keep focus on it
        e.preventDefault();
        card.current?.querySelector<HTMLElement>('button')?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(id);
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      prev?.focus?.({ preventScroll: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // particle burst
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const c = canvas.current;
    if (!c) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = window.innerWidth * dpr;
    c.height = window.innerHeight * dpr;
    const g = c.getContext('2d');
    if (!g) return;
    g.scale(dpr, dpr);
    const ps: P[] = Array.from({ length: 90 }, () => {
      const a = Math.random() * Math.PI * 2;
      const s = 3 + Math.random() * 9;
      return {
        x: origin.x,
        y: origin.y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s - 2,
        life: 1,
        size: 2 + Math.random() * 4,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      };
    });
    let raf = 0;
    const tick = () => {
      g.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let alive = 0;
      for (const p of ps) {
        if (p.life <= 0) continue;
        alive++;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy = p.vy * 0.96 + 0.18; // gravity
        p.life -= 0.016;
        g.globalAlpha = Math.max(0, p.life);
        g.fillStyle = p.color;
        g.beginPath();
        g.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        g.fill();
      }
      if (alive) raf = requestAnimationFrame(tick);
      else g.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [origin]);

  return (
    <div className="fixed inset-0 z-[90]">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-[6px] transition-opacity duration-300"
        style={{ opacity: shown ? 1 : 0 }}
        onClick={close}
        aria-hidden
      />
      <canvas ref={canvas} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4">
        <div
          ref={card}
          role="dialog"
          aria-modal="true"
          aria-labelledby="abilities-title"
          className="pointer-events-auto w-full max-w-[460px] rounded-[20px] border border-white/10 bg-[#1c1c1c] p-7 text-white shadow-2xl"
          style={{
            transform: shown ? 'scale(1) translateY(0)' : 'scale(0.8) translateY(20px)',
            opacity: shown ? 1 : 0,
            transition: 'transform 450ms cubic-bezier(0.34, 1.56, 0.64, 1), opacity 250ms ease',
            transitionDelay: shown ? '120ms' : '0ms',
          }}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="tag text-brass">Ability card</p>
              <h2 id="abilities-title" className="mt-2 text-[1.7rem] font-extrabold leading-tight tracking-tight">
                What I can do
              </h2>
            </div>
            <button type="button" onClick={close} className="rounded-full px-2 py-1 text-[13px] text-white/60 hover:text-white">
              × Close
            </button>
          </div>
          <p className="mt-2 text-[14px] text-white/55">Dots show how much real use, with the proof next to it.</p>
          <ul className="mt-6 divide-y divide-white/[0.08]">
            {abilities.map((a, k) => (
              <li
                key={a.name}
                className="flex items-center justify-between gap-4 py-3"
                style={{
                  opacity: shown ? 1 : 0,
                  transform: shown ? 'none' : 'translateY(8px)',
                  transition: `opacity 300ms ease ${250 + k * 60}ms, transform 300ms ease ${250 + k * 60}ms`,
                }}
              >
                <div className="min-w-0">
                  <p className="font-semibold">{a.name}</p>
                  <p className="text-[13px] text-white/50">{a.note}</p>
                </div>
                <span className="flex shrink-0 gap-1" role="img" aria-label={`${a.level} out of 5`}>
                  {Array.from({ length: 5 }).map((_, d) => (
                    <span key={d} className={`h-2.5 w-2.5 rounded-full ${d < a.level ? 'bg-brass' : 'bg-white/15'}`} />
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
