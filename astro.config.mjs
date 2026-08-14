// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://gvillavizar.github.io',
  base: '/zaldo-website',
  vite: {
    plugins: [tailwindcss()],
  },
});
