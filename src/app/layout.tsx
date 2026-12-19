import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { TransitionProvider, Veil } from '@/lib/transition';
import { SITE, profile } from '@/lib/data';
import { themeScript } from '@/lib/theme';
import Nav from '@/components/Nav';
import Rope from '@/components/Rope';
import Footer from '@/components/Footer';
import HireModal from '@/components/HireModal';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' });

const description =
  'Muhammad Muneeb builds full-stack products, computer-vision systems and geospatial ML. Software Developer at gulfHR, builder of the QORA school SaaS, with two accepted FloodSight papers.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: 'Muhammad Muneeb — Software Developer & ML Engineer', template: '%s — Muhammad Muneeb' },
  description,
  authors: [{ name: profile.name, url: SITE }],
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.svg' },
  openGraph: {
    type: 'profile',
    siteName: profile.name,
    locale: 'en_US',
    url: SITE,
    title: 'Muhammad Muneeb — Software Developer & ML Engineer',
    description,
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Muhammad Muneeb — Software Developer & ML Engineer' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Muhammad Muneeb — Software Developer & ML Engineer',
    description,
    images: ['/og.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f0ede8' },
    { media: '(prefers-color-scheme: dark)', color: '#111111' },
  ],
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: profile.name, inLanguage: 'en' },
    {
      '@type': 'Person',
      '@id': `${SITE}/#person`,
      name: profile.name,
      url: `${SITE}/`,
      image: `${SITE}/og.jpg`,
      jobTitle: 'Software Developer',
      worksFor: { '@type': 'Organization', name: 'gulfHR' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Dawood University of Engineering & Technology' },
      address: { '@type': 'PostalAddress', addressLocality: 'Karachi', addressCountry: 'PK' },
      knowsAbout: ['Full-stack development', 'Machine learning', 'Computer vision', 'Geospatial analysis', 'SQL Server', 'FastAPI', 'React'],
      sameAs: [profile.github, profile.linkedin, profile.credly],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // the theme script sets the html class before React loads, so the class differs from the server HTML on purpose
    <html lang="en" data-scroll-behavior="smooth" className={`${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body>
        {/* First thing in <body>: picks light or dark before anything is drawn. It lives here, not in a
            hand-written <head>, because Netlify adds a comment to <head> and React would then reject the page. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <TransitionProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-coal"
          >
            Skip to content
          </a>
          <Nav />
          <Rope />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <HireModal />
          <Veil />
        </TransitionProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
