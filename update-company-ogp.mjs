import fs from 'node:fs';
const root = 'C:/Users/ohayo/workspace/yk-web/';
const saved = new Map();
const sitemap = fs.readFileSync(root + 'sitemap.xml', 'utf8');
for (const [,url] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const pathname = new URL(url).pathname;
  const name = (pathname.endsWith('/') ? pathname + 'index.html' : pathname + '.html').slice(1);
  if (name !== 'guide-company-domain.html') saved.set(name, fs.readFileSync(root + name));
}
try {
  await import('file:///C:/Users/ohayo/workspace/yk-web/scripts/update-ogp.mjs');
} finally {
  for (const [name,data] of saved) fs.writeFileSync(root + name, data);
}
