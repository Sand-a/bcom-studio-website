// Prerenders the site after `vite build`:
// - dist/index.html gets the full homepage HTML inside <div id="root">
// - dist/404.html is the "Page not found" page (noindex), served by Netlify
//   with a real 404 status for unknown URLs
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const distDir = resolve(root, 'dist');
const ssrDir = resolve(root, 'dist-ssr');

const { render } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href);
const template = readFileSync(resolve(distDir, 'index.html'), 'utf-8');

const fillRoot = (html, appHtml) =>
  html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

// Homepage
writeFileSync(resolve(distDir, 'index.html'), fillRoot(template, render('/')));

// 404 page: own title, no canonical, kept out of search results
const notFound = fillRoot(template, render('/404'))
  .replace(/<title>.*?<\/title>/, '<title>Page not found | bcom Studio</title>')
  .replace(/<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex, follow" />')
  .replace(/\s*<link rel="canonical"[^>]*>/, '');
writeFileSync(resolve(distDir, '404.html'), notFound);

rmSync(ssrDir, { recursive: true, force: true });
console.log('✓ prerendered index.html and 404.html');
