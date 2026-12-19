'use client';

import { useEffect, useRef, useState } from 'react';
import { doors, galleries, type DoorKey } from '@/lib/data';
import DoorArt from './DoorArt';

export type Rect = { left: number; top: number; width: number; height: number };
export type Scene = {
  kind: 'enter' | 'exit' | 'swap';
  from?: DoorKey;
  to?: DoorKey;
  /** Clicked on the home page: start from that door's exact place instead of the hallway. */
  origin?: Rect;
  /** The clicked door was already open a crack (hovered). */
  ajar?: boolean;
};
export type Phase = 'cover' | 'reveal';

type Gsap = typeof import('gsap').gsap;

const info = (k: DoorKey) => {
  const i = doors.findIndex((d) => d.key === k);
  return { ...doors[i], n: i + 1, count: galleries[k].projects.length };
};

/** Mix a #rrggbb colour towards another: t = 0 keeps it, 1 gives the other. */
function mix(hex: string, to: string, t: number) {
  const a = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const b = [1, 3, 5].map((i) => parseInt(to.slice(i, i + 2), 16));
  return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')})`;
}

/** A room with its light on: the door's colour, brighter in the middle. Used inside the door and on the screens. */
const litRoom = (color: string) =>
  `radial-gradient(ellipse 75% 65% at 50% 45%, ${mix(color, '#ffffff', 0.3)} 0%, ${color} 50%, ${mix(color, '#000000', 0.55)} 100%)`;

/**
 * Where to move and how much to grow a door so that we "walk into" it: its
 * doorway ends up centred and covering the whole screen.
 */
function walkIn(wrap: HTMLElement, room: HTMLElement, gsap: Gsap) {
  const w = wrap.getBoundingClientRect();
  const r = room.getBoundingClientRect();
  const ox = r.left + r.width / 2 - w.left;
  const oy = r.top + r.height / 2 - w.top;
  const x0 = Number(gsap.getProperty(wrap, 'x')) || 0;
  const y0 = Number(gsap.getProperty(wrap, 'y')) || 0;
  return {
    origin: `${ox}px ${oy}px`,
    x: x0 + window.innerWidth / 2 - (w.left + ox),
    y: y0 + window.innerHeight / 2 - (w.top + oy),
    scale: Math.max(window.innerWidth / r.width, window.innerHeight / r.height) * 1.15,
  };
}

/**
 * The page transition for the doors.
 *
 *  enter – a door opens fully and we walk into it until its doorway fills the
 *          screen; then two screens slide apart to show the room (the new page).
 *  exit  – the screens slide shut over the page, we back out through the door
 *          into the hallway, and the door swings closed behind us.
 *  swap  – exit, slide along the hallway to the next door, then enter.
 *
 * `cover` runs until the screen is fully covered (then `onCovered`, and the
 * new page loads underneath); `reveal` uncovers it (then `onRevealed`).
 */
export default function DoorScene({
  scene,
  phase,
  onCovered,
  onRevealed,
}: {
  scene: Scene;
  phase: Phase;
  onCovered: () => void;
  onRevealed: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const dim = useRef<HTMLDivElement>(null);
  const hall = useRef<HTMLDivElement>(null);
  const aWrap = useRef<HTMLDivElement>(null);
  const aRoom = useRef<HTMLDivElement>(null);
  const aLeaf = useRef<HTMLDivElement>(null);
  const bWrap = useRef<HTMLDivElement>(null);
  const bRoom = useRef<HTMLDivElement>(null);
  const bLeaf = useRef<HTMLDivElement>(null);
  const aLight = useRef<HTMLSpanElement>(null);
  const bLight = useRef<HTMLSpanElement>(null);
  const left = useRef<HTMLDivElement>(null);
  const right = useRef<HTMLDivElement>(null);
  const [screen, setScreen] = useState<DoorKey | null>(scene.from ?? scene.to ?? null);
  const gsapRef = useRef<Gsap | null>(null);
  const screensUp = useRef(false);
  const callbacks = useRef({ onCovered, onRevealed });
  useEffect(() => {
    callbacks.current = { onCovered, onRevealed };
  });

  // cover
  useEffect(() => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      callbacks.current.onCovered();
    };
    const safety = window.setTimeout(finish, 6000); // never leave anyone stuck
    let tl: { kill: () => void } | undefined;
    let dead = false;

    (async () => {
      let gsap: Gsap;
      try {
        gsap = (await import('gsap')).gsap;
      } catch {
        finish();
        return;
      }
      if (dead) return;
      gsapRef.current = gsap;
      const { from, to, origin, ajar } = scene;
      const L = left.current!;
      const R = right.current!;
      const screens = (k: DoorKey) => {
        L.style.backgroundImage = R.style.backgroundImage = litRoom(info(k).color);
        setScreen(k);
      };
      const order = (k?: DoorKey) => (k ? doors.findIndex((d) => d.key === k) : 0);
      const dir = to && from && order(to) < order(from) ? -1 : 1; // which way to walk along the hallway
      const slide = Math.min(window.innerWidth * 0.55, 620);

      const t = gsap.timeline({ onComplete: finish });
      tl = t;

      if (from) {
        // 1. the screens slide shut over the page we are leaving
        screens(from);
        gsap.set(L, { xPercent: -100, opacity: 1 });
        gsap.set(R, { xPercent: 100, opacity: 1 });
        t.to([L, R], { xPercent: 0, duration: 0.45, ease: 'power3.inOut' });
        // behind them: the hallway, and us standing in the doorway
        t.add(() => {
          gsap.set(hall.current, { opacity: 1 });
          const z = walkIn(aWrap.current!, aRoom.current!, gsap);
          gsap.set(aWrap.current, { opacity: 1, transformOrigin: z.origin, x: z.x, y: z.y, scale: z.scale });
          gsap.set(aLeaf.current, { rotationY: -112 });
          gsap.set(aLight.current, { opacity: 1 });
        });
        // 2. back out through the door…
        t.to([L, R], { opacity: 0, duration: 0.25 })
          .to(aWrap.current, { x: 0, y: 0, scale: 1, duration: 0.75, ease: 'power2.inOut' }, '<')
          // 3. …the room's light goes out, and the door swings shut behind us
          .to(aLight.current, { opacity: 0, duration: 0.4 }, '-=0.15')
          .to(aLeaf.current, { rotationY: 0, duration: 0.45, ease: 'power2.inOut' }, '<');
      }

      if (to) {
        if (from) {
          // 4. walk along the hallway to the next door
          gsap.set(bWrap.current, { x: dir * slide, opacity: 0 });
          t.to(aWrap.current, { x: -dir * slide, opacity: 0, duration: 0.5, ease: 'power2.inOut' }, '+=0.05').to(
            bWrap.current,
            { x: 0, opacity: 1, duration: 0.5, ease: 'power2.inOut' },
            '<',
          );
        } else if (origin) {
          // clicked on the home page: this copy sits exactly over the real door
          gsap.set(bWrap.current, { opacity: 1 });
          if (ajar) gsap.set(bLeaf.current, { rotationY: -24 });
        } else {
          // from a page without a door: the hallway fades up with the door in it
          gsap.set(bWrap.current, { opacity: 0, scale: 0.94 });
          t.to([hall.current, bWrap.current], { opacity: 1, duration: 0.35, ease: 'power1.inOut' }).to(bWrap.current, { scale: 1, duration: 0.45, ease: 'power2.out' }, '<');
        }

        // 5. the door opens all the way, and the light inside comes on…
        t.to(bLeaf.current, { rotationY: -112, duration: 0.55, ease: 'power2.inOut' }, origin ? 0 : '+=0.05').to(
          bLight.current,
          { opacity: 1, duration: 0.45, ease: 'power1.out' },
          '-=0.35',
        );
        // 6. …and we walk in until the doorway is all we see
        t.add(() => {
          const z = walkIn(bWrap.current!, bRoom.current!, gsap);
          gsap.set(bWrap.current, { transformOrigin: z.origin });
          gsap.to(bWrap.current, { x: z.x, y: z.y, scale: z.scale, duration: 0.85, ease: 'power2.in' });
        }, '-=0.25');
        if (origin) t.to(dim.current, { opacity: 0.65, duration: 0.85, ease: 'power1.in' }, '<');
        // 7. the lit room becomes two screens with its name on them, ready to slide open
        t.add(() => {
          screens(to);
          gsap.set([L, R], { xPercent: 0 });
        }, '+=0.7');
        t.to([L, R], { opacity: 1, duration: 0.15 });
        t.add(() => {
          gsap.set([hall.current, aWrap.current, bWrap.current, dim.current].filter(Boolean), { opacity: 0 });
          screensUp.current = true;
        });
      }
      // leaving for a page without a door: we stop in the hallway with the door shut, and the page fades in
    })();

    return () => {
      dead = true;
      clearTimeout(safety);
      tl?.kill();
    };
    // the scene is fixed for the life of this component
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // reveal
  useEffect(() => {
    if (phase !== 'reveal') return;
    const gsap = gsapRef.current;
    const finish = () => callbacks.current.onRevealed();
    if (!gsap) {
      finish();
      return;
    }
    const t = screensUp.current
      ? // the screens slide apart: the new page is the room we walked into
        gsap.timeline({ onComplete: finish }).to(left.current, { xPercent: -100, duration: 0.85, ease: 'power3.inOut' }).to(right.current, { xPercent: 100, duration: 0.85, ease: 'power3.inOut' }, '<')
      : gsap.timeline({ onComplete: finish }).to(root.current, { opacity: 0, duration: 0.45, ease: 'power1.inOut' });
    return () => {
      t.kill();
    };
  }, [phase]);

  const a = scene.from ? info(scene.from) : null;
  const b = scene.to ? info(scene.to) : null;
  const doorBox = 'w-[min(29vh,280px,62vw)]';
  const label = (d: NonNullable<typeof a>, word: string) => (
    <p className="tag absolute left-1/2 top-full mt-7 -translate-x-1/2 whitespace-nowrap text-center text-subtle">
      {word} · Door {String(d.n).padStart(2, '0')} · {d.count} projects
    </p>
  );

  return (
    <div ref={root} className="keep-motion fixed inset-0 z-[75] overflow-hidden" aria-hidden>
      {/* clicked on the home page: the page darkens as we go in */}
      <div ref={dim} className="absolute inset-0 bg-black opacity-0" />

      {/* the hallway: a wall, a soft light, and a floor (colours follow the theme) */}
      <div ref={hall} className="absolute inset-0 opacity-0">
        <div className="absolute inset-0 bg-[rgb(var(--hall-wall))]" />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 45% 50% at 50% 40%, rgba(201,169,110,0.14), transparent 70%)' }} />
        <div className="absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-b from-[rgb(var(--hall-floor))] to-[rgb(var(--hall-wall))]" />
        <div className="absolute inset-x-0 bottom-[22%] h-px bg-fg/10" />
      </div>

      {a && (
        <div className="absolute inset-x-0 bottom-[22%] flex justify-center">
          <div ref={aWrap} className={`${doorBox} relative opacity-0`}>
            <DoorArt color={a.color} plate={a.plate} roomRef={aRoom} leafRef={aLeaf} inside={<span ref={aLight} className="absolute inset-0 opacity-0" style={{ background: litRoom(a.color) }} />} />
            <span className="absolute -bottom-3 left-[-8%] right-[-8%] h-6 rounded-[50%] bg-black/40 blur-md" />
            {label(a, 'Leaving')}
          </div>
        </div>
      )}

      {b &&
        (scene.origin ? (
          <div
            ref={bWrap}
            className="absolute opacity-0"
            style={{ left: scene.origin.left, top: scene.origin.top, width: scene.origin.width }}
          >
            <DoorArt color={b.color} plate={b.plate} roomRef={bRoom} leafRef={bLeaf} inside={<span ref={bLight} className="absolute inset-0 opacity-0" style={{ background: litRoom(b.color) }} />} />
          </div>
        ) : (
          <div className="absolute inset-x-0 bottom-[22%] flex justify-center">
            <div ref={bWrap} className={`${doorBox} relative opacity-0`}>
              <DoorArt color={b.color} plate={b.plate} roomRef={bRoom} leafRef={bLeaf} inside={<span ref={bLight} className="absolute inset-0 opacity-0" style={{ background: litRoom(b.color) }} />} />
              <span className="absolute -bottom-3 left-[-8%] right-[-8%] h-6 rounded-[50%] bg-black/40 blur-md" />
              {label(b, 'Entering')}
            </div>
          </div>
        ))}

      {/* the two screens: they close over a page, and slide apart to reveal one. The room's name runs across both. */}
      {(['left', 'right'] as const).map((side) => (
        <div
          key={side}
          ref={side === 'left' ? left : right}
          className={`absolute inset-y-0 ${side === 'left' ? 'left-0' : 'right-0'} w-1/2 overflow-hidden opacity-0`}
          style={{ backgroundSize: '200% 100%', backgroundPosition: side === 'left' ? '0% 0%' : '100% 0%' }}
        >
          {screen && (
            <div className={`absolute inset-y-0 flex w-[100vw] flex-col items-center justify-center px-6 text-center text-white ${side === 'left' ? 'left-0' : 'right-0'}`}>
              <p className="tag text-white/70">
                Door {String(info(screen).n).padStart(2, '0')} · {info(screen).count} projects
              </p>
              <p className="display mt-4 text-[clamp(2.6rem,8vw,6.5rem)]">{info(screen).title}</p>
            </div>
          )}
          <span className={`absolute inset-y-0 w-px bg-brass/50 ${side === 'left' ? 'right-0' : 'left-0'}`} />
        </div>
      ))}
    </div>
  );
}
