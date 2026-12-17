import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://vasista.in',
  trailingSlash: 'always',
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/404') &&
        !page.includes('/whmcs-bridge') &&
        !page.includes('/mega_menu') &&
        !page.includes('/elementskit-content'),
    }),
  ],
  // Note: Case-only redirects (/Animal-Health/ -> /animal-health/, /Artificial-Insemination/ -> /artificial-insemination/)
  // are configured in public/_redirects and vercel.json so static file generation on case-insensitive Windows NTFS
  // does not overwrite dist/animal-health/index.html.
  redirects: {
    '/blog/category/blog/': { status: 301, destination: '/blog/' },
    '/author/vasista/': { status: 301, destination: '/blog/' },
    '/author/harika-pidikiti/': { status: 301, destination: '/blog/' },
    '/mega_menu/': { status: 301, destination: '/products/' },
    '/mega_menu/products/': { status: 301, destination: '/products/' },
    '/whmcs-bridge/': { status: 301, destination: '/' },
  },
});
