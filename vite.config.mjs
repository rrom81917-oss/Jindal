import { defineConfig } from 'vite'
import classicBundle from './scripts/vite-classic-bundle.mjs'

/* The app is plain HTML + classic scripts kept in /public. Vite copies /public as is;
   scripts/vite-classic-bundle.mjs then merges, minifies and hashes the CSS/JS in dist/.
   base './' = relative URLs, so dist/ works on a domain root and inside a sub-folder. */
export default defineConfig({
  base: './',
  server: { port: 5173 },
  build: {
    target: 'es2018',
    emptyOutDir: true,
    assetsInlineLimit: 0,        // never inline images as base64: keeps them cacheable and lazy
    chunkSizeWarningLimit: 900,
  },
  plugins: [classicBundle()],
})
