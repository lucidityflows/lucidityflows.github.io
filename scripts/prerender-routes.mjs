// Writes an index.html for each route of the single-page app, so that every page has
// its own URL on GitHub Pages and link previews (LinkedIn, Slack, email) show that
// page's title and description rather than the home page's.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const SITE = 'https://lucidityflows.github.io';
const DIST = 'dist';

const ROUTES = [
  {
    path: '/',
    title: 'Robert Torres — Lead Systems Architect & Founder, Verichron Inc.',
    description:
      'Personal engineering notes, architectural case studies, and systems writing by Robert Torres, Founder of Verichron Inc.',
  },
  {
    path: '/recover/',
    title: 'Recover — Robert Torres',
    description:
      'What I set out to fix, what I built, and what I learned when I stopped: a white paper on Recover, a multi-tenant debt recovery platform built between June 2025 and March 2026 and never launched.',
  },
  {
    path: '/projects/',
    title: 'Systems & Work — Robert Torres',
    description: 'Commercial products, earlier systems, and host security tooling designed and built by Robert Torres.',
  },
];

const escape = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const template = readFileSync(join(DIST, 'index.html'), 'utf8');
if (!template.includes('<title>') || !template.includes('</head>')) {
  throw new Error('dist/index.html is missing <title> or </head>; cannot write route pages.');
}

for (const route of ROUTES) {
  const url = `${SITE}${route.path}`;
  const head = [
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="article" />`,
    `<meta property="og:site_name" content="Robert Torres" />`,
    `<meta property="og:title" content="${escape(route.title)}" />`,
    `<meta property="og:description" content="${escape(route.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta name="twitter:card" content="summary" />`,
  ].join('\n    ');

  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(route.title)}</title>`)
    .replace(/<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${escape(route.description)}" />`)
    .replace('</head>', `    ${head}\n  </head>`);

  const file = join(DIST, route.path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  console.log(`route page: ${route.path} -> ${file}`);
}

// Unknown paths fall back to the app, which shows the home page.
writeFileSync(join(DIST, '404.html'), readFileSync(join(DIST, 'index.html'), 'utf8'));
