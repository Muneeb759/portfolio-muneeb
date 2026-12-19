import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useClock, useTheme } from '../hooks';
import { profile } from '../data';

const links = [
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#research', label: 'Research' },
  { href: '#contact', label: 'Contact' },
];

function ThemeToggle() {
  const [dark, toggle] = useTheme();
  return (
    <button
      type="button"
      onClick={toggle}
      className="grid h-10 w-10 place-items-center rounded-full border border-rule bg-sheet text-ink transition-colors hover:border-ink/40"
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={dark ? 'Light theme' : 'Dark theme'}
    >
      {dark ? <Sun size={17} aria-hidden /> : <Moon size={17} aria-hidden />}
    </button>
  );
}

export default function Nav() {
  const time = useClock('Asia/Karachi');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  // close the mobile menu with Escape, and when the screen grows past the mobile size
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    const mq = window.matchMedia('(min-width: 768px)');
    const onWide = () => mq.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onWide);
    return () => {
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onWide);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        solid ? 'border-b border-rule bg-paper/85 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <nav className="page flex h-16 items-center justify-between gap-4" aria-label="Main">
        <a href="#top" className="flex items-baseline gap-2" aria-label="Muhammad Muneeb, back to top">
          <span className="font-display text-xl font-extrabold tracking-tight">M/M</span>
          <span className="hidden whitespace-nowrap font-serif text-lg italic text-graphite sm:inline md:hidden lg:inline">field notes</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3 py-1.5 text-[15px] text-graphite transition-colors hover:bg-ink/5 hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <span className="hidden items-center gap-2 rounded-full border border-rule bg-sheet px-3 py-1.5 font-mono text-[12px] text-graphite xl:inline-flex">
            Karachi <span className="text-ink">{time}</span> PKT
          </span>
          <ThemeToggle />
          <a href="#contact" className="btn-ink hidden whitespace-nowrap !px-4 !py-2 !text-[14px] sm:inline-flex">
            Let&apos;s talk
          </a>
          <button
            ref={menuBtn}
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-full bg-ink text-paper md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="menu-in border-t border-rule bg-paper md:hidden">
          <ul className="page flex flex-col py-3">
            {links.map((l) => (
              <li key={l.href} className="border-b border-rule">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-3.5 font-display text-2xl font-bold tracking-tight"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-4">
              <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-line w-full justify-center">
                Résumé
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
