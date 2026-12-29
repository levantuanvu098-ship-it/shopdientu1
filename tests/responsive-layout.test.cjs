const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'responsive.css'), 'utf8');
const js = fs.readFileSync(path.join(root, 'bai.js'), 'utf8');

test('responsive stylesheet loads after the legacy rules with a mobile viewport', () => {
  assert.match(html, /name="viewport" content="width=device-width, initial-scale=1/);
  assert.match(html, /bai\.css\?v=15"[\s\S]*responsive\.css\?v=24"/);
  assert.match(css, /html \{ overflow-x: clip; \}/);
  for (const width of [1100, 950, 768, 520, 360]) assert.match(css, new RegExp(`max-width: ${width}px`));
});

test('small screens keep search, browsing, checkout and purchase controls usable', () => {
  assert.match(css, /\.header-inner \.search-wrapper \{ order: 3; flex: 1 0 100%/);
  assert.match(css, /\.main-nav > \.container \{ overflow-x: auto/);
  assert.match(css, /#mbNav \{ display: flex/);
  assert.match(css, /\.checkout-grid,#page-checkout \.checkout-grid \{ grid-template-columns: minmax\(0,1fr\)/);
  assert.match(css, /\.product-grid,\.v24-res \.product-grid \{ grid-template-columns: minmax\(0,1fr\) !important/);
  assert.match(css, /\.lux-stick:not\(\.on\),#v24Buy:not\(\.show\),#stk:not\(\.show\) \{ visibility: hidden/);
  assert.match(css, /#page-track \.ship-header \.page-title \{ color: #fff !important/);
  assert.match(js, /document\.addEventListener\('click', e => \{/);
  assert.match(html, /onclick="guestLogin\(\)"/);
  assert.match(js, /typeof TI !== 'undefined' && TI\[p\.cat\]/);
});

test('phone layout has compact banners, spotlight and product cards', () => {
  assert.match(css, /#page-home \.hero-main \{ min-height: 0 !important; padding: 18px !important/);
  assert.match(css, /#page-home \.adc-s \{ min-height: 148px/);
  assert.match(css, /\.neo-stage \{ min-height: 0; height: 190px/);
  assert.match(css, /\.neo-specs \{ grid-template-columns: repeat\(2,minmax\(0,1fr\)\)/);
  assert.match(css, /\.product-card \.product-image img \{ object-fit: contain !important/);
  assert.match(css, /\.product-card \.pc-tags \{ display: none/);
});

test('phone-only density pass keeps category tiles and product purchase controls compact', () => {
  assert.match(css, /#allCats \.cc,#homeCats \.cc \{ min-height: 0; padding: 9px !important/);
  assert.match(css, /#page-product \.pbox \.pr \{ font-size: 1\.42rem/);
  assert.match(css, /#luxStick,#v24Buy \{ display: none !important/);
  assert.match(css, /#stk\.show \{ left: 8px; right: 8px; bottom:/);
  assert.match(css, /\.ft-grid \{ grid-template-columns: repeat\(2,minmax\(0,1fr\)\); gap: 16px 10px/);
  assert.match(css, /\.news \+ \.ft \{ padding-top: 30px/);
});

test('second density pass only changes phone-sized layouts', () => {
  assert.match(css, /@media \(max-width: 520px\) \{\n  #page-home \.adc-s \{ min-height: 112px/);
  assert.match(css, /#page-home \.hero-video-frame \{ height: 135px; aspect-ratio: auto/);
  assert.match(css, /#homeCats \.ccx-th,#homeCats \.ccx-go,#homeCats \.ccx-hot \{ display: none/);
  assert.match(css, /\.neo-stage \{ height: 135px; padding: 5px/);
  assert.match(css, /\.product-grid \.product-image \{ height: 98px; max-height: 98px/);
  assert.match(css, /#page-product \.mainimg \{ height: 205px; max-height: 205px/);
});

test('phone product listings use four narrow columns without changing tablet layouts', () => {
  assert.match(css, /@media \(max-width: 520px\) \{\n  \.product-grid,\.v24-res \.product-grid \{\n    grid-template-columns: repeat\(4,minmax\(0,1fr\)\) !important/);
  assert.match(css, /\.product-grid \.product-card \.p-actions \.add-cart \{ width: 100%; min-height: 29px/);
  assert.match(css, /\.product-grid \.product-card \.p-actions \.cart-add \{ position: absolute/);
  assert.match(css, /\.product-grid \.product-card \.product-title \{ min-height: 2\.5em; max-height: 2\.5em/);
});

test('phone category toolbar and brand directory use dedicated compact layouts', () => {
  assert.match(css, /\.v24-cat \.v24-tb \{\n    display: grid; grid-template-columns: minmax\(0,1fr\) auto/);
  assert.match(css, /\.v24-cat \.v24-sort \{ grid-column: 1 \/ -1; grid-row: 2/);
  assert.match(css, /#brandList \{\n    grid-template-columns: repeat\(5,minmax\(0,1fr\)\) !important/);
  assert.match(css, /#brandList \.cc \.img-fallback \{ width: clamp\(26px,8vw,34px\)/);
  assert.match(js, /brandInitial=i\.closest\('#brandList'\)/);
});

test('home explore categories fit four phone tiles in one row', () => {
  assert.match(css, /@media \(max-width: 520px\) \{\n  #homeCats \{ grid-template-columns: repeat\(4,minmax\(0,1fr\)\)/);
  assert.match(css, /#homeCats \.cc \{ display: flex; flex-direction: column; min-width: 0; min-height: 103px/);
  assert.match(css, /#homeCats \.cc h3 \{ margin: 0; font-size: clamp\(9px,2\.55vw,11px\)/);
  assert.match(css, /#homeCats \.ccx-n \{ font-size: clamp\(7px,2vw,9px\); white-space: nowrap/);
});

test('phone home skips the hero and video while header controls retain visible icons', () => {
  assert.match(css, /@media \(max-width: 520px\) \{\n  #page-home > \.hero-grid \{ display: none; \}/);
  assert.match(css, /#openL::before,#openCart::before \{ content: ''; display: block; width: 20px; height: 20px/);
  assert.match(css, /#openCart::before \{\n    -webkit-mask: url/);
  assert.match(css, /#openL::before \{\n    -webkit-mask: url/);
});

test('search bar omits microphone controls and Ctrl K badge while retaining search', () => {
  assert.match(html, /<input id="si"[^>]*><button>Tìm<\/button>/);
  assert.match(html, /bai\.js\?v=50/);
  assert.doesNotMatch(js, /className:'pk-mic'|m\.id='micB'|k\.textContent='Ctrl K'/);
  assert.match(js, /si\.focus\(\)/);
  assert.match(js, /\$\('#si'\)\.placeholder='Tìm sản phẩm, thương hiệu\.\.\.'/);
  assert.doesNotMatch(js, /nhấn \/ để tìm nhanh|createElement\('kbd'\)|k\.textContent='\/'/);
});

test('the six supplied product ads play as a looping video in the desktop hero', () => {
  assert.match(html, /id="heroAdVideo" controls muted loop playsinline/);
  assert.match(html, /<source src="assets\/hero-ad\.mp4\?v=4" type="video\/mp4">/);
  assert.match(css, /#page-home > \.hero-grid \{ display: none; \}/);
  assert.ok(fs.statSync(path.join(root, 'assets/hero-ad.mp4')).size > 100_000);
  assert.ok(fs.existsSync(path.join(root, 'assets/hero-ad-poster.jpg')));
  const build = fs.readFileSync(path.join(root, 'scripts/build-ad-video.py'), 'utf8');
  assert.match(build, /SECONDS = 720, 1280, 30, 36/);
  assert.match(build, /if local < 4\.75/);
  assert.match(build, /GaussianBlur\(old/);
  assert.match(build, /getPerspectiveTransform/);
  for (const name of ['asus-tuf', 'rtx-3050', 'iphone-17-pro', 'rtx-4090', 'msi-x870', 'asrock-gpu']) {
    assert.ok(fs.existsSync(path.join(root, `assets/ad-source/${name}.jpg`)));
  }
});

test('home category cards use ad-inspired tones and reliable vector icons without disturbing phone grid', () => {
  assert.match(html, /responsive\.css\?v=24/);
  for (const category of ['phone', 'laptop', 'component', 'audio']) {
    assert.match(css, new RegExp(`#homeCats \\.cc\\[data-route="${category}"\\] \\{ --cat-icon: url`));
  }
  assert.match(css, /#homeCats \.cc:nth-child\(4\) \{ --cat-rgb:/);
  assert.match(css, /#homeCats \.ccx-hot::before \{ content: ''; display: inline-block/);
  assert.match(css, /#homeCats \.cc h3 \{ color: #162238/);
  assert.match(css, /#homeCats \.cc::before \{ content: ''; position: absolute/);
});

test('home category mini-stages show catalog cutouts on larger screens without breaking phone density', () => {
  assert.match(html, /responsive\.css\?v=24/);
  assert.match(html, /bai\.js\?v=50/);
  assert.match(js, /class="cat-stage"/);
  assert.match(css, /#homeCats \.cat-stage \{ position: absolute/);
  assert.match(css, /#homeCats \.cc \{\s*height: 342px; min-height: 342px/);
  assert.match(css, /@media \(max-width: 520px\) \{\s*#homeCats \.cat-stage \{ display: none; \}/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\) \{\s*#homeCats \.cat-hero-img \{ animation: none !important/);
  for (const category of ['phone', 'laptop', 'component', 'audio']) {
    assert.ok(fs.statSync(path.join(root, `assets/category-showcase/${category}.webp`)).size > 5000);
  }
});

test('home category detail chips and stage grid stay off the four-column phone cards', () => {
  assert.match(html, /responsive\.css\?v=24/);
  assert.match(html, /bai\.js\?v=50/);
  assert.match(js, /var categoryDetails=\{phone:\['Smartphone','Tablet'\]/);
  assert.match(js, /c\.querySelector\('p'\)\.after\(detail\)/);
  assert.match(css, /#homeCats \.cat-stage::before \{ content: ''; position: absolute/);
  assert.match(css, /#homeCats \.cat-details span \{ padding: 5px 9px/);
  assert.match(css, /@media \(max-width: 520px\) \{\s*#homeCats \.cat-details \{ display: none; \}/);
});

test('category advertisement uses all supplied scenes in the title-side slot', () => {
  const promo = fs.readFileSync(path.join(root, 'category-promo.js'), 'utf8');
  assert.match(html, /responsive\.css\?v=24/);
  assert.match(html, /category-promo\.js\?v=4" defer/);
  assert.match(promo, /\['monitor',0\],\['phone',8\],\['laptop',5\],\['component',4\],\['audio',7\]/);
  assert.match(promo, /page\.classList\.add\('v24-promo-page'\)/);
  assert.match(html, /bai\.js\?v=50/);
  assert.match(fs.readFileSync(path.join(root, 'bai.js'), 'utf8'), /k === 'phone' \? 'Điện thoại' : k === 'audio' \? 'Âm thanh' : cats\[k\]\[1\]/);
  assert.match(promo, /title\.insertAdjacentElement\('afterend', banner\)/);
  assert.match(promo, /setInterval\(advance, 6000\)/);
  assert.match(promo, /prefers-reduced-motion: reduce/);
  assert.match(css, /.v24-promo-page \.v24-promo \{ position: absolute; top: 0; left: 255px; right: 0; height: 155px/);
  assert.match(css, /.v24-promo-page \.v24-promo-layer\.is-leaving \{ opacity: 0; transform: translateX\(-36px\) scale\(1\.06\); filter: blur\(14px\)/);
  assert.match(css, /@media \(max-width: 950px\) \{\s*.v24-promo-page \.v24-promo \{ position: relative/);
  const images = fs.readdirSync(path.join(root, 'assets/category-promo')).filter(n => /^\d\d\.webp$/.test(n));
  assert.equal(images.length, 11);
  for (const file of images) assert.ok(fs.statSync(path.join(root, 'assets/category-promo', file)).size > 10_000);
});

test('category showcase auto-rotates without numeric count, progress meter or pause control', () => {
  const promo = fs.readFileSync(path.join(root, 'category-promo.js'), 'utf8');
  assert.match(promo, /setInterval\(advance, 6000\)/);
  assert.doesNotMatch(promo, /v24-promo-count|v24-promo-toggle|v24-promo-progress|restartProgress/);
  assert.doesNotMatch(css, /\.v24-promo-page \.v24-promo-count|\.v24-promo-page \.v24-promo-toggle|\.v24-promo-page \.v24-promo-progress/);
  assert.match(promo, /!reduced/);
});


test('featured product hero plays the supplied-image edit without hiding its heading', () => {
  assert.match(html, /id="featuredEditVideo"[^>]*poster="assets\/featured-edit-poster\.jpg\?v=2"/);
  assert.match(html, /src="assets\/featured-edit\.mp4\?v=2" type="video\/mp4"/);
  assert.match(html, /featured-video\.js\?v=2/);
  assert.match(css, /#page-promotions \.featured-video-frame/);
  assert.match(css, /prefers-reduced-motion: reduce/);
  const player = fs.readFileSync(path.join(root, 'featured-video.js'), 'utf8');
  assert.match(player, /page\.classList\.contains\('active'\)/);
  assert.match(player, /motion\.matches/);
  assert.ok(fs.statSync(path.join(root, 'assets/featured-edit.mp4')).size > 100_000);
  assert.equal(fs.readdirSync(path.join(root, 'assets/featured-source')).filter(f => f.endsWith('.jpg')).length, 9);
  const edit = fs.readFileSync(path.join(root, 'scripts/build-featured-video.py'), 'utf8');
  assert.doesNotMatch(edit, /cv2\.putText|COLLECTION/);
  assert.match(edit, /def transition\(/);
  assert.match(edit, /planes = \[/);
});


test('galaxy palette loads after the existing responsive layout', () => {
  const palette = fs.readFileSync(path.join(root, 'galaxy-theme.css'), 'utf8');
  assert.match(html, /<html lang="vi" data-theme="dark">/);
  assert.match(html, /name="color-scheme" content="dark"/);
  assert.match(html, /name="theme-color" content="#090b25"/);
  assert.match(html, /responsive\.css\?v=24"[\s\S]*galaxy-theme\.css\?v=27"/);
  assert.match(js, /document\.documentElement\.dataset\.theme='dark'/);
  assert.match(palette, /--bg: #090b25; --card: #151934/);
  assert.match(palette, /--p: #72dafa; --pd: #5535ab;[\s\S]*?--acc: #ffb35f; --burnt: #ff6fae/);
  assert.match(palette, /#homeCats \.cc:nth-child\(4\)/);
  assert.match(palette, /@keyframes galaxyAurora[\s\S]*hue-rotate\(55deg\)/);
  assert.match(palette, /body::after \{[\s\S]*?galaxyAurora 32s/);
  assert.doesNotMatch(palette, /background-image: url\('assets\/flow-ribbons\.svg'\), url\('assets\/flow-ribbons\.svg'\)/);
  assert.match(palette, /linear-gradient\(125deg,#15112f,#1b2855 30%,#172f59 52%,#352254 75%,#311c44\)/);
  assert.match(palette, /prefers-reduced-motion: reduce[\s\S]*body::after \{ animation: none !important/);
});


test('galaxy mist animates behind content while card artwork stays independent', () => {
  const theme = fs.readFileSync(path.join(root, 'galaxy-theme.css'), 'utf8');
  const ribbons = fs.readFileSync(path.join(root, 'assets/flow-ribbons.svg'), 'utf8');
  assert.match(theme, /body::before \{[\s\S]*?animation: galaxyMist 38s/);
  assert.doesNotMatch(theme, /body::before \{[^}]*flow-ribbons\.svg/);
  assert.match(theme, /\.hero-main::before \{[\s\S]*?flow-ribbons\.svg/);
  assert.match(theme, /@keyframes galaxyMist/);
  assert.match(theme, /@keyframes flowRibbons/);
  assert.match(theme, /prefers-reduced-motion: reduce/);
  assert.match(ribbons, /<svg[\s\S]*<linearGradient[\s\S]*<path/);
});


test('desktop category suggestions use a legible frosted panel over the galaxy', () => {
  const theme = fs.readFileSync(path.join(root, 'galaxy-theme.css'), 'utf8');
  assert.match(js, /mega\.innerHTML = `<div class="container mg">/);
  assert.match(theme, /#mega \{[\s\S]*background: rgba\(13, 17, 46, \.76\) !important;[\s\S]*backdrop-filter: blur\(18px\)/);
  assert.match(theme, /#mega \.mg-p \.fl-card \{[\s\S]*background: rgba\(24, 29, 67, \.68\) !important/);
  assert.match(theme, /prefers-reduced-transparency: reduce/);
  assert.match(fs.readFileSync(path.join(root, 'bai.css'), 'utf8'), /@media\(max-width:1024px\)\{ #mega \{ display:none !important; \} \}/);
});


test('galaxy backdrop uses three independent depth planes with reduced-motion fallback', () => {
  const theme = fs.readFileSync(path.join(root, 'galaxy-theme.css'), 'utf8');
  assert.match(html, /<div id="bgfx"><i><\/i><i><\/i><i><\/i><\/div>/);
  assert.match(theme, /#bgfx \{[\s\S]*display: block !important;[\s\S]*perspective: 900px/);
  for (const key of ['galaxyFar', 'galaxyNebula', 'galaxyNear']) {
    assert.match(theme, new RegExp(`@keyframes ${key} \{`));
  }
  assert.match(theme, /prefers-reduced-motion: reduce\) \{\n  html\[data-theme="dark"\] #bgfx i \{ animation: none !important/);
});


test('editorial font system uses locally hosted Vietnamese-capable faces', () => {
  const theme = fs.readFileSync(path.join(root, 'galaxy-theme.css'), 'utf8');
  assert.doesNotMatch(html, /fonts\.googleapis\.com/);
  assert.match(theme, /--fb: "Be Vietnam Pro"/);
  assert.match(theme, /--fe: "Fraunces"/);
  assert.match(theme, /font-family: var\(--fe\) !important/);
  for (const family of ['be-vietnam-pro', 'fraunces']) {
    assert.ok(fs.statSync(path.join(root, `assets/fonts/${family}-OFL.txt`)).size > 1000);
    for (const subset of ['latin', 'vietnamese']) {
      const name = `${family}-${subset}-${family === 'fraunces' ? 600 : 400}-normal.woff2`;
      assert.ok(fs.statSync(path.join(root, 'assets/fonts', name)).size > 5000);
      assert.match(theme, new RegExp(name));
    }
  }
});


test('floating gift wheel and chat assistant are removed without affecting shopping', () => {
  const legacy = fs.readFileSync(path.join(root, 'bai.html'), 'utf8');
  for (const page of [html, legacy]) {
    assert.doesNotMatch(page, /id="(?:aiChatBtn|aiChatBox|wheelBtn|wheelM|spinBtn)"/);
    assert.match(page, /id="cartDrawer"/);
  }
  assert.doesNotMatch(js, /aiChatBtn|aiChatBox|sendAiMessage|wheelBtn|wheelM|spinBtn|LUCKY100/);
  assert.match(js, /document\.getElementById\('mbCart'\)\.onclick/);
});


test('header logo and category trigger use galaxy violet accents at every width', () => {
  const theme = fs.readFileSync(path.join(root, 'galaxy-theme.css'), 'utf8');
  assert.match(theme, /\.main-header \.logo-icon \{[\s\S]*linear-gradient\(145deg,#5540a7 0%,#7754bb 52%,#a757a8 100%\) !important/);
  assert.match(theme, /\.main-nav \.nav-all \{[\s\S]*linear-gradient\(110deg,#49368e 0%,#6850aa 52%,#874b94 100%\) !important/);
  assert.match(theme, /\.main-nav \.nav-all:hover/);
  assert.match(html, /class="nav-all" data-route="categories"/);
});


test('brand, service and header action pictograms use the licensed vector sprite', () => {
  const icons = fs.readFileSync(path.join(root, 'assets/ui-icons.svg'), 'utf8');
  const theme = fs.readFileSync(path.join(root, 'galaxy-theme.css'), 'utf8');
  assert.ok(fs.statSync(path.join(root, 'assets/ui-icons-LICENSE.txt')).size > 1000);
  for (const symbol of ['zap','truck','badge-check','rotate-ccw','credit-card','bell','coins','ticket','heart','shopping-cart','user-round','search']) {
    assert.match(icons, new RegExp(`<symbol id="${symbol}"`));
  }
  assert.match(html, /<div class="logo-icon"><svg class="ui-icon"[\s\S]*?ui-icons\.svg#zap/);
  assert.match(html, /<div class="perk"><i aria-hidden="true"><svg class="ui-icon"/);
  assert.match(js, /ui-icons\.svg#bell/);
  assert.match(js, /openL\.querySelector\('\.login-label'\)\.textContent/);
  assert.match(theme, /#openCart::before,#openL::before \{ content: none !important/);
  assert.match(theme, /\.main-header \.header-actions \.pk-btn,[\s\S]*\.main-header \.header-actions #openWish \{ display: none !important/);
});


test('route changes crossfade synchronously and respect reduced motion', () => {
  const theme = fs.readFileSync(path.join(root, 'galaxy-theme.css'), 'utf8');
  assert.match(js, /const destination = document\.getElementById\('page-' \+ r\) \|\| \$\('page-home'\)/);
  assert.match(js, /current\.classList\.add\('route-leaving'\)/);
  assert.match(js, /current\.setAttribute\('inert', ''\)/);
  assert.match(js, /current\.setAttribute\('aria-hidden', 'true'\)/);
  assert.match(js, /destination\.classList\.add\('active'\)/);
  assert.match(js, /routeTransitionTimer = setTimeout/);
  assert.match(js, /stage\.classList\.add\('route-switching'\)/);
  assert.match(js, /prefers-reduced-motion: reduce/);
  assert.match(theme, /#main \.page-view\.route-leaving \{/);
  assert.match(theme, /#main \.page-view\.active\.route-entering \{/);
  assert.match(theme, /@keyframes routeOut/);
  assert.match(theme, /@keyframes routeIn/);
  assert.match(theme, /@keyframes routeVeil/);
  assert.match(theme, /backdrop-filter: blur\(12px\) saturate\(1\.16\)/);
  assert.match(theme, /backdrop-filter: blur\(7px\) saturate\(1\.12\)/);
  assert.match(theme, /#main\.route-switching::before \{/);
  assert.match(theme, /prefers-reduced-motion: reduce\) \{\n  html\[data-theme="dark"\] #main\.route-switching::before/);
  assert.match(theme, /#main \.page-view\.route-leaving \{ display: none !important; animation: none !important/);
});


test('destination-specific transitions replace the old click ripple', () => {
  const theme = fs.readFileSync(path.join(root, 'galaxy-theme.css'), 'utf8');
  const legacy = fs.readFileSync(path.join(root, 'bai.css'), 'utf8');
  for (const style of ['home', 'catalog', 'detail', 'feature', 'utility']) {
    assert.match(theme, new RegExp(`data-route-style="${style}"`));
    assert.match(theme, new RegExp(`@keyframes route${style.charAt(0).toUpperCase()+style.slice(1)}In`));
  }
  assert.match(js, /stage\.dataset\.routeStyle = page === 'home'/);
  assert.doesNotMatch(js, /className = 'ripple'|className='rip'|classList\.add\('rp'\)/);
  assert.doesNotMatch(legacy, /\.add-cart:active,\.hero-btn:active|\.ripple \{|\.rip\{/);
});


test('category mastheads share one layout with distinct accessible accents', () => {
  const theme = fs.readFileSync(path.join(root, 'galaxy-theme.css'), 'utf8');
  for (const route of ['phone', 'laptop', 'component', 'audio', 'monitor']) {
    assert.match(theme, new RegExp(`#page-${route}\\s*\\{ --category-accent:`));
  }
  assert.match(theme, /\.v24-cat\.v24-promo-page > \.page-title \{/);
  assert.match(theme, /\.v24-cat\.v24-promo-page \.v24-promo \{/);
  assert.match(theme, /@media \(max-width: 520px\) \{[\s\S]*?phone layout remains compact/);
});


test('shopping surfaces keep products legible without duplicated fly or blur effects', () => {
  const theme = fs.readFileSync(path.join(root, 'galaxy-theme.css'), 'utf8');
  assert.match(theme, /\.product-card \.product-image img \{[\s\S]*?animation: none !important/);
  assert.match(theme, /\.product-card:focus-within \{[\s\S]*?border-color:/);
  assert.match(theme, /#page-product \.pbox/);
  assert.match(theme, /@media \(max-width: 520px\) \{[\s\S]*?four-up grid/);
  assert.doesNotMatch(js, /flyToCart\(|className = 'fly'/);
  assert.doesNotMatch(js, /var SEL='\.product-card,/);
  assert.match(js, /function addToCart\(/);
});


test('demo shopping makes its limits explicit without invented rating or order confirmation', () => {
  const shipping = fs.readFileSync(path.join(root, 'shipping.js'), 'utf8');
  assert.match(html, /role="note">Bản giới thiệu giao diện/);
  assert.match(html, /Mô phỏng thanh toán/);
  assert.match(html, /Tạo đơn thử \(không gửi\)/);
  assert.match(html, /name="payment" value="bank" disabled/);
  assert.match(html, /name="payment" value="momo" disabled/);
  assert.match(js, /Đã tạo đơn thử/);
  assert.match(js, /Tồn kho chưa được xác minh/);
  assert.doesNotMatch(js, /trk\('Purchase'/);
  assert.doesNotMatch(js, /aggregateRating:|availability: 'https:\/\/schema.org\/InStock'/);
  assert.match(shipping, /ĐƠN THỬ TRÊN TRÌNH DUYỆT/);
});


test('product gallery replaces speculative widgets with a focused accessible lightbox', () => {
  const theme = fs.readFileSync(path.join(root, 'galaxy-theme.css'), 'utf8');
  assert.match(js, /gallery-guide/);
  assert.match(js, /aria-current/);
  assert.match(js, /aria-modal','true'/);
  assert.match(js, /touchend/);
  assert.match(js, /closeGallery\(\)/);
  assert.doesNotMatch(js, /id="pkEta"|id="pkAl"|id="pkGb"/);
  assert.match(theme, /#page-product \.zoomwrap::after/);
  assert.match(theme, /#pkLb2 \{ z-index: 13000/);
});


test('home discovery reports real catalog counts without invented testimonials', () => {
  const theme = fs.readFileSync(path.join(root, 'galaxy-theme.css'), 'utf8');
  assert.match(html, /id="browseStatus" role="status" aria-live="polite"/);
  assert.doesNotMatch(html, /class="cnt-sec"|class="testiS"/);
  assert.match(js, /document\.getElementById\('browseStatus'\)\.textContent/);
  assert.match(js, /Math\.min\(end,filteredProducts\.length\)/);
  assert.match(js, /btn\.setAttribute\('aria-pressed'/);
  assert.match(js, /saleFilter\.disabled = true/);
  assert.match(theme, /#page-home \.browse-status/);
});


test('category headers use real catalog counts with compact phone fallback', () => {
  const theme = fs.readFileSync(path.join(root, 'galaxy-theme.css'), 'utf8');
  assert.match(js, /category-facts/);
  assert.match(js, /brand-facts/);
  assert.match(js, /all\.length\+' mẫu · '\+brands\.length/);
  assert.match(theme, /\.page-title \.category-facts/);
  assert.match(theme, /@media \(max-width: 520px\) \{[\s\S]*?\.page-title \.category-facts \{ display: none;/);
  assert.match(theme, /#page-home \.perk \{/);
  assert.match(theme, /#page-product \.pd-total \{ box-shadow: inset 3px 0/);
});


test('desktop brand filters stick while product results scroll without trapping body overflow', () => {
  const theme = fs.readFileSync(path.join(root, 'galaxy-theme.css'), 'utf8');
  assert.match(theme, /@supports \(overflow: clip\) \{[\s\S]*?body \{ overflow-x: clip; \}/);
  assert.match(theme, /@media \(min-width: 901px\) \{[\s\S]*?\.v24-cat \.v24-side \{ position: sticky;/);
  const legacy = fs.readFileSync(path.join(root, 'bai.css'), 'utf8');
  assert.match(legacy, /@media\(max-width:900px\)[\s\S]*?\.v24-side\{display:none;position:static/);
});


test('all category entry points use matching outlined vector pictograms', () => {
  const sprite = fs.readFileSync(path.join(root, 'assets/ui-icons.svg'), 'utf8');
  const theme = fs.readFileSync(path.join(root, 'galaxy-theme.css'), 'utf8');
  for (const icon of ['smartphone','laptop','cpu','headphones','monitor']) {
    assert.match(sprite, new RegExp(`<symbol id="${icon}"`));
  }
  assert.match(js, /const CATEGORY_ICON =/);
  assert.match(js, /const categoryIcon = k =>/);
  assert.match(js, /<span class="category-heading">\$\{categoryIcon\(k\)\}/);
  assert.match(js, /<div class="cc-i">\$\{categoryIcon\(k\)\}<\/div>/);
  assert.match(js, /<button data-c="\$\{k\}">\$\{categoryIcon\(k\)\}/);
  assert.match(theme, /\.category-icon \{/);
  assert.match(theme, /#homeCats \.cc\[data-route="audio"\] \.cc-i::before \{ content: none !important/);
  assert.doesNotMatch(js, /<h1 class="page-title">\$\{cats\[k\]\[0\]\}/);
});


test('page shows a vertical native scrollbar instead of floating scroll-to-top buttons', () => {
  const theme = fs.readFileSync(path.join(root, 'galaxy-theme.css'), 'utf8');
  assert.doesNotMatch(html, /id="toTop"|id="luxTop"/);
  assert.doesNotMatch(fs.readFileSync(path.join(root, 'bai.html'), 'utf8'), /id="toTop"|id="luxTop"/);
  assert.doesNotMatch(fs.readFileSync(path.join(root, 'bai.css'), 'utf8'), /html,\r?\nbody,\r?\n#cartDrawer/);
  assert.doesNotMatch(js, /getElementById\('toTop'\)|tb\.id='topB'|\$\('#luxTop'\)/);
  assert.match(theme, /html \{ scrollbar-width: auto; scrollbar-color: auto; \}/);
  assert.match(theme, /repeating-linear-gradient\(155deg/);
  assert.match(theme, /background-clip: padding-box/);
  assert.match(theme, /@supports \(-moz-appearance: none\)/);
  assert.match(theme, /html::-webkit-scrollbar,body::-webkit-scrollbar \{\n  display: block;/);
  assert.match(theme, /html::-webkit-scrollbar-thumb,body::-webkit-scrollbar-thumb \{/);
});


test('active login modal hides only the outer page scrollbar', () => {
  const theme = fs.readFileSync(path.join(root, 'galaxy-theme.css'), 'utf8');
  assert.match(theme, /html:has\(#ov\.active\) \{\n  overflow-y: hidden;/);
  assert.match(theme, /scrollbar-gutter: stable/);
  assert.match(theme, /@media \(max-width: 820px\) \{\n  html:has\(#ov\.active\) \{ scrollbar-gutter: auto/);
  assert.doesNotMatch(theme, /\.modal\.auth \.au-r \{[^}]*overflow-y: hidden/);
});


test('cinematic galaxy wallpaper runs behind glass navigation with a still fallback', () => {
  const theme = fs.readFileSync(path.join(root, 'galaxy-theme.css'), 'utf8');
  const motion = fs.readFileSync(path.join(root, 'galaxy-motion.js'), 'utf8');
  const builder = fs.readFileSync(path.join(root, 'scripts/build-galaxy-motion.py'), 'utf8');
  assert.match(html, /id="galaxyFilm" aria-hidden="true"/);
  assert.match(html, /id="galaxyMotionVideo" muted loop playsinline preload="none"/);
  assert.match(html, /assets\/galaxy-motion\.mp4/);
  assert.match(html, /galaxy-motion\.js\?v=3/);
  assert.ok(fs.statSync(path.join(root, 'assets/galaxy-motion.mp4')).size > 100_000);
  assert.ok(fs.existsSync(path.join(root, 'assets/galaxy-motion-poster.jpg')));
  assert.match(builder, /W, H, FPS, HOLD, TRANSITION = 960, 540, 15, 3\.0, 1\.0/);
  assert.match(builder, /SCENE = round\(FPS \* \(HOLD \+ TRANSITION\)\)/);
  for (const file of ['painted-glyphs.jpg','lavender-fold.jpg','lime-sculpture.jpg','midnight-blue-arc.jpg','rose-coil.jpg','violet-loop.jpg','aqua-coil.jpg','cyan-wave.jpg','chromatic-coil.jpg']) assert.ok(fs.existsSync(path.join(root, 'assets/galaxy-source', file)));
  assert.match(theme, /#galaxyFilm video \{/);
  assert.match(theme, /\.main-header \{\n  background: rgba\(11,14,38,\.53\) !important/);
  assert.match(motion, /prefers-reduced-motion: reduce/);
  assert.match(theme, /#galaxyFilm video\[hidden\] \{ display: none !important/);
  assert.match(builder, /outgoing = frame\(index, local, sources\)/);
  assert.match(builder, /incoming = frame\(\(index\+1\) % len\(sources\), local-duration, sources\)/);
  assert.match(motion, /document\.addEventListener\('visibilitychange', update\)/);
});


test('first guest visit opens login before the storefront without trapping shoppers', () => {
  assert.match(js, /let showWelcomeLogin = true/);
  assert.match(js, /showWelcomeLogin = !JSON\.parse\(localStorage\.getItem\('tm_user'\) \|\| 'null'\)\?\.u/);
  assert.match(js, /if \(showWelcomeLogin\) \{\r?\n  document\.getElementById\('splash'\)\.style\.display = 'none';\r?\n  ov\.classList\.add\('active'\)/);
  assert.match(js, /function guestLogin\(\) \{ doLogin/);
  assert.match(js, /closeM\.onclick = \(\) => ov\.classList\.remove\('active'\)/);
  assert.doesNotMatch(js, /else if \(!cart\.length && !utm\.src && !utm\.ref\) setTimeout/);
});


test('abstract film is confined to the masthead and restores the galaxy below', () => {
  const theme = fs.readFileSync(path.join(root, 'galaxy-theme.css'), 'utf8');
  const motion = fs.readFileSync(path.join(root, 'galaxy-motion.js'), 'utf8');
  assert.match(theme, /#galaxyFilm \{\n  position: absolute; inset: 0 0 auto; z-index: 0;/);
  assert.match(theme, /height: var\(--masthead-film-height, 200px\)/);
  assert.match(motion, /nav\.getBoundingClientRect\(\)\.bottom \+ window\.scrollY/);
  assert.match(motion, /window\.addEventListener\('resize', fitMasthead/);
  assert.doesNotMatch(theme, /body::after \{ z-index: -3; opacity: \.25; \}/);
  assert.doesNotMatch(theme, /#bgfx \{ opacity: \.35; \}/);
});


test('masthead film keeps its saturated detail visible without changing page wallpaper', () => {
  const theme = fs.readFileSync(path.join(root, 'galaxy-theme.css'), 'utf8');
  assert.match(theme, /#galaxyFilm video \{[\s\S]*?opacity: \.94; filter: saturate\(1\.36\) contrast\(1\.12\)/);
  assert.match(theme, /\.main-header \{\n  background: rgba\(11,14,38,\.53\) !important;\n  -webkit-backdrop-filter: blur\(7px\)/);
  assert.match(theme, /\.main-nav \{\n  background: rgba\(14,17,44,\.58\) !important/);
  assert.match(theme, /@media \(max-width: 520px\) \{\n  html\[data-theme="dark"\] #galaxyFilm video \{ opacity: \.86;/);
  assert.match(theme, /body::after \{\n  content: ''; position: fixed; z-index: -2;/);
});


test('masthead motion holds each of nine unique images for three seconds with slower camera travel', () => {
  const builder = fs.readFileSync(path.join(root, 'scripts/build-galaxy-motion.py'), 'utf8');
  const theme = fs.readFileSync(path.join(root, 'galaxy-theme.css'), 'utf8');
  assert.match(builder, /HOLD, TRANSITION = 960, 540, 15, 3\.0, 1\.0/);
  assert.match(builder, /transition = TRANSITION/);
  assert.match(builder, /\.035 \* math\.sin\(phase \* math\.pi \* \.9/);
  assert.match(builder, /RANGES = \[\(\.43,\.50\),\(\.31,\.39\)/);
  assert.match(html, /galaxy-motion\.mp4\?v=2/);
  assert.match(html, /galaxy-motion-poster\.jpg\?v=2/);
  assert.match(theme, /galaxy-motion-poster\.jpg\?v=2/);
});


test('welcome backdrop gains masked abstract edge details without obscuring the form', () => {
  const theme = fs.readFileSync(path.join(root, 'galaxy-theme.css'), 'utf8');
  assert.match(theme, /#ov::before \{\n  top: -9%; left: -8%;\n  background-image: url\('assets\/galaxy-source\/lavender-fold\.jpg'\)/);
  assert.match(theme, /#ov::after \{[\s\S]*?background-image: url\('assets\/galaxy-source\/cyan-wave\.jpg'\)/);
  assert.match(theme, /mask-image: radial-gradient\(ellipse 78% 80% at 14% 49%/);
  assert.match(theme, /@media \(prefers-reduced-motion: reduce\) \{\n  html\[data-theme="dark"\] #ov::before/);
  assert.match(theme, /#ov::after \{ opacity: \.12; width: 55vw;/);
});


test('unauthenticated page clicks open login before storefront handlers run', () => {
  assert.match(js, /document\.addEventListener\('click', e => \{\r?\n  if \(isLoggedIn \|\| !showWelcomeLogin \|\| ov\.contains\(e\.target\)\) return;/);
  assert.match(js, /e\.preventDefault\(\);\r?\n  e\.stopImmediatePropagation\(\);\r?\n  ov\.classList\.add\('active'\);\r?\n  auGo\('pLogin'\);\r?\n\}, true\)/);
  assert.match(js, /showWelcomeLogin = false; ov\.classList\.remove\('active'\)/);
  assert.match(js, /function logout\(\) \{ isLoggedIn = false; showWelcomeLogin = true;/);
  assert.match(js, /if \(e\.target === ov && !isLoggedIn\) auGo\('pLogin'\)/);
});


test('conservative lite mode spares weak devices without disabling shopping or motion on capable devices', () => {
  const theme = fs.readFileSync(path.join(root, 'galaxy-theme.css'), 'utf8');
  const film = fs.readFileSync(path.join(root, 'galaxy-motion.js'), 'utf8');
  const featured = fs.readFileSync(path.join(root, 'featured-video.js'), 'utf8');
  assert.match(html, /n\.deviceMemory,h=n\.hardwareConcurrency/);
  assert.match(html, /m&&h&&m<=4&&h<=4/);
  assert.match(html, /c&&c\.saveData/);
  assert.match(html, /classList\.add\('lite-mode'\)/);
  assert.match(theme, /\.lite-mode\[data-theme="dark"\] body::after \{[\s\S]*?galaxyLiteDrift 48s/);
  assert.match(theme, /\.lite-mode\[data-theme="dark"\] #galaxyFilm video,[\s\S]*?#featuredEditVideo \{ display: none !important/);
  assert.match(film, /new IntersectionObserver\(entries =>/);
  assert.match(film, /still \|\| document\.hidden \|\| !visible/);
  assert.match(featured, /!document\.documentElement\.classList\.contains\('lite-mode'\)/);
  assert.match(js, /document\.documentElement\.classList\.contains\('lite-mode'\) \|\| document\.hidden/);
  assert.match(html, /id="heroAdVideo" controls muted loop playsinline preload="none"/);
  assert.match(html, /id="adcBgVideo" muted loop playsinline preload="none"/);
  assert.doesNotMatch(html, /preload="metadata"|muted autoplay loop playsinline/);
});


test('referral and newsletter cards share the same centered footprint', () => {
  const legacy = fs.readFileSync(path.join(root, 'bai.css'), 'utf8');
  const secondary = fs.readFileSync(path.join(root, 'bai.html'), 'utf8');
  for (const page of [html, secondary]) {
    assert.match(page, /<section class="container ref">/);
    assert.match(page, /<section class="container news">/);
    assert.match(page, /bai\.css\?v=15/);
  }
  assert.match(legacy, /\.ref\.container,\.news\.container \{ min-height: 116px; padding-inline: 22px; \}/);
  assert.match(legacy, /@media \(max-width: 768px\) \{\n  \.ref\.container,\.news\.container \{ min-height: 192px; padding-inline: 17px; \}/);
  assert.match(legacy, /@media \(max-width: 520px\) \{\n  \.ref\.container,\.news\.container \{ min-height: 232px/);
});
