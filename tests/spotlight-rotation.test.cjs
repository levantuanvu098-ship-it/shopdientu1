const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'bai.css'), 'utf8');
const js = fs.readFileSync(path.join(root, 'spotlight.js'), 'utf8');
const catalog = fs.readFileSync(path.join(root, 'real-products.js'), 'utf8');
const entries = vm.runInNewContext(catalog + ';REAL_PRODUCTS');
const configs = vm.runInNewContext(js.slice(js.indexOf('const configs = '), js.indexOf('  const slides =')) + ';configs');

test('every rotating slide uses its own exact catalog model, image and price', () => {
  assert.equal(configs.length, 4);
  const photos = new Set();
  for (const slide of configs) {
    const product = entries.find(p => p.name === slide.name);
    assert(product, `Missing catalog model ${slide.name}`);
    assert.equal(slide.image, product.img, `Wrong image for ${slide.name}`);
    assert(fs.existsSync(path.join(root, slide.image)), `Missing photo for ${slide.name}`);
    assert(!photos.has(slide.image), 'Product photos must not be recycled');
    photos.add(slide.image);
    assert.equal(slide.specs.length, 6);
    assert.equal(slide.chips.length, 3);
    assert.equal(slide.badges.length, 3);
    if (slide.specs.at(-1)[1] === 'Giá minh họa') assert.equal(slide.specs.at(-1)[2], product.price.toLocaleString('vi-VN') + 'đ');
  }
});

test('spotlight auto-rotates with no manual navigation or pause controls', () => {
  for (const id of ['neoPrev', 'neoNext', 'neoDots', 'neoPause', 'neoProgress', 'neoAnnouncement']) {
    assert.doesNotMatch(html, new RegExp(`id="${id}"`));
    assert.doesNotMatch(js, new RegExp(id));
  }
  assert.doesNotMatch(css, /\.neo-controls|\.neo-dots|\.neo-progress/);
  assert.match(html, /spotlight\.js\?v=3/);
  assert.match(js, /setInterval\(\(\) => show\(\(index \+ 1\) % slides\.length\), 10000\)/);
  assert.match(js, /openProduct\(slides\[index\]\.product\.id\)/);
  assert.match(js, /addToCart\(slides\[index\]\.product\.id, e\)/);
  assert.match(css, /\.neo\.neo-switching \.neo-right\.reveal\.in/);
  assert.match(css, /@media\(prefers-reduced-motion:reduce\)/);
});

test('ten-second timer advances the catalog without any input', () => {
  const timerCode = js.slice(js.indexOf('  if (slides.length > 1) setInterval('), js.lastIndexOf('})();'));
  const calls = [];
  const context = {
    slides: [{}, {}, {}], index: 0,
    show: index => calls.push(index),
    setInterval: (callback, delay) => { calls.push(delay); context.tick = callback; },
  };
  vm.runInNewContext(timerCode, context);
  assert.equal(calls[0], 10000);
  context.tick();
  assert.equal(calls[1], 1);
  context.index = 1;
  context.tick();
  assert.equal(calls[2], 2);
});
