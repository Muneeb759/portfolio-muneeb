import type { MetadataRoute } from 'next';
import { caseStudies } from '@/lib/caseStudies';
import { doors } from '@/lib/data';
import { caseStudyPath } from '@/lib/paths';
import { abs } from '@/lib/seo';

export const dynamic = 'force-static';

/** Change this when the main pages get new content. Search engines ignore dates that change on every build. */
const UPDATED = '2026-12-22';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['/', '/work/', ...doors.map((d) => `/${d.key}/`), '/my-story/', '/contact/'];
  return [
    ...pages.map((p) => ({ url: abs(p), lastModified: UPDATED })),
    ...caseStudies.map((c) => ({ url: abs(caseStudyPath(c.slug)), lastModified: c.updated, images: [abs(c.image.src)] })),
  ];
}
