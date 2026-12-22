import type { Metadata } from 'next';
import CTA from '@/components/CTA';
import MaskText, { Enter } from '@/components/MaskText';
import { doors, galleries } from '@/lib/data';
import JsonLd from '@/components/JsonLd';
import { caseStudyPath } from '@/lib/paths';
import { breadcrumbs, pageMeta } from '@/lib/seo';
import { TLink } from '@/lib/transition';

export const metadata: Metadata = pageMeta({
  title: 'All Projects: Web, Vision & ML',
  description: 'Every project by Muhammad Muneeb in one list: a school SaaS, flood-risk ML, vehicle tracking, a crypto data pipeline and open source code.',
  path: '/work/',
});

export default function Work() {
  return (
    <>
      <JsonLd graph={[breadcrumbs([['All work', '/work/']])]} />
      <section className="page pb-10 pt-32 sm:pt-40">
        <p className="tag text-accent">Everything in one place</p>
        <MaskText as="h1" now slow className="display mt-4 text-[clamp(2.8rem,9vw,7.5rem)]" lines={['All the work.']} />
        <Enter as="p" className="mt-6 max-w-[38rem] text-[1.08rem] text-muted" delay={250}>
          The same projects that sit behind the doors on the home page, as a plain list. Pick one to see how it works.
        </Enter>
      </section>
      <div className="page space-y-16 pb-28">
        {doors.map((d) => {
          const g = galleries[d.key];
          return (
            <Enter key={d.key} as="div">
              <div className="flex items-baseline justify-between gap-4 border-b border-fg/15 pb-4">
                <h2 className="flex items-center gap-3 text-[1.5rem] font-bold tracking-tight">
                  <span className="h-3 w-3 rounded-sm" style={{ background: d.color, boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.2)' }} aria-hidden />
                  {g.title}
                </h2>
                <TLink href={`/${d.key}/`} className="text-[14px] text-subtle hover:text-fg">
                  Open the room →
                </TLink>
              </div>
              <ul className="divide-y divide-fg/[0.07]">
                {g.projects.map((p) => (
                  <li key={p.id}>
                    <TLink href={p.page ? caseStudyPath(p.page) : `/${d.key}/#${p.id}`} className="group grid gap-1 py-5 sm:grid-cols-[1fr_1.2fr_auto] sm:items-baseline sm:gap-6">
                      <span className="text-[1.15rem] font-semibold group-hover:text-accent">{p.name}</span>
                      <span className="text-[14px] text-subtle">{p.category}</span>
                      <span className="hidden text-subtle transition-transform group-hover:translate-x-1 sm:block" aria-hidden>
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
