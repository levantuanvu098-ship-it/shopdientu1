// Run: node tests/neo-spotlight.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'bai.css'), 'utf8');
const js = fs.readFileSync(path.join(root, 'bai.js'), 'utf8');
const hero = html.match(/<section class="neo"[\s\S]*?<\/section>/)?.[0];
assert(hero, 'TUF spotlight section missing');
assert.equal((hero.match(/class="neo-card tilt3d reveal"/g) || []).length, 6, 'Expected six spotlight specs');
assert(hero.includes('assets/web/dup-tuf-f15.jpg'), 'Spotlight product photo missing');
assert(css.includes('grid-template-columns:repeat(3,minmax(0,1fr))'), 'Three-column desktop grid missing');
assert(css.includes('grid-template-columns:repeat(2,minmax(0,1fr))'), 'Two-column tablet grid missing');
assert(css.includes('@media (prefers-reduced-motion:reduce)'), 'Reduced-motion style missing');
assert(css.includes('radial-gradient(ellipse 680px 470px'), 'Spotlight background gradient must have valid dimensions');
assert(js.includes("stage.addEventListener('pointerleave'"), '3D tilt must reset when the pointer leaves');
assert(js.includes('(prefers-reduced-motion: no-preference)'), 'Pointer tilt must honor reduced motion');
console.log('NEO SPOTLIGHT OK: balanced desktop/tablet cards, animated stage and reduced-motion fallback');
