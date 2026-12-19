'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { prefersReducedMotion } from '@/lib/hooks';

/**
 * The hero starts on light paper and turns dark as it scrolls away, so it
 * melts into the dark room behind the doors.
 */
export default function HomeShell({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | undefined;
    let dead = false;
    (async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      if (dead || !root.current) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        gsap.fromTo(
          '#hero',
          { backgroundColor: '#f0ede8' },
          {
            backgroundColor: '#111111',
            ease: 'none',
            scrollTrigger: {
              trigger: '#hero',
              start: 'top -15%',
              end: 'bottom 20%',
              scrub: prefersReducedMotion() ? false : true,
            },
          },
        );
      }, root);
      // images and fonts change the page height: measure again once they are in
      window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
    })();
    return () => {
      dead = true;
      ctx?.revert();
    };
  }, []);

  return (
    <div ref={root}>
      {children}
    </div>
  );
}
