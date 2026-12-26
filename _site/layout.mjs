import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { site, services } from './config.mjs';

// Browsers keep the styles and script for hours, so a change to either file changes its address.
const asset = (path) => `${path}?v=${createHash('sha256').update(readFileSync(new URL(`..${path}`, import.meta.url))).digest('hex').slice(0, 8)}`;

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const menu = [['/services', 'Services'], ['/work', 'Work'], ['/how-we-work', 'How we work'], ['/about', 'About']];
const links = (path) => menu.map(([href, label]) => {
  const here = path === href ? ' aria-current="page"' : path.startsWith(href + '/') ? ' aria-current="true"' : '';
  return `<a href="${href}"${here}>${label}</a>`;
}).join('\n      ');

export const auditButton = (where, label = 'Get your growth audit', cls = '') =>
  `<a class="btn ${cls}" href="/contact" data-track="audit_click" data-where="${where}">${label}</a>`;

/* The Basaito Loop: three points on a thin ring, clockwise, always Drive, Convert, Scale.
   A light runs around the ring. With `live`, each step also lights up as it passes and the middle
   shows what the step produces. */
export function loop({ center = '', label = true, live = false } = {}) {
  const C = 200, R = 140, node = 50;
  const pt = (deg, r = R) => {
    const a = (deg * Math.PI) / 180;
    return [C + r * Math.cos(a), C + r * Math.sin(a)].map((n) => n.toFixed(1)).join(' ');
  };
  const points = [['Drive', -120, 'bring', 'people in'], ['Convert', 0, 'turn into', 'customers'], ['Scale', 120, 'fund what', 'performs']];
  // Each arc leaves one circle and stops just short of the next, with an arrowhead at its end.
  const edge = (2 * Math.asin(node / 2 / R) * 180) / Math.PI;
  const lines = points.map(([, at]) => {
    const end = at + 120 - edge - 2;
    return `<path class="arc-line" d="M${pt(at + edge)} A${R} ${R} 0 0 1 ${pt(end - 3)}"/><path class="arc-tip" d="M${pt(end)} L${pt(end - 4, R - 5)} L${pt(end - 4, R + 5)} Z"/>`;
  }).join('');
  const nodes = points.map(([name, at, one, two]) => {
    const [x, y] = pt(at).split(' ').map(Number);
    return `<g class="arc" data-arc="${name.toLowerCase()}">${live ? `<circle class="ripple" cx="${x}" cy="${y}" r="${node}"/>` : ''}<circle class="node" cx="${x}" cy="${y}" r="${node}"/><text class="arc-name" x="${x}" y="${y - 7}">${name}</text><text x="${x}" y="${y + 11}">${one}</text><text x="${x}" y="${y + 24}">${two}</text></g>`;
  }).join('');
  const tail = `<path d="M${pt(-72)} A${R} ${R} 0 0 1 ${pt(0, R + 4)} L${pt(0, R - 4)} A${R} ${R} 0 0 0 ${pt(-72)} Z"/>`;
  const comet = `<g class="comet">${tail}<circle cx="${C + R}" cy="${C}" r="7"/></g>`;
  const words = live ? `<g class="loop-words">${['Attention', 'Customers', 'Revenue'].map((w) => `<text x="${C}" y="${C + 9}">${w}</text>`).join('')}</g>` : '';
  const mid = center ? `<text class="loop-center" x="${C}" y="${C - 4}">${center[0]}</text><text class="loop-center" x="${C}" y="${C + 18}">${center[1]}</text>` : '';
  const a11y = label ? 'role="img" aria-label="The Basaito Loop: Drive, then Convert, then Scale, then back to Drive"' : 'aria-hidden="true"';
  return `<svg class="loop${live ? ' live' : ''}" viewBox="0 0 400 400" ${a11y}><circle class="ring" cx="${C}" cy="${C}" r="168"/>${lines}${comet}${nodes}${words}${mid}</svg>`;
}

export const faq = (items, title = 'Questions people ask first') => `
<section class="band white">
  <div class="wrap split">
    <h2>${title}</h2>
    <div class="faq">
${items.map(([q, a]) => `      <details><summary>${q}</summary><div><p>${a}</p></div></details>`).join('\n')}
    </div>
  </div>
</section>`;

export const closing = (title, text, where, label) => `
<section class="band forest closing">
  <div class="wrap">
    <h2>${title}</h2>
    <p>${text}</p>
    ${auditButton(where, label, 'btn-cream')}
  </div>
</section>`;

export function page({ path, title, description, body, index = true, schema = [], ogTitle }) {
  const url = site.url + (path === '/' ? '/' : path);
  const org = {
    '@type': 'Organization', '@id': `${site.url}/#organization`, name: 'Basaito', url: `${site.url}/`,
    logo: `${site.url}/assets/icon-512.png`,
    description: 'Performance-led digital marketing agency for growing brands: paid media, social and creators, websites and search.',
    email: site.email, telephone: site.phoneHref,
    address: { '@type': 'PostalAddress', streetAddress: '3rd Floor, Tower A, Eleven Bay, Support Area, Medanta The Medicity, Sector 38', addressLocality: 'Gurugram', addressRegion: 'Haryana', postalCode: '122001', addressCountry: 'IN' },
    sameAs: [site.linkedin, site.instagram],
  };
  const graph = JSON.stringify({ '@context': 'https://schema.org', '@graph': [org, ...schema] }).replace(/</g, '\\u003c');
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${index ? `<link rel="canonical" href="${url}">` : '<meta name="robots" content="noindex">'}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Basaito">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(ogTitle || title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${site.url}/assets/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#F4EFE6">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="preload" href="/fonts/space-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${asset('/css/site.css')}">
<script type="application/ld+json">${graph}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <div class="wrap">
    <a class="logo" href="/"><img src="/assets/basaito-logo-forest-sm.png" alt="Basaito home" width="600" height="146"></a>
    <nav class="menu" aria-label="Main">
      ${links(path)}
    </nav>
    ${auditButton('header', 'Get your growth audit', 'btn-small')}
    <button class="burger" type="button" aria-expanded="false" aria-controls="drawer">Menu</button>
  </div>
  <nav class="drawer" id="drawer" aria-label="Main, small screens" hidden>
      ${links(path)}
      ${auditButton('mobile_menu')}
  </nav>
</header>
<main id="main">${body}
</main>
<footer class="foot">
  <div class="wrap">
    <div class="foot-brand">
      <img src="/assets/basaito-logo-cream-sm.png" alt="Basaito" width="600" height="146" loading="lazy">
      <p>Drive. Convert. Scale.</p>
    </div>
    <nav aria-label="Services">
      <h2>Services</h2>
      ${services.map((s) => `<a href="/services/${s.slug}">${esc(s.name)}</a>`).join('\n      ')}
    </nav>
    <nav aria-label="Company">
      <h2>Company</h2>
      <a href="/work">Work</a>
      <a href="/how-we-work">How we work</a>
      <a href="/about">About</a>
      <a href="/contact">Contact</a>
    </nav>
    <div class="foot-contact">
      <h2>Talk to us</h2>
      <a href="mailto:${site.email}" data-track="email_click">${site.email}</a>
      <a href="tel:${site.phoneHref}" data-track="phone_click">${site.phone}</a>
      <a href="${site.whatsapp}" target="_blank" rel="noopener" data-track="whatsapp_click">WhatsApp</a>
      <a href="${site.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
      <a href="${site.instagram}" target="_blank" rel="noopener">Instagram</a>
    </div>
    <div class="foot-legal">
      <p>${site.address}</p>
      <p>© 2026 Basaito. <a href="/privacy">Privacy</a> <a href="/terms">Terms</a></p>
    </div>
  </div>
</footer>
<script src="${asset('/js/site.js')}" defer></script>
</body>
</html>
`;
}
