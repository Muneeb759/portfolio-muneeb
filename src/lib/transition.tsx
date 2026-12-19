'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ComponentProps, type MouseEvent } from 'react';
import DoorScene, { type Phase, type Rect, type Scene } from '@/components/DoorScene';
import { doors, type DoorKey } from './data';
import { prefersReducedMotion } from './hooks';

/**
 * Page transitions. A black "veil" lives in the root layout, so it stays on screen
 * while the route changes: pages fade to black, the next page mounts under the
 * black, then the veil fades away.
 *
 *  - go(href): fade to black (300ms) → navigate → fade in (400ms). If the page
 *    you leave or the page you open is behind a door, the door scene plays
 *    instead (see DoorScene): out through the old door, along the hallway, in
 *    through the new one.
 *  - doorGo(href, rect): a door clicked on the home page opens where it stands
 *    and we walk in through it.
 * The door scene covers the screen, the new page loads underneath, then the
 * scene uncovers it.
 */
type Veil = 'clear' | 'fading-in' | 'black' | 'fading-out';

type Ctx = {
  go: (href: string) => void;
  doorGo: (href: string, origin: Rect, ajar?: boolean) => void;
  veil: Veil;
  hireOpen: boolean;
  openHire: () => void;
  closeHire: () => void;
};

const TransitionCtx = createContext<Ctx | null>(null);

export function useTransition() {
  const ctx = useContext(TransitionCtx);
  if (!ctx) throw new Error('useTransition must be used inside <TransitionProvider>');
  return ctx;
}

const norm = (p: string) => (p.length > 1 ? p.replace(/\/$/, '') : p);

/** The door a path belongs to, if it is one of the gallery rooms. */
const doorOf = (path: string): DoorKey | undefined => {
  const first = path.split('#')[0].replace(/^\/+/, '').split('/')[0];
  return doors.find((d) => d.key === first)?.key;
};

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [veil, setVeil] = useState<Veil>('clear');
  const [hireOpen, setHireOpen] = useState(false);
  const timers = useRef<number[]>([]);
  const busy = useRef(false);
  const hash = useRef<string | null>(null);
  const [scene, setScene] = useState<{ scene: Scene; href: string; id: number; phase: Phase } | null>(null);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const go = useCallback(
    (href: string) => {
      if (busy.current) return;
      const [path, id] = href.split('#');
      if (norm(path || '/') === norm(pathname)) {
        const el = id ? document.getElementById(id) : null;
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      hash.current = id ?? null;
      if (prefersReducedMotion()) {
        router.push(href);
        return;
      }
      busy.current = true;
      const from = doorOf(pathname);
      const to = doorOf(path);
      if (from || to) {
        setScene({ scene: { kind: from && to ? 'swap' : from ? 'exit' : 'enter', from, to }, href, id: Date.now(), phase: 'cover' });
        return;
      }
      setVeil('fading-in');
      later(() => {
        setVeil('black');
        router.push(href);
      }, 300);
    },
    [pathname, router],
  );

  // The door scene covers the screen: open the new page underneath it.
  const sceneHref = scene?.href;
  const sceneId = scene?.id;
  const onCovered = useCallback(() => {
    if (!sceneHref) return;
    router.push(sceneHref);
    // If the page never changes (it should), uncover anyway rather than leave the scene up.
    // Only for this scene: a later transition must not be cut short by this timer.
    later(() => setScene((s) => (s && s.id === sceneId && s.phase === 'cover' ? { ...s, phase: 'reveal' } : s)), 4000);
  }, [router, sceneHref, sceneId]);
  const onRevealed = useCallback(() => {
    setScene(null);
    busy.current = false;
  }, []);

  const doorGo = useCallback((href: string, origin: Rect, ajar?: boolean) => {
    if (busy.current) return;
    busy.current = true;
    hash.current = null;
    setScene({ scene: { kind: 'enter', to: doorOf(href), origin, ajar }, href, id: Date.now(), phase: 'cover' });
  }, []);

  // A new page has mounted under the black veil: jump to the #section if the link had one, then fade the veil away.
  useEffect(() => {
    if (hash.current) {
      const id = hash.current;
      hash.current = null;
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'instant' });
      });
    }
    if (scene) {
      // the new page is in: let the door scene uncover it
      const id = window.setTimeout(() => setScene((s) => (s ? { ...s, phase: 'reveal' } : s)), 80);
      return () => clearTimeout(id);
    }
    if (veil === 'clear') return;
    const id = window.setTimeout(() => {
      setVeil('fading-out');
      window.setTimeout(() => {
        setVeil('clear');
        busy.current = false;
      }, 420);
    }, 60);
    return () => clearTimeout(id);
    // only when the route changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Load the animation library quietly after the first page settles, so the first door transition starts at once.
  useEffect(() => {
    const id = window.setTimeout(() => void import('gsap'), 1500);
    return () => clearTimeout(id);
  }, []);

  return (
    <TransitionCtx.Provider
      value={{ go, doorGo, veil, hireOpen, openHire: () => setHireOpen(true), closeHire: () => setHireOpen(false) }}
    >
      {children}
      {scene && <DoorScene key={scene.id} scene={scene.scene} phase={scene.phase} onCovered={onCovered} onRevealed={onRevealed} />}
    </TransitionCtx.Provider>
  );
}

/** The black layer that covers the screen between pages. */
export function Veil() {
  const { veil } = useTransition();
  const opaque = veil === 'fading-in' || veil === 'black';
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[80] bg-black"
      style={{
        opacity: opaque ? 1 : 0,
        transition: veil === 'fading-in' ? 'opacity 300ms ease' : veil === 'fading-out' ? 'opacity 400ms ease' : 'none',
        pointerEvents: veil === 'clear' ? 'none' : 'auto',
      }}
    />
  );
}

/** A real link (keyboard, middle-click and SEO keep working) that plays the fade transition on a normal click. */
export function TLink({ href, onClick, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const { go } = useTransition();
  return (
    <Link
      href={href}
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        go(href);
      }}
      {...rest}
    />
  );
}
