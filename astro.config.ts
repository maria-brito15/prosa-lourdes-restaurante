import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Domínio: defina SITE_URL (ex.: https://prosalourdes.com.br) ou deixe o Netlify fornecer `URL` no build.
// Sem domínio, canonical, Open Graph absoluto e sitemap são omitidos em vez de apontar para um endereço inventado.
const site = process.env.SITE_URL || process.env.URL || undefined;

export default defineConfig({
  site,
  output: 'static',
  compressHTML: true,
  integrations: site ? [sitemap()] : [],
  vite: { plugins: [tailwindcss()] },
  build: { inlineStylesheets: 'auto' },
});
