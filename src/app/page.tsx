import type { Metadata } from 'next';
import CTA from '@/components/CTA';
import Clothesline from '@/components/home/Clothesline';
import Doors from '@/components/home/Doors';
import Hero from '@/components/home/Hero';
import JsonLd from '@/components/JsonLd';
import { abs, personRef } from '@/lib/seo';

// title, description and preview image come from the layout
export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <>
      <JsonLd graph={[{ '@type': 'ProfilePage', '@id': `${abs('/')}#profile`, url: abs('/'), mainEntity: personRef }]} />
      <Hero />
      <Doors />
      <Clothesline />
      <CTA />
    </>
  );
}
