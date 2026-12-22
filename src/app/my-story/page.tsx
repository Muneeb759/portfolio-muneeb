import type { Metadata } from 'next';
import CTA from '@/components/CTA';
import JsonLd from '@/components/JsonLd';
import Story from '@/components/Story';
import { abs, breadcrumbs, pageMeta, personRef } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'About: Developer in Karachi',
  description:
    'How Muhammad Muneeb went from a computer science degree in Karachi to HR software at gulfHR, his own school SaaS and two accepted research papers.',
  path: '/my-story/',
});

export default function MyStory() {
  return (
    <>
      <JsonLd graph={[breadcrumbs([['My Story', '/my-story/']]), { '@type': 'AboutPage', url: abs('/my-story/'), mainEntity: personRef }]} />
      <Story />
      <CTA title={['That’s the story', 'so far.']} />
    </>
  );
}
