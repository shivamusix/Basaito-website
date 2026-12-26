// Builds every page of the main site into the repository root, which Cloudflare Pages serves as is.
// Run from anywhere: node _site/build.mjs   (no dependencies)
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { page } from './layout.mjs';
import { site } from './config.mjs';
import home from './pages/home.mjs';
import services from './pages/services.mjs';
import company from './pages/company.mjs';
import work from './pages/work.mjs';
import contact from './pages/contact.mjs';
import legal from './pages/legal.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pages = [home, ...services, ...company, work, ...contact, ...legal];

for (const p of pages) {
  const file = join(root, p.path === '/' ? 'index.html' : `${p.path.slice(1)}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page(p));
}

const listed = pages.filter((p) => p.index !== false);
writeFileSync(join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${listed.map((p) => `  <url><loc>${site.url}${p.path}</loc></url>`).join('\n')}
</urlset>
`);
console.log(`Built ${pages.length} pages, ${listed.length} in the sitemap.`);
