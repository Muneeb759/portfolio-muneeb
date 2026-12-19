'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { TLink } from '@/lib/transition';
import { profile } from '@/lib/data';
import { useLocalTime } from '@/lib/hooks';

const links = [
  { href: '/', label: 'Home' },
  { href: '/web-development/', label: 'Web Development' },
  { href: '/computer-vision/', label: 'Computer Vision' },
  { href: '/ai-ml-research/', label: 'AI/ML Research' },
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
  // light = sitting over the light hero on the home page
  const [light, setLight] = useState(pathname === '/');
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => {
      const hero = document.getElementById('hero');
      const pastHero = hero ? window.scrollY > hero.offsetHeight - 64 : true;
      setLight(!!hero && !pastHero);
      setSolid(hero ? pastHero : window.scrollY > 12);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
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

  const dark = !light || open;

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,color] duration-300 ease-out"
      style={{
        backgroundColor: solid || open ? 'rgba(17,17,17,0.95)' : 'transparent',
        backdropFilter: solid ? 'blur(8px)' : 'none',
        WebkitBackdropFilter: solid ? 'blur(8px)' : 'none',
        color: dark ? '#fff' : '#111',
      }}
    >
      <nav className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-6 px-5 sm:px-8" aria-label="Main">
        <TLink href="/" className="text-[17px] font-extrabold tracking-tight" aria-label="Muhammad Muneeb, home">
          Muneeb<span className="text-brass">.</span>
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
                className="rounded-full px-2 py-1 opacity-70 transition-opacity hover:opacity-100 aria-[current=page]:opacity-100"
              >
                {l.label}
              </TLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3 text-[13px]">
          <span className="hidden opacity-70 md:inline">
            <LocalTime />
          </span>
          <button
            ref={menuBtn}
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-full border border-current/20 lg:hidden"
            style={{ borderColor: dark ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.2)' }}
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
        <div id="mobile-menu" className="h-[calc(100dvh-4rem)] overflow-y-auto bg-coal px-5 pb-10 sm:px-8 lg:hidden">
          <ul className="border-t border-white/10">
            {links.map((l) => (
              <li key={l.href} className="border-b border-white/10">
                <TLink
                  href={l.href}
                  aria-current={same(pathname, l.href) ? 'page' : undefined}
                  className="block py-4 text-[2rem] font-extrabold tracking-tight text-white/60 aria-[current=page]:text-white"
                >
                  {l.label}
                </TLink>
              </li>
            ))}
            <li className="border-b border-white/10">
              <TLink href="/open-source/" className="block py-4 text-[2rem] font-extrabold tracking-tight text-white/60">
                Open Source
              </TLink>
            </li>
          </ul>
          <p className="tag mt-8 text-white/50">
            <LocalTime />
          </p>
        </div>
      )}
    </header>
  );
}
