'use client';

import { useEffect, useRef } from 'react';
import { doors, galleries, type DoorKey } from '@/lib/data';
import DoorArt from './DoorArt';

export type Scene = { kind: 'enter' | 'exit' | 'swap'; from?: DoorKey; to?: DoorKey };

const info = (k: DoorKey) => {
  const i = doors.findIndex((d) => d.key === k);
  return { ...doors[i], n: i + 1, count: galleries[k].projects.length };
};

/** Clip-path that leaves only this element's box visible. */
const insetOf = (el: HTMLElement) => {
  const r = el.getBoundingClientRect();
  return `inset(${r.top}px ${window.innerWidth - r.right}px ${window.innerHeight - r.bottom}px ${r.left}px)`;
};
const FULL = 'inset(0px 0px 0px 0px)';

/**
 * The hallway between rooms, played when you change pages to or from a door.
 *
 *  exit  – the page goes dark, the darkness shrinks back into the door you are
 *          leaving, and that door swings shut behind you.
 *  enter – the hallway appears, the next door swings open and its dark room
 *          grows to fill the screen.
 *  swap  – exit, slide along the hallway to the next door, then enter.
 *
 * `onCovered` fires once the screen is fully black, ready for the new page.
 */
export default function DoorScene({ scene, onCovered }: { scene: Scene; onCovered: () => void }) {
  const cover = useRef<HTMLDivElement>(null);
  const aWrap = useRef<HTMLDivElement>(null);
  const aRoom = useRef<HTMLDivElement>(null);
  const aLeaf = useRef<HTMLDivElement>(null);
  const bWrap = useRef<HTMLDivElement>(null);
  const bRoom = useRef<HTMLDivElement>(null);
  const bLeaf = useRef<HTMLDivElement>(null);
  const done = useRef(onCovered);
  useEffect(() => {
    done.current = onCovered;
  });

  useEffect(() => {
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      done.current();
    };
    // never leave anyone stuck on a black screen
    const safety = window.setTimeout(finish, 4500);
    let tl: { kill: () => void } | undefined;
    let dead = false;

    (async () => {
      let gsap: typeof import('gsap').gsap;
      try {
        gsap = (await import('gsap')).gsap;
      } catch {
        finish();
        return;
      }
      if (dead) return;
      const { from, to } = scene;
      const c = cover.current!;
      const order = (k?: DoorKey) => (k ? doors.findIndex((d) => d.key === k) : 0);
      const dir = to && from && order(to) < order(from) ? -1 : 1; // which way to walk along the hallway
      const slide = Math.min(window.innerWidth * 0.55, 620);

      const t = gsap.timeline({ onComplete: finish });
      tl = t;
      gsap.set(c, { opacity: 0, clipPath: FULL });
      if (from) gsap.set(aLeaf.current, { rotationY: -105 });
      if (to) {
        gsap.set(bLeaf.current, { rotationY: 0 });
        gsap.set(bWrap.current, from ? { x: dir * slide, opacity: 0 } : { scale: 0.94, opacity: 0 });
      }

      // 1. the page goes dark: we are inside a room
      t.to(c, { opacity: 1, duration: 0.25, ease: 'power1.out' });

      if (from) {
        // 2. the darkness shrinks back into the door we are leaving…
        t.to(c, { clipPath: () => insetOf(aRoom.current!), duration: 0.45, ease: 'power3.inOut' })
          .to(c, { opacity: 0, duration: 0.12 })
          // 3. …and the door swings shut behind us
          .to(aLeaf.current, { rotationY: 0, duration: 0.42, ease: 'power2.inOut' }, '-=0.04');
      }

      if (from && to) {
        // 4. walk along the hallway to the next door
        t.to(aWrap.current, { x: -dir * slide, opacity: 0, duration: 0.5, ease: 'power2.inOut' }, '+=0.08').to(
          bWrap.current,
          { x: 0, opacity: 1, duration: 0.5, ease: 'power2.inOut' },
          '<',
        );
      } else if (to) {
        // 4. no door to leave: the hallway fades up with the next door in it
        t.set(bWrap.current, { opacity: 1 })
          .to(c, { opacity: 0, duration: 0.3, ease: 'power1.inOut' })
          .fromTo(bWrap.current, { scale: 0.94 }, { scale: 1, duration: 0.45, ease: 'power2.out' }, '<');
      }

      if (to) {
        // 5. the next door swings open, and its dark room grows to fill the screen
        t.to(bLeaf.current, { rotationY: -105, duration: 0.5, ease: 'power2.in' }, '+=0.06')
          .set(c, { clipPath: () => insetOf(bRoom.current!), opacity: 1 }, '-=0.15')
          .to(c, { clipPath: FULL, duration: 0.32, ease: 'power3.in' });
      } else {
        // 5. leaving for a page without a door: fade to black
        t.set(c, { clipPath: FULL }, '+=0.12').to(c, { opacity: 1, duration: 0.3, ease: 'power1.in' });
      }
    })();

    return () => {
      dead = true;
      clearTimeout(safety);
      tl?.kill();
    };
    // the scene is fixed for the life of this component
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const a = scene.from ? info(scene.from) : null;
  const b = scene.to ? info(scene.to) : null;
  const doorBox = 'w-[min(29vh,280px,62vw)]';

  return (
    <div className="fixed inset-0 z-[75] overflow-hidden" aria-hidden>
      {/* the hallway: a wall, a soft light, and a floor */}
      <div className="absolute inset-0 bg-[#0d0c0b]" />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 45% 50% at 50% 40%, rgba(201,169,110,0.10), transparent 70%)' }} />
      <div className="absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-b from-[#17140f] to-[#0d0c0b]" />
      <div className="absolute inset-x-0 bottom-[22%] h-px bg-white/[0.07]" />

      {[
        { d: a, wrap: aWrap, room: aRoom, leaf: aLeaf, label: 'Leaving' },
        { d: b, wrap: bWrap, room: bRoom, leaf: bLeaf, label: 'Entering' },
      ].map(({ d, wrap, room, leaf, label }) =>
        d ? (
          <div key={label} className="absolute inset-x-0 bottom-[22%] flex justify-center">
            <div ref={wrap} className={`${doorBox} relative`}>
              <DoorArt color={d.color} plate={d.plate} roomRef={room} leafRef={leaf} />
              {/* shadow on the floor */}
              <span className="absolute -bottom-3 left-[-8%] right-[-8%] h-6 rounded-[50%] bg-black/60 blur-md" />
              <p className="tag absolute left-1/2 top-full mt-7 -translate-x-1/2 whitespace-nowrap text-center text-white/55">
                {label} · Door {String(d.n).padStart(2, '0')} · {d.count} projects
              </p>
            </div>
          </div>
        ) : null,
      )}

      {/* the darkness of the room we are in */}
      <div ref={cover} className="absolute inset-0 bg-black opacity-0" />
    </div>
  );
}
