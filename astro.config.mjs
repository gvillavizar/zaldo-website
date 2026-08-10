// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Set `site` to the marketing domain when you deploy (e.g. https://www.zaldo.app).
  vite: {
    plugins: [tailwindcss()],
  },
});
