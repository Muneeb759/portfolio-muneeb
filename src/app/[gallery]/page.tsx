import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CTA from '@/components/CTA';
import Gallery from '@/components/gallery/Gallery';
import { doors, galleries, type DoorKey } from '@/lib/data';

export const dynamicParams = false;

export function generateStaticParams() {
  return doors.map((d) => ({ gallery: d.key }));
}

type Props = { params: Promise<{ gallery: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { gallery } = await params;
  const g = galleries[gallery as DoorKey];
  if (!g) return {};
  return {
    title: g.title,
    description: g.subtitle,
    alternates: { canonical: `/${gallery}/` },
    openGraph: { title: `${g.title} — Muhammad Muneeb`, description: g.subtitle, url: `/${gallery}/` },
  };
}

export default async function GalleryPage({ params }: Props) {
  const { gallery } = await params;
  if (!(gallery in galleries)) notFound();
  return (
    <>
      <Gallery k={gallery as DoorKey} />
      <CTA />
    </>
  );
}
