/* Spotlight carousel: every slide maps to one exact catalog name and its own local photo. */
(() => {
  'use strict';
  const root = document.getElementById('neoSpot');
  if (!root || typeof products === 'undefined') return;
  const $ = selector => root.querySelector(selector);
  const configs = [
    {
      name:'ASUS TUF Gaming F15 FX507', image:'assets/web/dup-tuf-f15.jpg',
      title:['ASUS TUF GAMING','F15'], description:'Cấu hình i7 + RTX cho mọi tựa game AAA – màn hình 165Hz, tản nhiệt Arc Flow, khung máy MIL-STD-810H bền bỉ.',
      theme:'#59e5ed', kicker:'BUILT FOR THE WIN', heading:'Hiệu năng trong từng chi tiết',
      chips:['RTX 4060','165Hz','i7-13620H'], badges:['🎮 Laptop gaming','⚡ RTX 4060','🖥️ 165Hz'],
      specs:[['🧠','CPU','Intel Core i7-13620H'],['🎮','Đồ họa','RTX 4060 8GB GDDR6'],['⚡','RAM · SSD','16GB DDR5 · 512GB NVMe'],['🖥️','Màn hình','15.6" FHD 165Hz'],['❄️','Tản nhiệt','Arc Flow · 4 ống đồng'],['📡','Kết nối','Wi-Fi 6 · Thunderbolt 4']]
    },
    {
      name:'Google Pixel 10 Pro', image:'assets/web/google-pixel-10-pro.jpg',
      title:['GOOGLE PIXEL','10 PRO'], description:'Một diện mạo Pixel đặc trưng: màn hình tràn viền, cụm camera ngang nổi bật và sắc xám thanh lịch.',
      theme:'#b7c5f9', kicker:'A NEW PERSPECTIVE', heading:'Nhìn gần hơn vào Pixel',
      chips:['PIXEL 10','PRO','GOOGLE'], badges:['📱 Điện thoại','📷 Cụm camera ngang','✨ Phiên bản Pro'],
      specs:[['📱','Sản phẩm','Google Pixel 10 Pro'],['🔎','Dòng máy','Pixel 10'],['✦','Phiên bản','Pro'],['📷','Thiết kế','Cụm camera ngang'],['🎨','Diện mạo','Tông xám trong ảnh'],['🏷️','Giá minh họa','24.990.000đ']]
    },
    {
      name:'Dell 16 Plus', image:'assets/web/dell-16-plus.jpg',
      title:['DELL','16 PLUS'], description:'Chiếc laptop Dell 16 Plus với không gian màn hình rộng, bàn phím đầy đủ và dáng máy gọn gàng trong ảnh sản phẩm.',
      theme:'#93d6ff', kicker:'SPACE TO CREATE', heading:'Khám phá Dell 16 Plus',
      chips:['DELL','16 PLUS','LAPTOP'], badges:['💻 Laptop','⌨️ Bàn phím số','✦ Dòng Plus'],
      specs:[['💻','Sản phẩm','Dell 16 Plus'],['🏢','Thương hiệu','Dell'],['🔎','Dòng máy','16 Plus'],['⌨️','Bàn phím','Có cụm phím số trong ảnh'],['🖥️','Thiết kế','Màn hình rộng'],['🏷️','Giá minh họa','24.990.000đ']]
    },
    {
      name:'HP OMEN Transcend RTX 5070', image:'assets/web/hp-omen-transcend-rtx-5070.jpg',
      title:['HP OMEN','TRANSCEND'], description:'Khám phá phong cách laptop gaming OMEN Transcend với bàn phím nhiều màu và tên cấu hình RTX 5070 trong catalog.',
      theme:'#ff9ac0', kicker:'PLAY BEYOND', heading:'Điểm nhấn của OMEN Transcend',
      chips:['RTX 5070','OMEN','HP'], badges:['🎮 Laptop gaming','⌨️ Bàn phím nhiều màu','⚡ RTX 5070'],
      specs:[['💻','Sản phẩm','HP OMEN Transcend'],['🏢','Thương hiệu','HP'],['🎮','Dòng máy','OMEN Transcend'],['⚡','Đồ họa','RTX 5070 theo tên catalog'],['⌨️','Thiết kế','Bàn phím nhiều màu trong ảnh'],['🏷️','Giá minh họa','46.990.000đ']]
    }
  ];
  const slides = configs.map(config => ({...config, product:products.find(p => p.name === config.name && p.localImage === config.image)})).filter(s => s.product);
  if (!slides.length) return;
  const img = $('.neo-float img');
  const dots = $('#neoDots');
  const progress = $('#neoProgress');
  const pauseButton = $('#neoPause');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0, timer = null, busy = false, visible = !('IntersectionObserver' in window), hovering = false, focusing = false, userPaused = false;
  // Load local catalog photos ahead of time so the photo and copy never refer to different products.
  const photos = slides.map(slide => new Promise(resolve => {
    const pre = new Image();
    pre.onload = () => resolve(true);
    pre.onerror = () => resolve(false);
    pre.src = getProductImage(slide.product, 560);
  }));
  slides.forEach((slide, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', `Xem ${slide.name}`);
    button.addEventListener('click', () => show(i, true));
    dots.appendChild(button);
  });
  function setText(selector, value) { $(selector).textContent = value; }
  function paint(i) {
    const slide = slides[i], product = slide.product;
    const accent = root.style;
    accent.setProperty('--neo-accent', slide.theme);
    const title = $('.neo-title');
    const suffix = document.createElement('span');
    suffix.className = 'neo-rain';
    suffix.textContent = slide.title[1];
    title.replaceChildren(document.createTextNode(slide.title[0] + ' '), suffix);
    setText('.neo-sub', slide.description);
    setText('.neo-price b', product.price);
    setText('.neo-spec-head span', slide.kicker);
    setText('.neo-spec-head h3', slide.heading);
    setText('.neo-spec-head p', `06 điểm nhấn của ${product.name}`);
    img.src = getProductImage(product, 560);
    img.alt = product.name;
    $('.neo-badges').querySelectorAll('li').forEach((badge, n) => { badge.textContent = slide.badges[n]; });
    $('.neo-stage').querySelectorAll('.neo-chip').forEach((chip, n) => { chip.textContent = slide.chips[n]; });
    $('.neo-specs').querySelectorAll('.neo-card').forEach((card, n) => {
      card.querySelector('i').textContent = slide.specs[n][0];
      card.querySelector('span').textContent = slide.specs[n][1];
      card.querySelector('b').textContent = slide.specs[n][2];
    });
    dots.querySelectorAll('button').forEach((button, n) => {
      button.setAttribute('aria-pressed', String(n === i));
      button.title = slides[n].name;
    });
    $('#neoBuy').setAttribute('aria-label', `Xem và mua ${product.name}`);
    $('#neoAdd').setAttribute('aria-label', `Thêm ${product.name} vào giỏ`);
    index = i;
  }
  function canPlay() { return !userPaused && !document.hidden && visible && !hovering && !focusing && !motion.matches && slides.length > 1; }
  function stop() {
    clearTimeout(timer); timer = null;
    progress.style.animation = 'none';
  }
  function schedule() {
    stop();
    if (!canPlay() || busy) return;
    // Restart visual countdown and the real timer together.
    void progress.offsetWidth;
    progress.style.animation = 'neoCountdown 10s linear forwards';
    timer = setTimeout(() => show((index + 1) % slides.length, false), 10000);
  }
  async function show(target, manual) {
    if (busy || target === index) { if (manual) schedule(); return; }
    stop(); busy = true;
    if (!await photos[target]) {
      busy = false;
      if (!manual) {
        const next = (target + 1) % slides.length;
        if (next !== index) { show(next, false); return; }
      }
      schedule(); return;
    }
    root.classList.add('neo-switching');
    const delay = motion.matches ? 0 : 380;
    setTimeout(() => {
      paint(target);
      if (manual) $('#neoAnnouncement').textContent = `Sản phẩm ${target + 1} trên ${slides.length}: ${slides[target].name}`;
      requestAnimationFrame(() => {
        root.classList.remove('neo-switching');
        busy = false;
        schedule();
      });
    }, delay);
  }
  $('#neoBuy').addEventListener('click', e => { e.stopPropagation(); openProduct(slides[index].product.id); });
  $('#neoAdd').addEventListener('click', e => { addToCart(slides[index].product.id, e); });
  $('#neoPrev').addEventListener('click', () => show((index - 1 + slides.length) % slides.length, true));
  $('#neoNext').addEventListener('click', () => show((index + 1) % slides.length, true));
  pauseButton.addEventListener('click', () => {
    userPaused = !userPaused;
    pauseButton.setAttribute('aria-label', userPaused ? 'Tiếp tục tự chuyển' : 'Tạm dừng tự chuyển');
    pauseButton.querySelector('span').textContent = userPaused ? 'Tiếp tục' : 'Tạm dừng';
    pauseButton.firstChild.textContent = userPaused ? '▶ ' : 'Ⅱ ';
    pauseButton.setAttribute('aria-pressed', String(userPaused));
    schedule();
  });
  root.addEventListener('mouseenter', () => { hovering = true; stop(); });
  root.addEventListener('mouseleave', () => { hovering = false; schedule(); });
  root.addEventListener('focusin', () => { focusing = true; stop(); });
  root.addEventListener('focusout', () => setTimeout(() => { focusing = root.contains(document.activeElement); schedule(); }, 0));
  document.addEventListener('visibilitychange', schedule);
  if (motion.addEventListener) motion.addEventListener('change', schedule);
  else if (motion.addListener) motion.addListener(schedule);
  if ('IntersectionObserver' in window) new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    schedule();
  }, {threshold:.15}).observe(root);
  paint(0);
  schedule();
})();
