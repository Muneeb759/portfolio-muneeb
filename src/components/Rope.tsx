'use client';

import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/lib/hooks';

// Pendulum tuning: about 1.6 s per swing, settles in about 3 s.
const STIFFNESS = 15; // pull back to hanging straight (rad/s² per rad)
const DAMPING = 2.3; // how quickly a swing dies away
const MAX_ANGLE = 0.45; // ~26°
const PUSH = 0.012; // swing added per pixel the cursor moves across the rope
const REACH = 36; // how close (px) the cursor must pass to brush the rope

/**
 * A rope with a wooden bead hanging on the right edge. It hangs still, swings
 * when the cursor brushes past it, and slows to a stop on its own, like a real
 * pendulum. Nothing runs while it is at rest.
 */
export default function Rope() {
  const swing = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = swing.current;
    const holder = el?.parentElement;
    if (!el || !holder || prefersReducedMotion()) return;

    let angle = 0; // positive = bead swings left (CSS rotates clockwise)
    let velocity = 0;
    let raf = 0;
    let last = 0;

    const step = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000 || 0.016);
      last = now;
      velocity += (-STIFFNESS * Math.sin(angle) - DAMPING * velocity) * dt;
      angle = Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, angle + velocity * dt));
      if (Math.abs(angle) < 0.0015 && Math.abs(velocity) < 0.004) {
        angle = 0;
        velocity = 0;
        el.style.transform = 'rotate(0rad)';
        raf = 0; // at rest: stop the loop
        return;
      }
      el.style.transform = `rotate(${angle}rad)`;
      raf = requestAnimationFrame(step);
    };

    const onMove = (e: MouseEvent) => {
      // the holder is not rotated, so its box gives the pivot and the rope's length
      const r = holder.getBoundingClientRect();
      const pivotX = r.left + r.width / 2;
      const length = el.offsetHeight;
      const depth = e.clientY - r.top;
      if (depth < 0 || depth > length + 10) return;
      // where the rope is at the cursor's height, given its current angle
      const ropeX = pivotX - Math.tan(angle) * depth;
      if (Math.abs(e.clientX - ropeX) > REACH) return;
      // push the way the cursor moves, harder lower down (like flicking a real rope)
      const lever = 0.4 + 0.6 * (depth / length);
      velocity += Math.max(-0.6, Math.min(0.6, -e.movementX * PUSH * lever));
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed right-10 top-16 z-[45] hidden md:block" aria-hidden>
      <div ref={swing} style={{ transformOrigin: 'top center', willChange: 'transform' }}>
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
  );
}
