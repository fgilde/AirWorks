import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';

// The docs eyebrow (%VITE_AIRWORKS_VERSION% in index.html and de.html) follows the package version.
process.env.VITE_AIRWORKS_VERSION = JSON.parse(readFileSync(resolve(__dirname, 'package.json'), 'utf8')).version;

export default defineConfig({
  base: process.env.GITHUB_PAGES === 'true' ? '/AirWorks/' : '/',
  build: {
    rollupOptions: {
      input: {
        docs: resolve(__dirname, 'index.html'),
        docsDe: resolve(__dirname, 'de.html'),
        webtop: resolve(__dirname, 'webtop.html'),
      },
    },
  },
  server: { host: '127.0.0.1', port: 4173 },
});
