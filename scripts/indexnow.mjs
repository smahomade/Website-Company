/* Tell Bing (and the other search engines behind IndexNow) which pages exist or have changed.
   Run by hand after a change has gone live:  node scripts/indexnow.mjs
   It reads the live sitemap and sends every address in it. The key is the name of the .txt file
   in public/ (a random string the search engine fetches back from the site to check we own it);
   it isn't a secret. Nothing needs an account. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HOST = 'www.pixelfold.co.uk';
const keyFile = fs.readdirSync(path.join(root, 'public')).find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) throw new Error('indexnow: no <key>.txt in public/');
const key = keyFile.replace(/\.txt$/, '');
const keyLocation = `https://${HOST}/${keyFile}`;

const live = await fetch(keyLocation);
if (!live.ok || (await live.text()).trim() !== key) throw new Error('indexnow: the key file is not live yet at ' + keyLocation);

const sitemap = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error('indexnow: no addresses in the live sitemap');

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key, keyLocation, urlList }),
});
console.log('indexnow:', res.status, res.statusText, '(' + urlList.length + ' addresses sent)');
if (!res.ok) process.exitCode = 1;
