// Run: node tests/catalog-images.test.cjs
// Prevent synthetic model names / unrelated generic stock photos returning to the catalog.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const path = require('node:path');
const root = path.join(__dirname, '..');
const load = (file, key) => new Function(fs.readFileSync(path.join(root, file), 'utf8') + `; return ${key};`)();
const real = load('real-products.js', 'REAL_PRODUCTS');
const pint = load('pinterest-products.js', 'PINTEREST_PRODUCTS');
const all = real.concat(pint);
assert(all.length >= 300, `Unexpected catalog shrinkage: ${all.length}`);
const used = new Set();
for (const p of all) {
  assert(p.brand && p.name && p.cat && Number.isFinite(p.price), 'Incomplete product record');
  assert(p.img.startsWith('assets/'), `No verified local photo for ${p.name}`);
  assert(fs.existsSync(path.join(root, p.img)), `Missing image: ${p.img}`);
  assert(!used.has(p.img), `Same photo offered as different products: ${p.img}`);
  used.add(p.img);
  const gallery = [p.img, ...(p.images || [])];
  assert.equal(new Set(gallery).size, gallery.length, `Repeated gallery image: ${p.name}`);
  for (const image of gallery.slice(1)) {
    assert(image.startsWith('assets/') && fs.existsSync(path.join(root, image)), `Missing gallery image: ${image}`);
    assert(!used.has(image), `Gallery image reused by another product: ${image}`);
    used.add(image);
  }
}
const runtime = fs.readFileSync(path.join(root, 'bai.js'), 'utf8');
assert(!/Object\.keys\(BRAND_DEFS\)\.forEach\(brand\s*=>\s*\{[\s\S]{0,120}const total = 30/.test(runtime), 'Generated catalog reintroduced');
assert(runtime.includes('REAL_PRODUCTS.forEach((r, i) =>'), 'Curated catalog missing');
assert(runtime.includes('const productGallery = p =>'), 'Product gallery missing');
assert(!runtime.includes('[0,1,2,3,4].map(i => `<img data-th='), 'Five duplicate thumbnails reintroduced');
for (const brand of ['Realme', 'OnePlus']) {
  assert(real.some(p => p.brand === brand && p.cat === 'phone'), `Missing real ${brand} models`);
}
assert(!all.some(p => /^(Realme|OnePlus) Điện thoại (Pro Max|Ultra|Lite)/i.test(p.name)),
  'Fabricated phone-model titles found');
console.log(`CATALOG OK: ${all.length} products (${real.length} selected + ${pint.length} Pinterest), ${used.size} distinct local images including gallery angles`);
