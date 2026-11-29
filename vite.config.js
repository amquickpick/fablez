import { defineConfig } from 'vite';

// Relative base so the build works on GitHub Pages (/fablez/) and from any folder.
export default defineConfig({
  base: './',
  build: {
    target: 'es2019',
    assetsInlineLimit: 0,
  },
});
