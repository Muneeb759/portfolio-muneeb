import type { Metadata } from 'next';
import CTA from '@/components/CTA';
import Clothesline from '@/components/home/Clothesline';
import Doors from '@/components/home/Doors';
import Hero from '@/components/home/Hero';
import JsonLd from '@/components/JsonLd';
import LatestWriting from '@/components/home/LatestWriting';
import { abs, personRef } from '@/lib/seo';
import { UPDATED } from '@/lib/updated';

// title, description and preview image come from the layout
export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <>
      <JsonLd graph={[{ '@type': 'ProfilePage', '@id': `${abs('/')}#profile`, url: abs('/'), dateModified: UPDATED, mainEntity: personRef }]} />
      <Hero />
      <Doors />
      <Clothesline />
      <LatestWriting />
      <CTA />
    </>
  );
}
