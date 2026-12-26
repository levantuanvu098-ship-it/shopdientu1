// Run: node tests/brand-expansion.test.cjs
// Parent-brand counting is based on the 311-record catalog before the expansion.
// The original Provector-labeled projector was identified as ViewSonic and relabeled.
// With the user's explicit approval, ViewSonic replaces the unverifiable
// Provector brand in the fixed 38-brand cohort; do not mislabel the photos.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const load = (file, key) => new Function(fs.readFileSync(path.join(root, file), 'utf8') + `; return ${key};`)();
const all = [...load('real-products.js', 'REAL_PRODUCTS'), ...load('pinterest-products.js', 'PINTEREST_PRODUCTS')];
const counts = new Map();
for (const p of all) counts.set(p.brand, (counts.get(p.brand) || 0) + 1);
const startingCounts = {
  AOC: 1, APEVIA: 1, AeroCool: 1, Canon: 1, 'Cooler Master': 1, EVGA: 1,
  GSKILL: 1, Gamemax: 1, Google: 1, Havit: 1, Honor: 1, INNO3D: 1,
  Intel: 1, Lexar: 1, PCTOP: 1, PreSonus: 1, ViewSonic: 1,
  Sennheiser: 1, Skullcandy: 1, Team: 1, Urbanista: 1, Zotac: 1,
  Beats: 2, Huawei: 2, NZXT: 2, OnePlus: 2, PNY: 2, Realme: 2, Vivo: 2,
  JBL: 3, Kingston: 3, LG: 3, Microsoft: 3, Philips: 3, Razer: 3,
  Dell: 4, Sony: 4, Xiaomi: 4
};
assert.equal(Object.keys(startingCounts).length, 38);
const expansion = Object.entries(startingCounts).map(([brand, before]) => ({ brand, before, added: (counts.get(brand) || 0) - before }));
for (const { brand, added } of expansion) {
  assert(added >= 0 && added <= 10, `Unexpected expansion count for ${brand}: ${added}`);
}
for (const [line, parent] of Object.entries({ iPhone: 'Apple', iPad: 'Apple', MacBook: 'Apple', iMac: 'Apple', ROG: 'ASUS', KCAS: 'AeroCool', OPPO: 'Oppo', GIGABYTE: 'Gigabyte' })) {
  assert(!counts.has(line), `Product-line label ${line} should be grouped under ${parent}`);
}
for (const brand of ['Google', 'Vivo', 'Razer', 'NZXT', 'Sony', 'JBL', 'Beats', 'OnePlus', 'Realme', 'Xiaomi', 'Honor', 'Huawei', 'Sennheiser', 'Skullcandy', 'Urbanista', 'Philips', 'AOC', 'ViewSonic', 'Havit', 'PreSonus', 'Intel', 'Kingston', 'LG', 'Microsoft', 'Dell', 'Lexar', 'Canon', 'PNY', 'Team', 'GSKILL', 'Cooler Master', 'Zotac', 'AeroCool', 'APEVIA', 'EVGA', 'INNO3D', 'Gamemax', 'PCTOP']) {
  assert.equal(expansion.find(x => x.brand === brand).added, 10, `${brand} should have 10 additional photos/models`);
}
// Sidebar totals are category-scoped: a single Razer laptop does not mean
// the parent brand has only one product across the whole catalog.
assert(all.filter(p => p.brand === 'Razer' && p.cat === 'laptop').length < counts.get('Razer'));
assert(fs.readFileSync(path.join(root, 'bai.js'), 'utf8').includes('Số lượng trong danh mục này'),
  'Category-scoped sidebar count needs a visible explanation');
const pending = expansion.filter(x => x.added !== 10);
console.log(`BRANDS: ${expansion.length - pending.length}/38 complete; ${pending.length} still need individually verified products (${pending.reduce((n, x) => n + 10 - x.added, 0)} remaining).`);
