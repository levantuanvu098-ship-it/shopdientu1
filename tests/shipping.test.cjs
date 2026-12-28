const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const app = fs.readFileSync(path.join(root, 'bai.js'), 'utf8');
const shipping = fs.readFileSync(path.join(root, 'shipping.js'), 'utf8');

function mount(orders) {
  const elements = Object.fromEntries(['shipSample', 'shipRecent', 'trkRes', 'trkIn', 'shipMap'].map(id => [id, {
    value: '', innerHTML: '', dataset: {}, addEventListener(type, listener) { this[type] = listener; }
  }]));
  const store = {tm_orders: JSON.stringify(orders)};
  const window = {};
  vm.runInNewContext(shipping, {
    document: { getElementById(id) { return elements[id]; } }, window,
    localStorage: {getItem(key) {return store[key];}}, Intl, Date,
  });
  return {elements, window};
}

test('navigation and local tracking replace Blog and hashed pseudo-status', () => {
  assert.match(html, /data-route="track">Vận chuyển<\/a>/);
  assert.doesNotMatch(html, /data-route="blog"|id="page-blog"|id="blogP"/);
  assert.match(html, /shipping\.js\?v=2/);
  assert.doesNotMatch(app.slice(app.indexOf('function trackOrder()'), app.indexOf("document.getElementById('mbCart')")), /stringToHash|Math\.random|statuses/);
  assert.match(app, /createdAt: new Date\(\)\.toISOString\(\)/);
});

test('unknown code never produces shipment stages or station arrival', () => {
  const {elements, window} = mount([]);
  elements.trkIn.value = 'TM123456';
  window.shippingView.lookup();
  assert.match(elements.trkRes.innerHTML, /Không tìm thấy mã đơn/);
  assert.doesNotMatch(elements.trkRes.innerHTML, /Đến trạm trung chuyển/);
});

test('saved order only shows creation as done; future steps remain pending', () => {
  const {elements, window} = mount([{code:'TM123456', createdAt:'2026-12-23T10:00:00.000Z', items:['Laptop'], status:'Đang xử lý'}]);
  elements.trkIn.value = 'tm123456';
  window.shippingView.lookup();
  const result = elements.trkRes.innerHTML;
  assert.match(result, /Đã tạo đơn/);
  assert.match(result, /Chưa có dữ liệu trạm/);
  assert.equal((result.match(/class="pending"/g) || []).length, 4);
  assert.match(result, /q=Vi%E1%BB%87t%20Nam&output=embed/);
  assert.doesNotMatch(result, /đã đến trạm/i);
});

test('example is visibly labelled illustrative; user data is escaped', () => {
  const {elements, window} = mount([{code:'TM<evil>', items:['<img src=x>'], date:'12/12/2026'}]);
  elements.shipSample.click();
  assert.match(elements.trkRes.innerHTML, /DỮ LIỆU MINH HỌA/);
  assert.match(elements.trkRes.innerHTML, /google\.com\/maps/);
  elements.trkIn.value = 'TM<evil>';
  window.shippingView.lookup();
  assert.match(elements.trkRes.innerHTML, /TM&lt;evil&gt;/);
  assert.match(elements.trkRes.innerHTML, /&lt;img src=x&gt;/);
  assert.doesNotMatch(elements.trkRes.innerHTML, /<img src=x>/);
});
