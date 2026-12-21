// Post-build: write dist/<page>/index.html for the legal pages with the page already rendered
// inside #root. Crawlers that don't run JavaScript (the SMS/10DLC carrier review, search engines)
// then read the full text, the phone field and the unticked SMS checkbox. In the browser React
// renders over the same markup as before. Vercel serves dist/<route>/index.html before the SPA rewrite.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createServer } from 'vite';

const ORIGIN = 'https://sandhills.gohorizons.com';
const PAGES = [
  {
    path: 'sms',
    title: 'Text Messages (SMS) | Horizons Sandhills',
    description: 'How and why Horizons Sandhills sends text messages: inquiry replies, booking confirmations, stay information and customer support. Opt in, STOP and HELP.',
  },
  {
    path: 'terms',
    title: 'Terms and Conditions | Horizons Sandhills',
    description: 'Terms and Conditions for Horizons Sandhills, including booking policies and SMS terms.',
  },
  {
    path: 'privacy-policy',
    title: 'Privacy Policy | Horizons Sandhills',
    description: 'How Hideaway Inn SC LLC (Horizons Sandhills) collects, uses and shares personal information, including SMS and the Horizons Stays app.',
  },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const swap = (html, re, val, what) => {
  if (!re.test(html)) throw new Error(`prerender: ${what} not found in dist/index.html`);
  return html.replace(re, val);
};

const base = readFileSync('dist/index.html', 'utf8');
const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
try {
  const { render } = await vite.ssrLoadModule('/src/prerender-entry.tsx');
  for (const p of PAGES) {
    const body = render(p.path);
    for (const must of p.path === 'sms' ? ['type="tel"', 'type="checkbox"', 'I agree to receive SMS messages'] : ['<h1']) {
      if (!body.includes(must)) throw new Error(`prerender: /${p.path} is missing ${must}`);
    }
    if (p.path === 'sms' && /type="checkbox"[^>]*checked/.test(body)) throw new Error('prerender: /sms has a pre-ticked checkbox');
    const url = `${ORIGIN}/${p.path}`;
    let h = base;
    h = swap(h, /<title>[^<]*<\/title>/, `<title>${esc(p.title)}</title>\n    <link rel="canonical" href="${url}" />`, 'title');
    h = swap(h, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(p.description)}" />`, 'description');
    h = swap(h, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(p.title)}" />`, 'og:title');
    h = swap(h, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(p.description)}" />`, 'og:description');
    h = swap(h, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`, 'og:url');
    // the homepage hero preloads don't apply to text pages
    h = h.replace(/\s*<link rel="preload" as="image" href="\/images\/sandhills\/hero-slides\/[^>]*>/g, '');
    h = swap(h, /<div id="root"><\/div>/, `<div id="root">${body}</div>`, '#root');
    mkdirSync(`dist/${p.path}`, { recursive: true });
    writeFileSync(`dist/${p.path}/index.html`, h);
    console.log(`prerender: dist/${p.path}/index.html (${Math.round(body.length / 1024)} KB of HTML)`);
  }
} finally {
  await vite.close();
}
