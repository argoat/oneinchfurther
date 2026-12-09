import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkCjkBold from './src/plugins/remark-cjk-bold.mjs';

export default defineConfig({
  site: 'https://oneinchfurther.com',
  integrations: [sitemap()],
  markdown: {
    remarkPlugins: [remarkCjkBold],
    shikiConfig: {
      theme: 'github-light',
    },
  },
});
