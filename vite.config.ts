import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';

export default defineConfig(({ mode }) => {
  const beta = loadEnv(mode, process.cwd(), 'VITE_').VITE_BETA === '1';
  return {
    // GitHub Pages serves project sites under /<repo>/. The workflow sets VITE_BASE;
    // lokal bleibt es bei '/'.
    base: process.env.VITE_BASE ?? '/',
    plugins: [
      react(),
      tailwindcss(),
      {
        // Beta-Build: Titel mit Suffix, Manifest mit Beta-Namen.
        name: 'beta-branding',
        transformIndexHtml: (html) => html.replaceAll('%TITLE_SUFFIX%', beta ? ' Beta' : ''),
        generateBundle() {
          if (!beta) return;
          const m = JSON.parse(readFileSync('public/manifest.webmanifest', 'utf-8'));
          m.name = `${m.name} (Beta)`;
          m.short_name = 'ParkplatzPlaner Beta';
          this.emitFile({ type: 'asset', fileName: 'manifest.webmanifest', source: JSON.stringify(m, null, 2) });
        },
      },
    ],
  };
});
