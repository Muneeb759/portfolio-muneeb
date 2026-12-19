import type { NextConfig } from 'next';

// Static export: every page is plain HTML in /out, served by Netlify.
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
