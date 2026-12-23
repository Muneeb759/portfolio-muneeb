import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { TransitionProvider, Veil } from '@/lib/transition';
import { SITE, portrait, profile } from '@/lib/data';
import { DEFAULT_IMAGE, DEFAULT_TITLE, abs, personRef } from '@/lib/seo';
import { themeScript } from '@/lib/theme';
import Nav from '@/components/Nav';
import Rope from '@/components/Rope';
import Footer from '@/components/Footer';
import HireModal from '@/components/HireModal';
import JsonLd from '@/components/JsonLd';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' });

const description =
  'Muhammad Muneeb is a software developer and ML engineer in Karachi. He builds web apps with FastAPI, React and SQL Server, and computer vision systems.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: DEFAULT_TITLE, template: '%s — Muhammad Muneeb' },
  description,
  authors: [{ name: profile.name, url: SITE }],
  robots: { index: true, follow: true, 'max-image-preview': 'large' },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    siteName: profile.name,
    locale: 'en_US',
    url: '/',
    title: DEFAULT_TITLE,
    description,
    images: [DEFAULT_IMAGE],
  },
  twitter: { card: 'summary_large_image', title: DEFAULT_TITLE, description, images: [DEFAULT_IMAGE.url] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f0ede8' },
    { media: '(prefers-color-scheme: dark)', color: '#111111' },
  ],
};

// Who the site is about. Other pages point to these two with "@id".
const siteGraph = [
  { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: profile.name, inLanguage: 'en', publisher: personRef },
  {
    '@type': 'Person',
    '@id': `${SITE}/#person`,
    name: profile.name,
    alternateName: [profile.short, 'Muneeb759'],
    description,
    url: `${SITE}/`,
    image: abs(portrait),
    jobTitle: 'Software Developer',
    worksFor: { '@type': 'Organization', name: 'gulfHR', url: 'https://gulfhr.ae/' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Dawood University of Engineering & Technology' },
    address: { '@type': 'PostalAddress', addressLocality: 'Karachi', addressRegion: 'Sindh', addressCountry: 'PK' },
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      name: 'AWS Certified Solutions Architect – Associate',
      credentialCategory: 'certification',
      recognizedBy: { '@type': 'Organization', name: 'Amazon Web Services' },
    },
    knowsAbout: ['Full-stack development', 'Machine learning', 'Computer vision', 'Geospatial analysis', 'SQL Server', 'FastAPI', 'React'],
    sameAs: [profile.github, profile.linkedin, profile.credly],
  },
];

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
        <JsonLd graph={siteGraph} />
      </body>
    </html>
  );
}
