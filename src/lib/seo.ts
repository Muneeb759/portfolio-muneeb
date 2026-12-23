import type { Metadata } from 'next';
import { SITE, profile } from './data';

export const DEFAULT_TITLE = 'Muhammad Muneeb — Software Developer & ML Engineer, Karachi';
export const DEFAULT_IMAGE = { url: '/og.jpg', width: 1200, height: 630, alt: DEFAULT_TITLE };

/** Full address of a page on this site. */
export const abs = (path: string) => `${SITE}${path}`;

/**
 * Metadata for one page. Next.js replaces the whole `openGraph` object when a page sets its own,
 * so every page has to repeat the image and URL or its link preview loses them.
 */
export function pageMeta({
  title,
  description,
  path,
  image = DEFAULT_IMAGE,
  type = 'website',
}: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; width: number; height: number; alt: string };
  type?: 'website' | 'article';
}): Metadata {
  const full = `${title} — ${profile.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type, siteName: profile.name, locale: 'en_US', url: path, title: full, description, images: [image] },
    twitter: { card: 'summary_large_image', title: full, description, images: [image.url] },
  };
}

/** schema.org breadcrumb trail: Home → … → this page. */
export function breadcrumbs(trail: [name: string, path: string][]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'] as [string, string], ...trail].map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: abs(path),
    })),
  };
}

export const personRef = { '@id': `${SITE}/#person` };
