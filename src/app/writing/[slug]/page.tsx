import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CTA from '@/components/CTA';
import JsonLd from '@/components/JsonLd';
import MaskText from '@/components/MaskText';
import Prose from '@/components/Prose';
import { articles } from '@/lib/articles';
import { caseStudies } from '@/lib/caseStudies';
import { profile } from '@/lib/data';
import { formatDate } from '@/lib/date';
import { articlePath, caseStudyPath } from '@/lib/paths';
import { DEFAULT_IMAGE, abs, breadcrumbs, pageMeta, personRef } from '@/lib/seo';
import { TLink } from '@/lib/transition';

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => articles.find((a) => a.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = find((await params).slug);
  if (!a) return {};
  return pageMeta({ title: a.title, description: a.description, path: articlePath(a.slug), type: 'article' });
}

export default async function ArticlePage({ params }: Props) {
  const a = find((await params).slug);
  if (!a) notFound();
  const path = articlePath(a.slug);
  const project = caseStudies.find((c) => c.slug === a.project);
  const others = articles.filter((o) => o.slug !== a.slug);

  return (
    <>
      <JsonLd
        graph={[
          breadcrumbs([
            ['Writing', '/writing/'],
            [a.title, path],
          ]),
          {
            '@type': 'BlogPosting',
            '@id': `${abs(path)}#article`,
            headline: a.title,
            description: a.description,
            url: abs(path),
            mainEntityOfPage: abs(path),
            image: abs(DEFAULT_IMAGE.url),
            author: { ...personRef, '@type': 'Person', name: profile.name, url: abs('/') },
            datePublished: a.published,
            dateModified: a.updated,
            keywords: a.tags.join(', '),
            inLanguage: 'en',
          },
        ]}
      />
      <article className="page pb-16 pt-28 sm:pt-36">
        <div className="mx-auto max-w-[44rem]">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 text-[14px] text-subtle">
              <li>
                <TLink href="/" className="hover:text-fg">
                  Home
                </TLink>
              </li>
              <li aria-hidden>/</li>
              <li>
                <TLink href="/writing/" className="hover:text-fg">
                  Writing
                </TLink>
              </li>
            </ol>
          </nav>
          <MaskText as="h1" now slow className="display mt-8 text-[clamp(2.1rem,5.6vw,3.9rem)]" lines={a.h1} />
          <p className="mt-6 text-[14.5px] text-subtle">
            By{' '}
            <TLink href="/my-story/" className="text-fg underline underline-offset-4 hover:text-accent">
              {profile.name}
            </TLink>{' '}
            · <time dateTime={a.published}>{formatDate(a.published)}</time>
          </p>
          <p className="mt-7 text-[1.15rem] leading-relaxed text-muted">{a.intro}</p>

          {a.sections.map((s) => (
            <section key={s.heading} className="mt-12">
              <h2 className="text-[1.6rem] font-extrabold leading-tight tracking-tight">{s.heading}</h2>
              <Prose blocks={s.blocks} />
            </section>
          ))}

          <aside className="mt-14 rounded-[14px] border border-fg/10 bg-surface p-6">
            <h2 className="tag text-subtle">The project behind this</h2>
            {project && (
              <p className="mt-3 text-[1.05rem]">
                <TLink href={caseStudyPath(project.slug)} className="font-semibold underline underline-offset-4 hover:text-accent">
                  {project.title}
                </TLink>
              </p>
            )}
            <p className="mt-2 text-[15px] text-muted">
              The full code is{' '}
              <a href={a.repo} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-accent">
                on GitHub
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              . The samples here are shortened from it.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {a.tags.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </article>

      <nav className="page border-t border-fg/10 py-12" aria-labelledby="more-writing">
        <h2 id="more-writing" className="text-[1.3rem] font-bold tracking-tight">
          More writing
        </h2>
        <ul className="mt-5 grid gap-x-10 sm:grid-cols-2">
          {others.map((o) => (
            <li key={o.slug} className="border-b border-fg/10">
              <TLink href={articlePath(o.slug)} className="block py-4 font-semibold hover:text-accent">
                {o.h1.join(' ')}
              </TLink>
            </li>
          ))}
        </ul>
      </nav>
      <CTA />
    </>
  );
}
