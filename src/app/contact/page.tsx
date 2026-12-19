import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Email Muhammad Muneeb, send a message, or fill in a five-question project brief.',
  alternates: { canonical: '/contact/' },
};

export default function Contact() {
  return <ContactForm />;
}
