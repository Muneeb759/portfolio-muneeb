'use client';

import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/lib/hooks';

/**
 * A rope with a wooden bead, fixed to the right edge. It swings on a CSS
 * pendulum; moving the mouse gives it a quick jolt (outer wrapper), so the
 * swing itself (inner wrapper) never restarts.
 */
export default function Rope() {
  const jolt = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let last = 0;
    let timer = 0;
    const onMove = (e: MouseEvent) => {
      const el = jolt.current;
      const now = performance.now();
      if (!el || now - last < 700) return; // a jolt, not a constant shake
      last = now;
      const dir = e.movementX < 0 ? -1 : 1;
      el.style.transition = 'transform 0ms';
      el.style.transform = `rotate(${25 * dir}deg)`;
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        el.style.transition = 'transform 450ms cubic-bezier(.3,1.6,.5,1)';
        el.style.transform = 'rotate(0deg)';
      }, 150);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed right-10 top-16 z-[45] hidden md:block" aria-hidden>
      <div ref={jolt} style={{ transformOrigin: 'top center', willChange: 'transform' }}>
        <div style={{ transformOrigin: 'top center', animation: 'pendulum 2.2s ease-in-out infinite', willChange: 'transform' }}>
          <div className="mx-auto h-[22vh] w-[2px]" style={{ background: 'rgba(180,160,130,0.6)' }} />
          <div className="relative mx-auto -mt-[2px] h-[26px] w-[18px]">
            {/* the bead: an oval with a soft highlight for a rounded look */}
            <div
              className="absolute inset-0 rounded-[50%]"
              style={{
                background: 'radial-gradient(ellipse at 35% 30%, #b98557 0%, #8B5E3C 45%, #5a3a22 100%)',
                boxShadow: '0 4px 10px rgba(0,0,0,0.25)',
              }}
            />
            {/* darker cap where the rope goes in */}
            <div className="absolute left-1/2 top-[1px] h-[5px] w-[8px] -translate-x-1/2 rounded-[50%]" style={{ background: '#4a2f1b' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
