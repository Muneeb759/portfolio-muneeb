import type { Metadata } from 'next';
import CTA from '@/components/CTA';
import MaskText, { Enter } from '@/components/MaskText';
import { doors, galleries } from '@/lib/data';
import { TLink } from '@/lib/transition';

export const metadata: Metadata = {
  title: 'All work',
  description: 'Every project in one list: web products, computer vision, AI/ML research and open-source code by Muhammad Muneeb.',
  alternates: { canonical: '/work/' },
};

export default function Work() {
  return (
    <>
      <section className="page pb-10 pt-32 sm:pt-40">
        <p className="tag text-brass">Everything in one place</p>
        <MaskText as="h1" now slow className="display mt-4 text-[clamp(2.8rem,9vw,7.5rem)]" lines={['All the work.']} />
        <Enter as="p" className="mt-6 max-w-[38rem] text-[1.08rem] text-white/60" delay={250}>
          The same projects that sit behind the doors on the home page, as a plain list. Pick one to jump straight to it.
        </Enter>
      </section>
      <div className="page space-y-16 pb-28">
        {doors.map((d) => {
          const g = galleries[d.key];
          return (
            <Enter key={d.key} as="div">
              <div className="flex items-baseline justify-between gap-4 border-b border-white/15 pb-4">
                <h2 className="flex items-center gap-3 text-[1.5rem] font-bold tracking-tight">
                  <span className="h-3 w-3 rounded-sm" style={{ background: d.color, boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.2)' }} aria-hidden />
                  {g.title}
                </h2>
                <TLink href={`/${d.key}/`} className="text-[14px] text-white/55 hover:text-white">
                  Open the room →
                </TLink>
              </div>
              <ul className="divide-y divide-white/[0.07]">
                {g.projects.map((p) => (
                  <li key={p.id}>
                    <TLink href={`/${d.key}/#${p.id}`} className="group grid gap-1 py-5 sm:grid-cols-[1fr_1.2fr_auto] sm:items-baseline sm:gap-6">
                      <span className="text-[1.15rem] font-semibold group-hover:text-brass">{p.name}</span>
                      <span className="text-[14px] text-white/50">{p.category}</span>
                      <span className="hidden text-white/55 transition-transform group-hover:translate-x-1 sm:block" aria-hidden>
                        →
                      </span>
                    </TLink>
                  </li>
                ))}
              </ul>
            </Enter>
          );
        })}
      </div>
      <CTA />
    </>
  );
}
