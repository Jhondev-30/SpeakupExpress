import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

import { speakers } from './src/data/speakers';
import { speakUpEvents } from './src/data/events';

const noindexPaths = new Set([
  ...speakers
    .filter((speaker) => speaker.indexable === false)
    .map((speaker) => `/speakers/${speaker.slug}`),
  ...speakUpEvents
    .filter((event) => event.status === 'tba' || !event.startDateIso)
    .map((event) => `/events/${event.slug}`),
]);

// SpeakUp Express: Astro + Tailwind CSS v4 + Sitemap
export default defineConfig({
  site: 'https://speakupexpress.com',
  trailingSlash: 'never',
  integrations: [
    sitemap({
      filter: (page) => {
        if (page.includes('/admin')) return false;
        try {
          const pathname = new URL(page).pathname.replace(/\/+$/, '') || '/';
          if (pathname === '/404') return false;
          return !noindexPaths.has(pathname);
        } catch {
          return true;
        }
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
