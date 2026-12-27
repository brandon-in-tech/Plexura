// Runs after `vite build`. It writes the real content of each public page into
// its HTML file, so that search engines and AI crawlers that do not run
// JavaScript can read it. Visitors see the same design as before.

import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const temp = path.join(root, 'dist-ssr');

const escape = (text) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

// Replaces exactly one match, and stops the build if the page has changed shape.
const replaceOnce = (html, pattern, replacement) => {
  const count = [...html.matchAll(new RegExp(pattern, 'g'))].length;
  if (count !== 1) {
    throw new Error(`Expected one match for ${pattern} in index.html, found ${count}`);
  }
  return html.replace(new RegExp(pattern), () => replacement);
};

const setMeta = (html, attribute, name, content) =>
  replaceOnce(
    html,
    `<meta ${attribute}="${name}" content="[^"]*">`,
    `<meta ${attribute}="${name}" content="${escape(content)}">`
  );

// If the host answers a different address with this file, hide its content.
// main.jsx then draws the right page.
const guard = (route) => `
  <script>
    if ((location.pathname.replace(/\\/+$/, '') || '/') !== '${route}') {
      document.documentElement.setAttribute('data-wrong-page', '');
    }
  </script>
  <style>[data-wrong-page] #root { display: none; }</style>`;

const template = await readFile(path.join(dist, 'index.html'), 'utf8');

await build({
  root,
  logLevel: 'warn',
  build: {
    ssr: 'src/entry-server.jsx',
    outDir: temp,
    emptyOutDir: true,
    copyPublicDir: false,
  },
});

const { render, pages, findPage } = await import(
  pathToFileURL(path.join(temp, 'entry-server.js')).href
);

for (const route of Object.keys(pages)) {
  const page = findPage(route);
  const content = render(route);
  const words = content
    .replace(/<style[^>]*>[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;

  if (words < 100) {
    throw new Error(`${route} rendered only ${words} words`);
  }

  let html = template;
  html = replaceOnce(html, '<meta charset="UTF-8">', `<meta charset="UTF-8">${guard(route)}`);
  html = replaceOnce(html, '<title>[^<]*</title>', `<title>${escape(page.title)}</title>`);
  html = setMeta(html, 'name', 'description', page.description);
  html = setMeta(html, 'property', 'og:title', page.title);
  html = setMeta(html, 'property', 'og:description', page.description);
  html = setMeta(html, 'name', 'twitter:title', page.title);
  html = setMeta(html, 'name', 'twitter:description', page.description);

  // A catch-all rule can send the home page's file for other addresses, so that
  // file does not name one. RouteMetadata adds the address in the browser.
  if (route !== '/') {
    html = replaceOnce(
      html,
      '</title>',
      `</title>
  <link rel="canonical" href="${page.url}">
  <meta property="og:url" content="${page.url}">`
    );
  }

  html = replaceOnce(
    html,
    '<div id="root"></div>',
    `<div id="root">${content}</div>`
  );

  const file =
    route === '/'
      ? path.join(dist, 'index.html')
      : path.join(dist, route.slice(1), 'index.html');

  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html);
  console.log(`prerendered ${route} (${words} words)`);
}

await rm(temp, { recursive: true, force: true });
