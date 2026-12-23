export const caseStudyPath = (slug: string) => `/work/${slug}/`;
export const articlePath = (slug: string) => `/writing/${slug}/`;

/** Project pages, for menus. Kept apart from caseStudies.ts so the footer does not load every article's text. */
export const projectLinks = [
  { name: 'FloodSight', slug: 'floodsight' },
  { name: 'QORA', slug: 'qora-school-management-system' },
  { name: 'Traffic Monitor', slug: 'smart-city-traffic-monitor' },
  { name: 'Crypto Analytics', slug: 'real-time-crypto-analytics' },
  { name: 'Flower Classifier', slug: 'flower-classification' },
];
