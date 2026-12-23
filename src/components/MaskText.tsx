'use client';

import { createElement, Fragment, type ReactNode } from 'react';
import { useInView } from '@/lib/hooks';

/**
 * Masked text reveal: each line sits in a box that hides its overflow, and the
 * line rises into place when it scrolls into view (or straight away with `now`).
 */
export default function MaskText({
  as = 'h2',
  lines,
  className = '',
  now = false,
  slow = false,
  stagger = 90,
  id,
}: {
  as?: 'h1' | 'h2' | 'h3' | 'p';
  lines: ReactNode[];
  className?: string;
  now?: boolean;
  slow?: boolean;
  stagger?: number;
  id?: string;
}) {
  const [ref, inView] = useInView<HTMLElement>(0.3);
  const on = now || inView;
  return createElement(
    as,
    { ref, className, id },
    lines.map((line, i) => (
      <Fragment key={i}>
        {/* a real space, so the lines do not run together as "softwarethat" in search results */}
        {i > 0 && ' '}
        <span className={`mask ${on ? 'is-in' : ''} ${slow ? 'slow' : ''}`}>
          <span style={{ animationDelay: `${i * stagger}ms` }}>{line}</span>
        </span>
      </Fragment>
    )),
  );
}

/** Fades and lifts its children in once they scroll into view. */
export function Enter({ children, className = '', delay = 0, as = 'div' }: { children: ReactNode; className?: string; delay?: number; as?: 'div' | 'p' | 'li' | 'article' }) {
  const [ref, inView] = useInView<HTMLElement>(0.15);
  return createElement(as, { ref, className: `enter ${inView ? 'is-in' : ''} ${className}`, style: { animationDelay: `${delay}ms` } }, children);
}
