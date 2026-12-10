const fs = require('fs');
const path = require('path');
const assert = require('assert/strict');
const root = 'C:/Users/ohayo/workspace/yk-web';
const file = 'guide-company-domain.html';
const html = fs.readFileSync(path.join(root,file),'utf8');
assert.equal((html.match(/<h1\b/g)||[]).length,1);
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
assert.equal(new Set(ids).size, ids.length, 'Duplicate IDs');
let links = 0;
for (const [,href] of html.matchAll(/href="([^"]+)"/g)) {
 if (/^(https?:|mailto:)/.test(href)) continue;
 const [relative, hash] = href.split('#');
 const target = relative ? path.resolve(root,relative) : path.join(root,file);
 assert.ok(fs.existsSync(target),'Missing local target: '+href);
 if (hash) {
  const content = relative ? fs.readFileSync(fs.statSync(target).isDirectory()?path.join(target,'index.html'):target,'utf8') : html;
  assert.ok(content.includes(`id="${hash}"`),'Missing fragment: '+href);
 }
 links++;
}
assert.ok(html.includes('rel="canonical" href="https://yk-planning.jp/guide-company-domain"'));
assert.ok(html.includes('property="og:url" content="https://yk-planning.jp/guide-company-domain"'));
assert.ok(html.includes('name="twitter:card"'));
assert.ok(html.includes('<link rel="stylesheet" href="assets/style.css">'));
assert.ok(!/noindex/.test(html));
for(const name of ['seo.html','guide-domain-registrar.html']) assert.ok(fs.readFileSync(path.join(root,name),'utf8').includes(`href="${file}"`));
console.log(`Verified: one H1, ${ids.length} unique IDs, ${links} local links, canonical, OGP, Twitter card, shared CSS and incoming article links.`);
