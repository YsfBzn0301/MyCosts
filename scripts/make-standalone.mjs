// Packt den Beta-Build (dist/) in eine einzelne HTML-Datei, die per Doppelklick offline läuft.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const dist = new URL('../dist/', import.meta.url);
let html = readFileSync(new URL('index.html', dist), 'utf-8');
const file = (href) => readFileSync(new URL(href.replace(/^\.?\//, ''), dist), 'utf-8');

html = html.replace(/<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/, (_, src) =>
  `<script type="module">${file(src).replaceAll('</script', '<\\/script')}</script>`);
html = html.replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/, (_, href) => `<style>${file(href)}</style>`);
const icon = readFileSync(new URL('icon-192.png', dist)).toString('base64');
html = html
  .replace(/<link rel="manifest"[^>]*>/, '')
  .replace(/<link rel="icon"[^>]*>/, '')
  .replace(/<link rel="apple-touch-icon"[^>]*>/, `<link rel="icon" href="data:image/png;base64,${icon}" />`);

mkdirSync(new URL('../release/', import.meta.url), { recursive: true });
writeFileSync(new URL('../release/ParkplatzPlaner-Beta.html', import.meta.url), html);
console.log('release/ParkplatzPlaner-Beta.html', (html.length / 1024).toFixed(0), 'kB');
