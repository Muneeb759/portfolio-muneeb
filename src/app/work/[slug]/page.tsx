import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import CTA from '@/components/CTA';
import JsonLd from '@/components/JsonLd';
import MaskText from '@/components/MaskText';
import { articles } from '@/lib/articles';
import { caseStudies } from '@/lib/caseStudies';
import { articlePath, caseStudyPath } from '@/lib/paths';
import { abs, breadcrumbs, pageMeta, personRef } from '@/lib/seo';
import { TLink } from '@/lib/transition';

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => caseStudies.find((c) => c.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = find((await params).slug);
  if (!c) return {};
  return pageMeta({
    title: c.title,
    description: c.description,
    path: caseStudyPath(c.slug),
    type: 'article',
    image: c.share && { ...c.share, width: 1200, height: 630 },
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const c = find((await params).slug);
  if (!c) notFound();
  const path = caseStudyPath(c.slug);
  const others = caseStudies.filter((o) => o.slug !== c.slug);
  const related = articles.filter((a) => a.project === c.slug);

  return (
    <>
      <JsonLd
        graph={[
          breadcrumbs([
            ['All work', '/work/'],
            [c.name, path],
          ]),
          {
            '@type': c.repo ? 'SoftwareSourceCode' : 'CreativeWork',
            '@id': `${abs(path)}#project`,
            name: c.name,
            headline: c.title,
            description: c.description,
            url: abs(path),
            image: abs(c.image.src),
            author: personRef,
            keywords: c.tags.join(', '),
            dateModified: c.updated,
            ...(c.repo && { codeRepository: c.repo }),
          },
        ]}
      />
      <article>
        <header className="page pb-12 pt-28 sm:pt-36">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 text-[14px] text-subtle">
              <li>
                <TLink href="/" className="hover:text-fg">
                  Home
                </TLink>
              </li>
              <li aria-hidden>/</li>
              <li>
                <TLink href="/work/" className="hover:text-fg">
                  All work
                </TLink>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-fg">
                {c.name}
              </li>
            </ol>
          </nav>
          <MaskText as="h1" now slow className="display mt-8 text-[clamp(2.2rem,6.4vw,5.2rem)]" lines={c.h1} />
          <p className="mt-7 max-w-[42rem] text-[1.1rem] leading-relaxed text-muted">{c.intro}</p>
          {c.repo ? (
            <a href={c.repo} target="_blank" rel="noreferrer" className="btn-outline mt-8">
              Read the code on GitHub
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            <TLink href="/contact/" className="btn-outline mt-8">
              Ask for a demo
            </TLink>
          )}
        </header>

        <dl className="page grid grid-cols-2 gap-x-6 gap-y-8 border-y border-fg/10 py-8 lg:grid-cols-4">
          {c.facts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-[14px] text-subtle">{f.label}</dt>
              <dd className="text-[clamp(1.5rem,3vw,2.2rem)] font-extrabold leading-tight tracking-tight">{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="page grid gap-14 py-16 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="space-y-12">
            {c.sections.map((s) => (
              <section key={s.heading}>
                <h2 className="text-[1.6rem] font-extrabold leading-tight tracking-tight">{s.heading}</h2>
                {s.body?.map((p) => (
                  <p key={p} className="mt-4 max-w-[38rem] text-[1.05rem] leading-relaxed text-fg/80">
                    {p}
                  </p>
                ))}
                {s.list && (
                  <ul className="mt-4 max-w-[38rem] space-y-2.5 text-[1.05rem] text-fg/80">
                    {s.list.map((l) => (
                      <li key={l} className="flex gap-3">
                        <span className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-brass" aria-hidden />
                        {l}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            {related.map((a) => (
              <aside key={a.slug} className="max-w-[38rem] rounded-[14px] border border-fg/10 bg-surface p-6">
                <p className="tag text-subtle">How I built it</p>
                <TLink href={articlePath(a.slug)} className="mt-2 block text-[1.15rem] font-semibold hover:text-accent">
                  {a.h1.join(' ')} <span aria-hidden>→</span>
                </TLink>
                <p className="mt-2 text-[14.5px] text-muted">{a.description}</p>
              </aside>
            ))}
          </div>
          <div className="lg:sticky lg:top-24 lg:self-start">
            <figure>
              <Image
                src={c.image.src}
                alt={c.image.alt}
                width={c.image.width}
                height={c.image.height}
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="h-auto w-full rounded-[14px] border border-fg/10"
              />
              <figcaption className="mt-3 text-[13.5px] text-subtle">{c.image.caption}</figcaption>
            </figure>
            <h2 className="tag mt-10 text-subtle">Built with</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {c.tags.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      <nav className="page border-t border-fg/10 py-12" aria-labelledby="more-projects">
        <h2 id="more-projects" className="text-[1.3rem] font-bold tracking-tight">
          More projects
        </h2>
        <ul className="mt-5 grid gap-x-10 sm:grid-cols-2">
          {others.map((o) => (
            <li key={o.slug} className="border-b border-fg/10">
              <TLink href={caseStudyPath(o.slug)} className="block py-4 hover:text-accent">
                <span className="font-semibold">{o.name}</span>
                <span className="block text-[14px] text-subtle">{o.title}</span>
              </TLink>
            </li>
          ))}
        </ul>
      </nav>
      <CTA />
    </>
  );
}
