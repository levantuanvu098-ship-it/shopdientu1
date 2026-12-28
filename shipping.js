/* Vận chuyển: local order receipts are not courier telemetry. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const clean = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const readOrders = () => {
    try { const orders = JSON.parse(localStorage.getItem('tm_orders') || '[]'); return Array.isArray(orders) ? orders : []; }
    catch { return []; }
  };
  const fmtTime = value => {
    if (!value || Number.isNaN(Date.parse(value))) return null;
    return new Intl.DateTimeFormat('vi-VN', {dateStyle:'short', timeStyle:'short'}).format(new Date(value));
  };
  const steps = [
    ['01', 'Đã tạo đơn', 'Đơn thử chỉ được lưu trên trình duyệt này; không gửi đến cửa hàng.'],
    ['02', 'Đóng gói', 'Chưa có xác nhận từ kho.'],
    ['03', 'Đến trạm trung chuyển', 'Chưa có dữ liệu trạm.'],
    ['04', 'Đang vận chuyển', 'Chưa có vị trí từ đơn vị vận chuyển.'],
    ['05', 'Đã giao hàng', 'Chưa có xác nhận giao hàng.']
  ];
  // Fixed, explicitly illustrative example; no timer or automatic status changes.
  const example = [
    {title:'Đã tạo đơn', detail:'Đơn mẫu được tạo để xem giao diện.', time:'12/12/2026 · 08:30', place:'Hà Nội'},
    {title:'Đã đóng gói', detail:'Ví dụ: kiện hàng đã sẵn sàng rời kho.', time:'12/12/2026 · 10:15', place:'Hà Nội'},
    {title:'Đến điểm trung chuyển', detail:'Ví dụ: cập nhật tại một điểm trung chuyển.', time:'13/12/2026 · 09:40', place:'Đà Nẵng'},
    {title:'Đang chuyển đến điểm giao', detail:'Ví dụ: hành trình tiếp theo.', time:'14/12/2026 · 15:20', place:'Biên Hòa, Đồng Nai'}
  ];
  function map(place) {
    const query = encodeURIComponent(place);
    const url = `https://www.google.com/maps?q=${query}&output=embed`;
    const link = `https://www.google.com/maps/search/?api=1&query=${query}`;
    return `<div class="ship-map-head"><h3>🗺️ Bản đồ Google</h3><span>${place === 'Việt Nam' ? 'Bản đồ tham khảo · không phải vị trí đơn hàng' : 'Địa điểm minh họa · không phải vị trí kiện hàng'}</span></div><iframe title="Bản đồ Google: ${clean(place)}" src="${url}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe><div class="ship-map-foot"><span>Bản đồ thật từ Google Maps, không có GPS/trạm thực tế của đơn.</span><a href="${link}" target="_blank" rel="noopener noreferrer">Mở trong Google Maps ↗</a></div>`;
  }
  function recent() {
    const orders = readOrders().filter(o => o && typeof o.code === 'string');
    $('shipRecent').innerHTML = orders.length ? `<span>Đơn thử trên thiết bị:</span>${orders.slice(0, 5).map(o => `<button type="button" data-ship-code="${clean(o.code)}">${clean(o.code)}</button>`).join('')}` : '<span>Chưa có đơn hàng trên trình duyệt này. Bạn có thể xem đơn mẫu.</span>';
  }
  function showOrder(order) {
    const date = fmtTime(order.createdAt);
    const legacy = !date && order.date ? clean(order.date) + ' · không lưu giờ' : 'Chưa có thời điểm lưu';
    const items = Array.isArray(order.items) ? order.items.map(clean).join(' · ') : '';
    $('trkRes').innerHTML = `<div class="ship-result-head"><div><span class="ship-eyebrow">ĐƠN THỬ TRÊN TRÌNH DUYỆT</span><h2>${clean(order.code)}</h2><p>${items || 'Không có chi tiết sản phẩm.'}</p></div><span class="ship-pill">● Đơn thử · không có vận chuyển thật</span></div>
      <div class="ship-layout"><div class="ship-panel"><h3>Hành trình đơn hàng</h3><p class="ship-muted">Chỉ hiển thị mốc có dữ liệu thực sự được lưu. Không có kết nối đến đơn vị vận chuyển.</p><ol class="ship-timeline">${steps.map(([number, title, detail], i) => `<li class="${i ? 'pending' : 'done'}"><span class="ship-dot">${number}</span><div><strong>${title}</strong><p>${i ? detail : steps[0][2]}</p><time>${i ? 'Chưa có thời gian' : date || legacy}</time></div></li>`).join('')}</ol></div>
      <div class="ship-side"><div class="ship-panel ship-notice"><h3>🔔 Thông báo</h3><p>Đã lưu mã đơn thử ${clean(order.code)}${date ? ' lúc ' + date : ''}.</p><small>Chưa có thông báo đến trạm. Website không thể tự gửi thông báo từ hãng vận chuyển khi chưa được kết nối API.</small></div><div class="ship-panel ship-map">${map('Việt Nam')}</div></div></div>`;
  }
  function showExample() {
    $('trkRes').innerHTML = `<div class="ship-result-head"><div><span class="ship-eyebrow">CHẾ ĐỘ XEM THỬ · DỮ LIỆU MINH HỌA</span><h2>Hành trình mẫu</h2><p>Đây không phải đơn hàng thật. Mốc thời gian và địa điểm bên dưới chỉ để xem cách giao diện hoạt động.</p></div><span class="ship-pill">Mẫu minh họa · không cập nhật trực tiếp</span></div>
      <div class="ship-layout"><div class="ship-panel"><h3>Các chặng minh họa</h3><p class="ship-muted">Chọn một địa điểm để xem trên Google Maps. Các điểm dưới đây không phải trạm đã xác nhận.</p><ol class="ship-timeline">${example.map((e, i) => `<li class="done"><span class="ship-dot">0${i + 1}</span><div><strong>${e.title}</strong><p>${e.detail}</p><time>${e.time} · ${e.place}</time><button type="button" data-ship-place="${clean(e.place)}">Xem ${e.place} trên bản đồ ↗</button></div></li>`).join('')}</ol></div><div class="ship-side"><div class="ship-panel ship-notice"><h3>🔔 Thông báo mẫu</h3>${example.map(e => `<p><strong>${e.time}</strong><br>${e.title} · ${e.place} <small>(minh họa)</small></p>`).join('')}</div><div class="ship-panel ship-map" id="shipMap">${map(example[0].place)}</div></div></div>`;
  }
  function lookup() {
    recent();
    const code = $('trkIn').value.trim().toUpperCase();
    if (!code) { $('trkRes').innerHTML = '<p class="ship-empty">Vui lòng nhập mã đơn hàng đã lưu trên trình duyệt này hoặc chọn “Xem đơn mẫu”.</p>'; return; }
    const order = readOrders().find(o => o && typeof o.code === 'string' && o.code.toUpperCase() === code);
    if (!order) { $('trkRes').innerHTML = '<p class="ship-empty">Không tìm thấy mã đơn trên thiết bị này. Đơn đặt ở trình duyệt hoặc thiết bị khác chưa thể tra cứu vì website không có máy chủ đồng bộ đơn hàng. Hãy kiểm tra lại mã, hoặc xem đơn mẫu.</p>'; return; }
    showOrder(order);
  }
  $('shipSample').addEventListener('click', showExample);
  $('shipRecent').addEventListener('click', e => {
    const button = e.target.closest('[data-ship-code]');
    if (button) { $('trkIn').value = button.dataset.shipCode; lookup(); }
  });
  $('trkRes').addEventListener('click', e => {
    const button = e.target.closest('[data-ship-place]');
    if (button && $('shipMap')) $('shipMap').innerHTML = map(button.dataset.shipPlace);
  });
  window.shippingView = {lookup, recent};
  recent();
})();
