'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { TLink } from '@/lib/transition';
import { profile } from '@/lib/data';
import { useLocalTime } from '@/lib/hooks';
import { toggleTheme, useTheme } from '@/lib/theme';

const links = [
  { href: '/', label: 'Home' },
  { href: '/web-development/', label: 'Web Development' },
  { href: '/computer-vision/', label: 'Computer Vision' },
  { href: '/ai-ml-research/', label: 'AI/ML Research' },
  { href: '/writing/', label: 'Writing' },
  { href: '/my-story/', label: 'My Story' },
  { href: '/contact/', label: 'Contact' },
];

const same = (a: string, b: string) => a.replace(/\/$/, '') === b.replace(/\/$/, '');

export function LocalTime({ withDate = true }: { withDate?: boolean }) {
  const { time, date } = useLocalTime(profile.timeZone);
  return (
    <span className="whitespace-nowrap tabular-nums">
      Local time {time || '—'}
      {withDate && date && <span className="hidden xl:inline"> · {date}</span>}
    </span>
  );
}

export default function Nav() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const theme = useTheme();

  // the bar gets a background once the page scrolls under it
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [pathname]);

  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    document.documentElement.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-fg transition-[background-color,backdrop-filter] duration-300 ease-out ${
        solid || open ? 'bg-canvas/90 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-6 px-5 sm:px-8" aria-label="Main">
        <TLink href="/" className="text-[17px] font-extrabold tracking-tight" aria-label="Muhammad Muneeb, home">
          Muneeb<span className="text-accent">.</span>
        </TLink>

        <ul className="hidden items-center gap-1 text-[14px] lg:flex">
          {links.map((l, i) => (
            <li key={l.href} className="flex items-center">
              {i > 0 && (
                <span className="mx-1 opacity-25" aria-hidden>
                  |
                </span>
              )}
              <TLink
                href={l.href}
                aria-current={same(pathname, l.href) ? 'page' : undefined}
                className="whitespace-nowrap rounded-full px-2 py-1 opacity-70 transition-opacity hover:opacity-100 aria-[current=page]:opacity-100"
              >
                {l.label}
              </TLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3 text-[13px]">
          <span className="hidden opacity-70 md:inline lg:hidden xl:inline">
            <LocalTime />
          </span>
          <button
            ref={menuBtn}
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-full border border-fg/25 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <span className="relative block h-3 w-4" aria-hidden>
              <span className={`absolute left-0 h-[2px] w-4 bg-current transition-transform duration-300 ${open ? 'top-[5px] rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 h-[2px] w-4 bg-current transition-transform duration-300 ${open ? 'top-[5px] -rotate-45' : 'top-[10px]'}`} />
            </span>
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-4rem)] overflow-y-auto bg-canvas px-5 pb-10 sm:px-8 lg:hidden">
          <ul className="border-t border-fg/10">
            {links.map((l) => (
              <li key={l.href} className="border-b border-fg/10">
                <TLink
                  href={l.href}
                  aria-current={same(pathname, l.href) ? 'page' : undefined}
                  className="block py-4 text-[2rem] font-extrabold tracking-tight text-subtle aria-[current=page]:text-fg"
                >
                  {l.label}
                </TLink>
              </li>
            ))}
            <li className="border-b border-fg/10">
              <TLink href="/open-source/" className="block py-4 text-[2rem] font-extrabold tracking-tight text-subtle">
                Open Source
              </TLink>
            </li>
          </ul>
          <button
            type="button"
            onClick={toggleTheme}
            className="mt-8 inline-flex items-center gap-3 rounded-full border border-fg/25 px-5 py-2.5 text-[15px]"
          >
            <span className={`h-3 w-3 rounded-full ${theme === 'dark' ? 'bg-fg/30' : 'bg-[#f5c451] shadow-[0_0_10px_#f5c451]'}`} aria-hidden />
            {theme === 'dark' ? 'Turn the lights on' : 'Turn the lights off'}
          </button>
          <p className="tag mt-8 text-subtle">
            <LocalTime />
          </p>
        </div>
      )}
    </header>
  );
}
