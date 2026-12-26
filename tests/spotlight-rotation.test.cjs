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

test('carousel rotates every 10 seconds with manual and accessible pause controls', () => {
  assert.match(html, /id="neoPrev"/);
  assert.match(html, /id="neoNext"/);
  assert.match(html, /id="neoPause"/);
  assert.match(html, /spotlight\.js\?v=2/);
  assert.match(js, /setInterval\(\(\) => show\(\(index \+ 1\) % slides\.length, false\), 10000\)/);
  assert.doesNotMatch(js, /mouseenter|focusin|IntersectionObserver|visibilitychange/);
  assert.match(js, /setAttribute\('aria-pressed', String\(n === i\)\)/);
  assert.match(js, /openProduct\(slides\[index\]\.product\.id\)/);
  assert.match(js, /addToCart\(slides\[index\]\.product\.id, e\)/);
  assert.match(css, /\.neo\.neo-switching \.neo-right\.reveal\.in/);
  assert.match(css, /@media\(prefers-reduced-motion:reduce\)/);
});


test('timer keeps a ten-second cadence until the user presses pause', () => {
  const timerCode = js.slice(js.indexOf('  function stop() {'), js.indexOf('  async function show('));
  const calls = [];
  const context = {
    timer: null, progress: {style: {}, offsetWidth: 0}, userPaused: false,
    slides: [{}, {}], index: 0,
    show: (...args) => calls.push(args),
    clearInterval: id => calls.push(['clear', id]),
    setInterval: (callback, milliseconds) => {
      calls.push(['interval', milliseconds]);
      context.tick = callback;
      return 42;
    },
  };
  vm.runInNewContext(timerCode + '\nschedule();', context);
  assert.deepEqual(calls.at(-1), ['interval', 10000]);
  context.tick();
  assert.deepEqual(calls.at(-1), [1, false]);
  context.userPaused = true;
  vm.runInNewContext('schedule();', context);
  assert.equal(context.timer, null);
  assert.equal(context.progress.style.animation, 'none');
});
