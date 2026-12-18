// Configuración de Astro. Ver docs/adr/0001-astro-y-typescript.md.
import { defineConfig } from 'astro/config';
import { SITE_URL } from './src/config/site.ts';

export default defineConfig({
  site: SITE_URL,
  // "preserve" mantiene las URLs públicas de siempre:
  // aviso-legal.astro -> /aviso-legal.html y en/index.astro -> /en/
  build: { format: 'preserve' },
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
});
