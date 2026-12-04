import type { NextConfig } from 'next';

/**
 * The Next.js config used to configure
 * the Next.js framework for the app
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  productionBrowserSourceMaps: true,
  serverExternalPackages: [
    'pdfmake',
  ],
  turbopack: {
    rules: {
      // Allows `.md` Markdown files
      // to be imported as a string
      ['*.md']: {
        type: 'text',
      },
    },
  },
};

export default nextConfig;
