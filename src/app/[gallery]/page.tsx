import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CTA from '@/components/CTA';
import Gallery from '@/components/gallery/Gallery';
import JsonLd from '@/components/JsonLd';
import { doors, galleries, profile, type DoorKey } from '@/lib/data';
import { caseStudyPath } from '@/lib/paths';
import { abs, breadcrumbs, pageMeta, personRef } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return doors.map((d) => ({ gallery: d.key }));
}

type Props = { params: Promise<{ gallery: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { gallery } = await params;
  const g = galleries[gallery as DoorKey];
  if (!g) return {};
  return pageMeta({ ...g.seo, path: `/${gallery}/` });
}

// The two accepted papers. Add `url` and `datePublished` once the proceedings are online.
const paper = (name: string, venue: string) => ({
  '@type': 'ScholarlyArticle',
  name,
  headline: name,
  author: [{ '@type': 'Person', name: 'Serena Khan' }, { ...personRef, '@type': 'Person', name: profile.name }],
  creativeWorkStatus: 'Accepted',
  isPartOf: { '@type': 'PublicationEvent', name: venue },
});
const papers = [
  paper('FloodSight: An AI-Driven Urban Flood Early Warning & Risk Mapping System for Sindh', 'DSSE Research Symposium, Habib University'),
  paper('FloodSight: An AI Flood Monitoring System', '8th International Conference on Energy, Environment & Sustainable Development (EESD 2026), Mehran University'),
];

export default async function GalleryPage({ params }: Props) {
  const { gallery } = await params;
  if (!(gallery in galleries)) notFound();
  const g = galleries[gallery as DoorKey];
  const path = `/${gallery}/`;
  return (
    <>
      <JsonLd
        graph={[
          breadcrumbs([[g.title, path]]),
          {
            '@type': 'CollectionPage',
            '@id': `${abs(path)}#page`,
            url: abs(path),
            name: g.title,
            description: g.seo.description,
            about: personRef,
            hasPart: g.projects.map((p) => ({ '@type': 'CreativeWork', name: p.name, url: p.page ? abs(caseStudyPath(p.page)) : `${abs(path)}#${p.id}` })),
          },
          ...(gallery === 'ai-ml-research' ? papers : []),
        ]}
      />
      <Gallery k={gallery as DoorKey} />
      <CTA />
    </>
  );
}
