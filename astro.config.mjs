import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://hbotlab.vn',
  vite: {
    plugins: [tailwindcss()],
  },
});
