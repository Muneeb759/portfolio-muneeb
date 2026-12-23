import type { Metadata } from 'next';
import CTA from '@/components/CTA';
import JsonLd from '@/components/JsonLd';
import MaskText from '@/components/MaskText';
import { articles } from '@/lib/articles';
import { formatDate } from '@/lib/date';
import { articlePath } from '@/lib/paths';
import { abs, breadcrumbs, pageMeta, personRef } from '@/lib/seo';
import { TLink } from '@/lib/transition';

export const metadata: Metadata = pageMeta({
  title: 'Writing: Python, Data & Vision',
  description: 'Articles by Muhammad Muneeb on satellite rainfall data, Python pipelines into SQL Server and reading number plates from video, with working code.',
  path: '/writing/',
});

export default function Writing() {
  return (
    <>
      <JsonLd
        graph={[
          breadcrumbs([['Writing', '/writing/']]),
          {
            '@type': 'Blog',
            '@id': `${abs('/writing/')}#blog`,
            url: abs('/writing/'),
            name: 'Writing by Muhammad Muneeb',
            author: personRef,
            blogPost: articles.map((a) => ({ '@type': 'BlogPosting', headline: a.title, url: abs(articlePath(a.slug)), datePublished: a.published })),
          },
        ]}
      />
      <section className="page pb-10 pt-32 sm:pt-40">
        <p className="tag text-accent">Notes from the work</p>
        <MaskText as="h1" now slow className="display mt-4 text-[clamp(2.8rem,9vw,7.5rem)]" lines={['Writing.']} />
        <p className="mt-6 max-w-[38rem] text-[1.08rem] text-muted">
          How my projects work under the hood, with the code, the wrong turns and what I would change.
        </p>
      </section>
      <ul className="page divide-y divide-fg/10 border-t border-fg/15 pb-12">
        {articles.map((a) => (
          <li key={a.slug}>
            <TLink href={articlePath(a.slug)} className="group block py-8">
              <h2 className="max-w-[40rem] text-[clamp(1.4rem,3vw,2rem)] font-bold leading-tight tracking-tight group-hover:text-accent">{a.h1.join(' ')}</h2>
              <p className="mt-3 max-w-[40rem] text-muted">{a.description}</p>
              <p className="mt-3 text-[14px] text-subtle">
                <time dateTime={a.published}>{formatDate(a.published)}</time>
              </p>
            </TLink>
          </li>
        ))}
      </ul>
      <CTA />
    </>
  );
}
