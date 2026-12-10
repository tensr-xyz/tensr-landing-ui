#!/usr/bin/env node
/**
 * Submit all sitemap URLs to IndexNow.
 * Usage: npm run indexnow
 * Does not run automatically — invoke when you want to notify search engines.
 */

import { readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const host = 'www.tensr.xyz';
const keyFile = readdirSync(path.join(root, 'public')).find(
  name => /^[a-f0-9]{32}\.txt$/.test(name)
);

if (!keyFile) {
  console.error('No 32-char hex IndexNow key file found in /public');
  process.exit(1);
}

const key = keyFile.replace(/\.txt$/, '');
const sitemapUrl = `https://${host}/sitemap.xml`;

const sitemapXml = await fetch(sitemapUrl).then(r => {
  if (!r.ok) throw new Error(`Failed to fetch sitemap: ${r.status}`);
  return r.text();
});

const urls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
if (!urls.length) {
  console.error('No URLs found in sitemap');
  process.exit(1);
}

const body = {
  host,
  key,
  keyLocation: `https://${host}/${key}.txt`,
  urlList: urls,
};

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(body),
});

console.log(`IndexNow key: ${key}`);
console.log(`Submitted ${urls.length} URLs → ${res.status} ${res.statusText}`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
