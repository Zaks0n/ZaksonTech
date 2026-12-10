// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // GUESS: replace with the real domain once it is registered.
  site: 'https://zaksontech.com',
  integrations: [
    sitemap({ filter: (page) => !page.includes('/contact/thanks') }),
  ],
  vite: { plugins: [tailwindcss()] },
});
