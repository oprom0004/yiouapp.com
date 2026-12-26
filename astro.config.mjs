import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://yiouapp.com',
  output: 'static',
  outDir: './out',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'always',
  },
  compressHTML: true,
});
