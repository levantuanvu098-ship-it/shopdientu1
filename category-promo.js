/* Cinematic, six-second category advertisements. Images supplied by the customer. */
(() => {
  const slides = [
    ['01','RAIDER 27 / CURVED','Bước vào thế giới hiển thị sống động','MICRODIGIT · MÀN HÌNH','#e5bd68'],
    ['02','RAIDER 27 / GAME MODE','Từng khung hình, trọn cảm xúc','MICRODIGIT · GAMING','#e2a45e'],
    ['03','RAIDER 27 / PRECISION','Mở rộng góc nhìn của bạn','MICRODIGIT · MÀN HÌNH','#ddd2a0'],
    ['04','ULTRAGEAR / GAMING','Ánh sáng tạo nên khác biệt','LG · MÀN HÌNH','#f35d80'],
    ['05','GEFORCE RTX / POWER','Đồ họa cho những ý tưởng lớn','ASUS · LINH KIỆN PC','#9a82ff'],
    ['06','ROG ZEPHYRUS DUO','Đột phá không gian sáng tạo','ASUS · LAPTOP','#a694ff'],
    ['07','ZENBOOK / SPACE EDITION','Khám phá một góc nhìn mới','ASUS · LAPTOP','#cf9bff'],
    ['08','WIRELESS / FREEDOM','Chuyển động không giới hạn','PHỤ KIỆN · CHUỘT','#ffbb75'],
    ['09','XIAOMI 15 ULTRA','Góc nhìn đầy cảm hứng','XIAOMI · ĐIỆN THOẠI','#edb980'],
    ['10','VIVO X100 PRO','Bắt trọn những khoảnh khắc','VIVO · ĐIỆN THOẠI','#92bafb'],
    ['11','IPHONE 15 PRO','Thiết kế dành cho tương lai','APPLE · ĐIỆN THOẠI','#d3b8a8']
  ];
  const routes = ['monitor','monitor','monitor','monitor','component','laptop','laptop','audio','phone','phone','phone'];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function mount(page, firstScene) {
    if (!page) return;
    const title = page.querySelector('.page-title');
    if (!title) return;
    page.classList.add('v24-promo-page');
    const banner = document.createElement('section');
    banner.className = 'v24-promo';
    banner.setAttribute('aria-label', 'Bộ sưu tập quảng cáo công nghệ');
    banner.innerHTML = '<div class="v24-promo-layer is-active" aria-hidden="false"></div>' +
      '<div class="v24-promo-layer" aria-hidden="true"></div>' +
      '<div class="v24-promo-chrome"><span class="v24-promo-mark">T / TECHMART <i>SHOWCASE</i></span>' +
      '<span class="v24-promo-count" aria-hidden="true"></span>' +
      '<button class="v24-promo-toggle" type="button" aria-label="Tạm dừng quảng cáo" aria-pressed="false">Ⅱ</button>' +
      '<div class="v24-promo-progress" aria-hidden="true"></div></div>';
    title.insertAdjacentElement('afterend', banner);
    const layers = [...banner.querySelectorAll('.v24-promo-layer')];
    const count = banner.querySelector('.v24-promo-count');
    const toggle = banner.querySelector('.v24-promo-toggle');
    const progress = banner.querySelector('.v24-promo-progress');
    let current = firstScene, active = 0, timer = null, visible = false, paused = reduced;
    if (reduced) {
      toggle.textContent = '▶';
      toggle.setAttribute('aria-label', 'Phát quảng cáo');
      toggle.setAttribute('aria-pressed', 'true');
    }
    const imagePath = i => 'assets/category-promo/' + slides[i][0] + '.webp';

    function fill(layer, i) {
      const [number, headline, summary, category, color] = slides[i];
      layer.style.setProperty('--promo-color', color);
      layer.style.setProperty('--promo-image', 'url("' + imagePath(i) + '")');
      layer.innerHTML = '<img class="v24-promo-ambient" alt="" aria-hidden="true">' +
        '<div class="v24-promo-text"><small></small><strong></strong><span></span>' +
        '<button type="button" class="v24-promo-cta">KHÁM PHÁ DANH MỤC <b>↗</b></button></div>' +
        '<div class="v24-promo-art"><div class="v24-promo-orbit"></div>' +
        '<img class="v24-promo-poster"></div>';
      layer.querySelector('.v24-promo-ambient').src = imagePath(i);
      const poster = layer.querySelector('.v24-promo-poster');
      poster.src = imagePath(i);
      poster.alt = 'Hình quảng cáo ' + headline;
      layer.querySelector('small').textContent = category;
      layer.querySelector('strong').textContent = headline;
      layer.querySelector('.v24-promo-text > span').textContent = summary;
      count.textContent = number + ' / ' + String(slides.length).padStart(2, '0');
      // Decode the next image while the current scene is on screen.
      const next = new Image(); next.src = imagePath((i + 1) % slides.length);
    }
    function restartProgress() {
      progress.classList.remove('running');
      void progress.offsetWidth;
      if (!paused && visible && !document.hidden) progress.classList.add('running');
    }
    function advance() {
      const outgoing = layers[active];
      active = 1 - active;
      current = (current + 1) % slides.length;
      const incoming = layers[active];
      fill(incoming, current);
      incoming.classList.remove('is-active', 'is-leaving');
      incoming.setAttribute('aria-hidden', 'false');
      outgoing.setAttribute('aria-hidden', 'true');
      requestAnimationFrame(() => {
        outgoing.classList.remove('is-active'); outgoing.classList.add('is-leaving');
        incoming.classList.add('is-active');
      });
      restartProgress();
    }
    function sync() {
      const shouldRun = visible && !document.hidden && page.classList.contains('active') && !paused;
      clearInterval(timer); timer = null;
      progress.style.setProperty('--progress-state', shouldRun ? 'running' : 'paused');
      if (shouldRun) { restartProgress(); timer = setInterval(advance, 6000); }
    }
    fill(layers[0], current);
    const observer = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      sync();
    }, {threshold: .18});
    observer.observe(banner);
    document.addEventListener('visibilitychange', sync);
    banner.addEventListener('click', e => {
      if (!e.target.closest('.v24-promo-cta')) return;
      if (routes[current] === page.id.slice(5)) {
        page.querySelector('.v24-res .product-grid')?.scrollIntoView({behavior:'smooth', block:'start'});
      } else navigate(routes[current]);
    });
    toggle.addEventListener('click', () => {
      paused = !paused;
      toggle.textContent = paused ? '▶' : 'Ⅱ';
      toggle.setAttribute('aria-label', paused ? 'Phát quảng cáo' : 'Tạm dừng quảng cáo');
      toggle.setAttribute('aria-pressed', String(paused));
      sync();
    });
  }
  [['monitor',0],['phone',8],['laptop',5],['audio',7]].forEach(([route, first]) => {
    mount(document.getElementById('page-' + route), first);
  });
})();
