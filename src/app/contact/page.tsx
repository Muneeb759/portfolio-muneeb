import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import JsonLd from '@/components/JsonLd';
import { abs, breadcrumbs, pageMeta, personRef } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Contact & Hire Me',
  description: 'Hire Muhammad Muneeb for web apps, APIs, AI tools and SQL Server work. Send an email, a message or a five-question project brief. Remote, worldwide.',
  path: '/contact/',
});

export default function Contact() {
  return (
    <>
      <JsonLd graph={[breadcrumbs([['Contact', '/contact/']]), { '@type': 'ContactPage', url: abs('/contact/'), about: personRef }]} />
      <ContactForm />
    </>
  );
}
