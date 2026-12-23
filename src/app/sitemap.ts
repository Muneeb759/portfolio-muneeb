import type { MetadataRoute } from 'next';
import { articles } from '@/lib/articles';
import { caseStudies } from '@/lib/caseStudies';
import { doors } from '@/lib/data';
import { articlePath, caseStudyPath } from '@/lib/paths';
import { abs } from '@/lib/seo';
import { UPDATED } from '@/lib/updated';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['/', '/work/', ...doors.map((d) => `/${d.key}/`), '/writing/', '/my-story/', '/contact/'];
  return [
    ...pages.map((p) => ({ url: abs(p), lastModified: UPDATED })),
    ...caseStudies.map((c) => ({ url: abs(caseStudyPath(c.slug)), lastModified: c.updated, images: [abs(c.image.src)] })),
    ...articles.map((a) => ({ url: abs(articlePath(a.slug)), lastModified: a.updated })),
  ];
}
