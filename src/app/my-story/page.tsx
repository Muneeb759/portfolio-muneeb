import type { Metadata } from 'next';
import CTA from '@/components/CTA';
import Story from '@/components/Story';

export const metadata: Metadata = {
  title: 'My Story',
  description:
    'How Muhammad Muneeb went from studying computer science in Karachi to building HR software at gulfHR, a school SaaS of his own and two accepted research papers.',
  alternates: { canonical: '/my-story/' },
};

export default function MyStory() {
  return (
    <>
      <Story />
      <CTA title={['That’s the story', 'so far.']} />
    </>
  );
}
