import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://hboticsvn.github.io',
  base: '/hbot_landing',
  vite: {
    plugins: [tailwindcss()],
  },
});
