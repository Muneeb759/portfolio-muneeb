import type { MetadataRoute } from 'next';
import { SITE, doors } from '@/lib/data';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/work/', ...doors.map((d) => `/${d.key}/`), '/my-story/', '/contact/'];
  return paths.map((p) => ({ url: `${SITE}${p}`, changeFrequency: 'monthly', priority: p === '/' ? 1 : 0.7 }));
}
