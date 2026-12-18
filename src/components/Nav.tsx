import { useEffect, useState } from 'react';
import { useClock } from '../hooks';

const links = [
  { href: '#work', label: 'Work' },
  { href: '#log', label: 'Training log' },
  { href: '#research', label: 'Research' },
  { href: '#stack', label: 'Stack' },
];

export default function Nav() {
  const time = useClock('Asia/Karachi');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled ? 'border-b border-rule bg-paper/80 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <nav className="page flex h-16 items-center justify-between gap-6" aria-label="Main">
        <a href="#top" className="group flex items-baseline gap-2" aria-label="Muhammad Muneeb, back to top">
          <span className="font-display text-xl font-extrabold tracking-tight">M/M</span>
          <span className="hidden font-serif text-lg italic text-graphite sm:inline">field notes</span>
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

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 rounded-full border border-rule bg-sheet px-3 py-1.5 font-mono text-[12px] text-graphite lg:inline-flex">
            Karachi <span className="text-ink">{time}</span> PKT
          </span>
          <a href="#contact" className="btn-ink !px-4 !py-2 !text-[14px]">
            Let&apos;s talk
          </a>
        </div>
      </nav>
    </header>
  );
}
