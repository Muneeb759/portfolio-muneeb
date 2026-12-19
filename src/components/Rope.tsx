'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { prefersReducedMotion } from '@/lib/hooks';
import { toggleTheme, useTheme } from '@/lib/theme';

// Swing tuning: about 1.6 s per swing, settles in about 3 s.
const STIFFNESS = 15; // pull back to hanging straight (rad/s² per rad)
const DAMPING = 2.3; // how quickly a swing dies away
const MAX_ANGLE = 0.45; // ~26°
const PUSH = 0.012; // swing added per pixel the cursor moves across the cord
const REACH = 36; // how close (px) the cursor must pass to brush the cord
// Pull tuning
const PULL = 30; // px the cord travels on a click
const TRIGGER = 26; // px you must drag it down to switch
const MAX_PULL = 70;

/**
 * The light switch: a pull cord with a wooden bead on the right edge.
 * Click, tap or drag the bead down to switch between light and dark mode;
 * it springs back up and swings a little. Brushing past it with the cursor
 * makes it swing, and it settles on its own.
 */
export default function Rope() {
  const theme = useTheme();
  const swing = useRef<HTMLDivElement>(null);
  const pull = useRef<HTMLDivElement>(null);
  const kick = useRef<(v: number) => void>(() => {});
  const dragging = useRef<{ y: number; dist: number } | null>(null);
  const skipClick = useRef(false);
  const [hint, setHint] = useState(false);

  // the swinging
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
    const start = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    };
    kick.current = (v: number) => {
      velocity += v;
      start();
    };

    const onMove = (e: MouseEvent) => {
      if (dragging.current) return;
      // the holder is not rotated, so its box gives the pivot and the cord's length
      const r = holder.getBoundingClientRect();
      const pivotX = r.left + r.width / 2;
      const length = el.offsetHeight;
      const depth = e.clientY - r.top;
      if (depth < 0 || depth > length + 10) return;
      const cordX = pivotX - Math.tan(angle) * depth;
      if (Math.abs(e.clientX - cordX) > REACH) return;
      // push the way the cursor moves, harder lower down (like flicking a real cord)
      const lever = 0.4 + 0.6 * (depth / length);
      velocity += Math.max(-0.6, Math.min(0.6, -e.movementX * PUSH * lever));
      start();
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const setPull = (px: number, transition: string) => {
    const el = pull.current;
    if (!el) return;
    el.style.transition = transition;
    el.style.transform = `translateY(${px}px)`;
  };
  const release = () => {
    setPull(0, 'transform 600ms cubic-bezier(.3,1.9,.45,1)');
    kick.current((Math.random() < 0.5 ? -1 : 1) * 0.5);
  };

  // a click, tap or key press: one full pull
  const onClick = () => {
    if (skipClick.current) {
      skipClick.current = false;
      return;
    }
    if (prefersReducedMotion()) {
      toggleTheme();
      return;
    }
    setPull(PULL, 'transform 130ms ease-out');
    window.setTimeout(() => {
      toggleTheme();
      release();
    }, 130);
  };

  // dragging the bead down, like pulling a real cord
  const onPointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    dragging.current = { y: e.clientY, dist: 0 };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    const d = dragging.current;
    if (!d) return;
    d.dist = Math.max(0, Math.min(MAX_PULL, e.clientY - d.y));
    if (d.dist > 3) setPull(d.dist, 'none');
  };
  const onPointerUp = () => {
    const d = dragging.current;
    dragging.current = null;
    if (!d || d.dist <= 3) return; // a plain click: handled by onClick
    skipClick.current = true;
    if (d.dist >= TRIGGER) toggleTheme();
    release();
  };

  const dark = theme === 'dark';
  return (
    <div className="keep-motion pointer-events-none fixed right-3 top-16 z-[45] md:right-10">
      <div ref={swing} style={{ transformOrigin: 'top center', willChange: 'transform' }}>
        <div className="mx-auto h-[13vh] w-[2px] md:h-[22vh]" style={{ background: 'rgba(170,150,120,0.75)' }} />
        <div ref={pull} className="relative" style={{ willChange: 'transform' }}>
          {/* spare cord above the bead, so a pulled cord has no gap */}
          <div className="absolute bottom-full left-1/2 h-[90px] w-[2px] -translate-x-1/2" style={{ background: 'rgba(170,150,120,0.75)' }} />
          <button
            type="button"
            onClick={onClick}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onMouseEnter={() => setHint(true)}
            onMouseLeave={() => setHint(false)}
            onFocus={() => setHint(true)}
            onBlur={() => setHint(false)}
            aria-label={dark ? 'Turn the lights on (light mode)' : 'Turn the lights off (dark mode)'}
            aria-pressed={dark}
            className="pointer-events-auto relative -mx-3 -mt-[2px] block cursor-grab touch-none rounded-full px-3 pb-3 active:cursor-grabbing"
          >
            <span className="relative mx-auto block h-[26px] w-[18px]">
              {/* the bead: an oval with a soft highlight for a rounded look */}
              <span
                className="absolute inset-0 rounded-[50%]"
                style={{
                  background: 'radial-gradient(ellipse at 35% 30%, #b98557 0%, #8B5E3C 45%, #5a3a22 100%)',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.25)',
                }}
              />
              {/* darker cap where the cord goes in */}
              <span className="absolute left-1/2 top-[1px] h-[5px] w-[8px] -translate-x-1/2 rounded-[50%]" style={{ background: '#4a2f1b' }} />
            </span>
            {/* a small hint beside the bead */}
            <span
              className={`pointer-events-none absolute right-full top-1 mr-1 hidden whitespace-nowrap rounded-full bg-[#111] px-3 py-1 text-[12px] text-white shadow-lg transition-opacity duration-200 md:block ${
                hint ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {dark ? 'Pull for light mode' : 'Pull for dark mode'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
