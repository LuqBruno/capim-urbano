import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Site estático. format: 'file' gera servicos.html, assinatura-floral.html etc., mantendo os endereços do site anterior.
//
// SITE_URL e BASE_PATH só são definidos na publicação (veja .github/workflows/deploy.yml). No GitHub Pages o site
// fica em https://<usuario>.github.io/<repositorio>/, então BASE_PATH vale "/<repositorio>". Localmente e nos testes
// ficam vazios e o site é servido na raiz.
export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  build: { format: 'file' },
  trailingSlash: 'never',
  vite: { plugins: [tailwindcss({ optimize: { minify: false } })], build: { cssMinify: false } }
});
