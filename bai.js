// ============================================================
// PRODUCT_IMAGE_DB — Unsplash photo IDs chân thực theo danh mục + hãng
// URL pattern: https://images.unsplash.com/photo-{ID}?w={W}&h={H}&fit=crop&q=80&auto=format
// License: Unsplash License (free hotlink, no attribution required for demos)
// ============================================================

const UNSPLASH_BASE = 'https://images.unsplash.com/photo-';
const UNSPLASH_PARAMS = '?w=600&h=600&fit=crop&q=80&auto=format&cs=srgb';

// IDs nhóm theo category → brand (hoặc generic nếu không có brand riêng)
// Mỗi mảng có >= 6 ảnh → xoay vòng bằng brandProductIndex
const PRODUCT_IMAGE_DB = {

  phone: {
    // --- Brand-specific pools ---
    apple:    ['1510557778236-b8b53c43c873','1592750475338-74b7b21085ab',
               '1621330396173-226def7cba24','1574755393849-623942496936',
               '1591337676887-a217a8b2a4f0','1511707171634-5f897ff02aa9',
               '1517336714731-489689fd1ca8','1565849904461-04a58ad377e0'],
    samsung:  ['1610945264803-7e3b4b0a4e1a','1584007624472-29f17209b9e0',
               '1555774698-0d2d1b3ec5cd','1591103394958-8dc64017bb5c',
               '1601784551446-20c9e07cdbdb','1546054454-aa1cca70d4f3',
               '1518770660439-4636190af475','1468495244123-6c6c332eeece'],
    xiaomi:   ['1621330396173-226def7cba24','1574755393849-623942496936',
               '1510557778236-b8b53c43c873','1601784551446-20c9e07cdbdb',
               '1546054454-aa1cca70d4f3','1555774698-0d2d1b3ec5cd'],
    oppo:     ['1591337676887-a217a8b2a4f0','1511707171634-5f897ff02aa9',
               '1584007624472-29f17209b9e0','1610945264803-7e3b4b0a4e1a',
               '1517336714731-489689fd1ca8','1591103394958-8dc64017bb5c'],
    vivo:     ['1574755393849-623942496936','1517336714731-489689fd1ca8',
               '1591337676887-a217a8b2a4f0','1621330396173-226def7cba24',
               '1555774698-0d2d1b3ec5cd','1601784551446-20c9e07cdbdb'],
    realme:   ['1546054454-aa1cca70d4f3','1518770660439-4636190af475',
               '1468495244123-6c6c332eeece','1511707171634-5f897ff02aa9',
               '1584007624472-29f17209b9e0','1510557778236-b8b53c43c873'],
    nokia:    ['1511707171634-5f897ff02aa9','1517336714731-489689fd1ca8',
               '1591337676887-a217a8b2a4f0','1468495244123-6c6c332eeece',
               '1546054454-aa1cca70d4f3','1601784551446-20c9e07cdbdb'],
    motorola: ['1601784551446-20c9e07cdbdb','1584007624472-29f17209b9e0',
               '1518770660439-4636190af475','1591103394958-8dc64017bb5c',
               '1510557778236-b8b53c43c873','1621330396173-226def7cba24'],
    google:   ['1592750475338-74b7b21085ab','1565849904461-04a58ad377e0',
               '1574755393849-623942496936','1517336714731-489689fd1ca8',
               '1591337676887-a217a8b2a4f0','1546054454-aa1cca70d4f3'],
    _default: ['1510557778236-b8b53c43c873','1591337676887-a217a8b2a4f0',
               '1601784551446-20c9e07cdbdb','1584007624472-29f17209b9e0',
               '1546054454-aa1cca70d4f3','1518770660439-4636190af475'],
  },

  laptop: {
    apple:    ['1517336714731-489689fd1ca8','1486312338219-ce68d2c6f44d',
               '1611532736597-de2d4265fba3','1496181133206-80ce9b88a853',
               '1541807084-5c52e6e76cf3','1484788984921-03950022c38b',
               '1587614203976-365c74645e37','1593642632559-0c6d3fc62b89'],
    dell:     ['1496181133206-80ce9b88a853','1611532736597-de2d4265fba3',
               '1587614203976-365c74645e37','1593642632559-0c6d3fc62b89',
               '1541807084-5c52e6e76cf3','1484788984921-03950022c38b'],
    hp:       ['1541807084-5c52e6e76cf3','1486312338219-ce68d2c6f44d',
               '1496181133206-80ce9b88a853','1611532736597-de2d4265fba3',
               '1484788984921-03950022c38b','1587614203976-365c74645e37'],
    lenovo:   ['1484788984921-03950022c38b','1593642632559-0c6d3fc62b89',
               '1517336714731-489689fd1ca8','1541807084-5c52e6e76cf3',
               '1486312338219-ce68d2c6f44d','1496181133206-80ce9b88a853'],
    asus:     ['1587614203976-365c74645e37','1611532736597-de2d4265fba3',
               '1484788984921-03950022c38b','1541807084-5c52e6e76cf3',
               '1593642632559-0c6d3fc62b89','1517336714731-489689fd1ca8'],
    acer:     ['1611532736597-de2d4265fba3','1496181133206-80ce9b88a853',
               '1587614203976-365c74645e37','1486312338219-ce68d2c6f44d',
               '1593642632559-0c6d3fc62b89','1541807084-5c52e6e76cf3'],
    msi:      ['1593642632559-0c6d3fc62b89','1587614203976-365c74645e37',
               '1611532736597-de2d4265fba3','1484788984921-03950022c38b',
               '1517336714731-489689fd1ca8','1496181133206-80ce9b88a853'],
    _default: ['1517336714731-489689fd1ca8','1486312338219-ce68d2c6f44d',
               '1496181133206-80ce9b88a853','1611532736597-de2d4265fba3',
               '1541807084-5c52e6e76cf3','1484788984921-03950022c38b'],
  },

  audio: {
    sony:     ['1505740420928-5e560c06d30e','1546435770-7a56b40e9fd8',
               '1484704849700-f032a568e944','1524678606370-a47ad25cb2cc',
               '1583394293953-6a6e1c1f3b88','1547394765-185bd4d10a4f'],
    bose:     ['1546435770-7a56b40e9fd8','1505740420928-5e560c06d30e',
               '1583394293953-6a6e1c1f3b88','1547394765-185bd4d10a4f',
               '1484704849700-f032a568e944','1524678606370-a47ad25cb2cc'],
    jbl:      ['1484704849700-f032a568e944','1546435770-7a56b40e9fd8',
               '1524678606370-a47ad25cb2cc','1505740420928-5e560c06d30e',
               '1547394765-185bd4d10a4f','1583394293953-6a6e1c1f3b88'],
    sennheiser:['1524678606370-a47ad25cb2cc','1583394293953-6a6e1c1f3b88',
               '1505740420928-5e560c06d30e','1484704849700-f032a568e944',
               '1546435770-7a56b40e9fd8','1547394765-185bd4d10a4f'],
    apple:    ['1583394293953-6a6e1c1f3b88','1547394765-185bd4d10a4f',
               '1546435770-7a56b40e9fd8','1524678606370-a47ad25cb2cc',
               '1505740420928-5e560c06d30e','1484704849700-f032a568e944'],
    _default: ['1505740420928-5e560c06d30e','1546435770-7a56b40e9fd8',
               '1484704849700-f032a568e944','1524678606370-a47ad25cb2cc',
               '1547394765-185bd4d10a4f','1583394293953-6a6e1c1f3b88'],
  },

  monitor: {
    samsung:  ['1527443224154-c4a3942d3acf','1593640408182-31c228b87de3',
               '1585771724684-38269d6639fd','1484515991647-d5760fefba28',
               '1547394765-185bd4d10a4f','1588196749597-9ff075ee6b5b'],
    lg:       ['1593640408182-31c228b87de3','1527443224154-c4a3942d3acf',
               '1585771724684-38269d6639fd','1588196749597-9ff075ee6b5b',
               '1484515991647-d5760fefba28','1547394765-185bd4d10a4f'],
    dell:     ['1585771724684-38269d6639fd','1588196749597-9ff075ee6b5b',
               '1527443224154-c4a3942d3acf','1484515991647-d5760fefba28',
               '1593640408182-31c228b87de3','1547394765-185bd4d10a4f'],
    asus:     ['1484515991647-d5760fefba28','1593640408182-31c228b87de3',
               '1585771724684-38269d6639fd','1527443224154-c4a3942d3acf',
               '1588196749597-9ff075ee6b5b','1547394765-185bd4d10a4f'],
    _default: ['1527443224154-c4a3942d3acf','1593640408182-31c228b87de3',
               '1585771724684-38269d6639fd','1484515991647-d5760fefba28',
               '1588196749597-9ff075ee6b5b','1547394765-185bd4d10a4f'],
  },

  component: {
    // RAM, GPU, CPU, SSD, mainboard...
    nvidia:   ['1591488-954-96a4cdda','1518770660439-4636190af475',
               '1587202372775-e229f172b9d7','1593642632559-0c6d3fc62b89',
               '1611532736597-de2d4265fba3','1484788984921-03950022c38b'],
    amd:      ['1587202372775-e229f172b9d7','1518770660439-4636190af475',
               '1593642632559-0c6d3fc62b89','1611532736597-de2d4265fba3',
               '1484788984921-03950022c38b','1541807084-5c52e6e76cf3'],
    intel:    ['1518770660439-4636190af475','1587202372775-e229f172b9d7',
               '1484788984921-03950022c38b','1541807084-5c52e6e76cf3',
               '1593642632559-0c6d3fc62b89','1611532736597-de2d4265fba3'],
    _default: ['1518770660439-4636190af475','1587202372775-e229f172b9d7',
               '1593642632559-0c6d3fc62b89','1611532736597-de2d4265fba3',
               '1484788984921-03950022c38b','1541807084-5c52e6e76cf3'],
  },
};

/**
 * Lấy Unsplash photo ID ổn định cho sản phẩm p
 * Dùng brandProductIndex (0-29) làm seed → cùng sản phẩm = cùng ảnh
 */
function getUnsplashId(p) {
  const catPool = PRODUCT_IMAGE_DB[p.cat] || PRODUCT_IMAGE_DB.phone;
  const brandKey = (p.brand || '').toLowerCase();
  const pool = catPool[brandKey] || catPool._default;
  const idx = (p.brandProductIndex || 0) % pool.length;
  return pool[idx];
}

/**
 * Tạo URL Unsplash CDN từ photo ID
 * w, h: kích thước pixel (mặc định 600×600)
 */
function unsplashUrl(id, w = 600, h = 600) {
  return `${UNSPLASH_BASE}${id}?w=${w}&h=${h}&fit=crop&q=80&auto=format&cs=srgb`;
}

/**
 * Fallback picsum có seed → ổn định, không phụ thuộc brand
 * seed = id số (lấy phần số từ p.id)
 */
function picsumUrl(p, w = 600, h = 600) {
  const seed = parseInt((p.id || '0').replace(/\D/g, ''), 10) || 1;
  return `https://picsum.photos/seed/${seed}/${w}/${h}`;
}
// Script block 1
(function(){try{localStorage.removeItem('tm_theme')}catch(e){}document.documentElement.dataset.theme='light';var m=document.querySelector('meta[name=theme-color]');if(m)m.content='#f5f4ef'})()


// Script block 2
// ============================================================
// QUẢN LÝ ĐĂNG NHẬP
// ============================================================
let isLoggedIn = false;
const ov = document.getElementById('ov');
const openL = document.getElementById('openL');
const closeM = document.getElementById('closeM');

window.addEventListener('load', () => { if (!isLoggedIn) ov.classList.add('active'); });
window.handleLogin = function(platform) {
  isLoggedIn = true; ov.classList.remove('active'); openL.textContent = '👤 Tài khoản';
};
openL.onclick = () => { if (!isLoggedIn) ov.classList.add('active'); };
closeM.onclick = () => { if (isLoggedIn) ov.classList.remove('active'); };
ov.onclick = e => { if (e.target === ov && isLoggedIn) ov.classList.remove('active'); };

// ============================================================
// 1. SINH SẢN PHẨM TỰ ĐỘNG
// ============================================================
const BRAND_DEFS = {
  'iPhone': { cats: ['phone'], base: ['iPhone','iPad'] },
  'Samsung': { cats: ['phone','monitor','audio'], base: ['Galaxy S','Galaxy Z','Galaxy A','Odyssey','Smart Monitor','Galaxy Buds'] },
  'Xiaomi': { cats: ['phone','audio'], base: ['Xiaomi','Redmi Note','Redmi','Poco','Buds'] },
  'ASUS': { cats: ['laptop','component','monitor'], base: ['ROG Zephyrus','ROG Strix','Zenbook','Vivobook','TUF Gaming','ProArt','RTX','Mainboard ROG'] },
  'Dell': { cats: ['laptop','monitor'], base: ['XPS','Inspiron','Latitude','G15','Alienware','UltraSharp','P Series'] },
  'HP': { cats: ['laptop','monitor'], base: ['Spectre','Envy','Pavilion','Omen','Victus','OMEN Monitor','E Series'] },
  'Lenovo': { cats: ['laptop'], base: ['ThinkPad','Legion','IdeaPad','Yoga','LOQ','Tab'] },
  'MSI': { cats: ['laptop','component','monitor'], base: ['Katana','Raider','Stealth','Vector','RTX','Optix','MAG'] },
  'Acer': { cats: ['laptop','monitor'], base: ['Nitro','Predator','Swift','Aspire','TravelMate','Predator Monitor'] },
  'Sony': { cats: ['audio','monitor','phone'], base: ['WH-1000XM','WF-1000XM','SRS-XB','INZONE','Xperia','LinkBuds'] },
  'Logitech': { cats: ['audio'], base: ['G Pro X','MX Master','G502','K380','G915','Brio','Z906'] },
  'Razer': { cats: ['audio'], base: ['BlackWidow','DeathAdder','Kraken','Basilisk','Huntsman','Viper','Leviathan'] },
  'Corsair': { cats: ['component','audio'], base: ['Vengeance','RM850x','Virtuoso','K70','HS80','iCUE','Crystal'] },
  'Kingston': { cats: ['component'], base: ['NV2','Fury','DataTraveler','KC3000','IronKey','Canvas','Renegade'] },
  'Intel': { cats: ['component'], base: ['Core i9','Core i7','Core i5','Core i3','Xeon','Arc','NUC'] },
  'AMD': { cats: ['component'], base: ['Ryzen 9','Ryzen 7','Ryzen 5','Radeon RX','EPYC','Threadripper'] },
  'NVIDIA': { cats: ['component'], base: ['RTX 4090','RTX 4080','RTX 4070','RTX 4060','RTX 3090','RTX 3080'] },
  'Gigabyte': { cats: ['component','monitor'], base: ['B760M','RTX 4060 Ti','RTX 4070','M27Q','M32Q','AORUS','Z790'] },
  'Microsoft': { cats: ['laptop','audio'], base: ['Surface Laptop','Surface Pro','Surface Go','Xbox Elite','Xbox Core','Surface Studio'] },
  'Google': { cats: ['phone'], base: ['Pixel 8','Pixel 7','Pixel Fold','Nest Hub','Nest Mini','Pixel Watch'] },
  'Huawei': { cats: ['phone','audio'], base: ['P60','Mate X3','Nova','FreeBuds','MatePad'] },
  'Oppo': { cats: ['phone','audio'], base: ['Find X7','Reno 11','Reno 10','A98','Enco Air','Enco X'] },
  'Vivo': { cats: ['phone'], base: ['X100','V30','Y36','T2','X90','V29'] },
  'Realme': { cats: ['phone','audio'], base: ['GT 5','GT Neo','12 Pro','11 Pro','Buds Air','Buds T'] },
  'OnePlus': { cats: ['phone','audio'], base: ['OnePlus 12','OnePlus 11','Nord 3','Nord CE','Buds Pro','Buds'] },
  'Nokia': { cats: ['phone'], base: ['X30','G42','X20','G22','C32','XR21'] },
  'LG': { cats: ['monitor'], base: ['UltraGear','UltraFine','OLED C3','OLED B3','Smart TV','Gram'] },
  'Philips': { cats: ['monitor','audio'], base: ['4K IPS','Fidelio','Momentum','Evnia','Brilliance','SHP'] },
  'JBL': { cats: ['audio'], base: ['Charge 5','Flip 6','Tune 770','PartyBox','Go 4','Live 660'] },
  'Bose': { cats: ['audio'], base: ['QuietComfort Ultra','SoundLink Flex','SoundSport','Home Speaker','Noise Cancelling','Sport Earbuds'] },
  'Marshall': { cats: ['audio'], base: ['Emberton II','Major IV','Stanmore III','Acton III','Willen','Minor IV'] },
  'Anker': { cats: ['component','audio'], base: ['Anker 65W','Anker 20K','Soundcore Liberty','Soundcore Life','PowerCore','Nano'] },
  'Baseus': { cats: ['component','audio'], base: ['Baseus 100W','Bowie MA10','Baseus 65W','Bowie E8','GaN','Cáp'] },
  'Ugreen': { cats: ['component'], base: ['Ugreen 100W','Hub 9in1','Ugreen 65W','Cáp USB-C','Docking','GaN'] },
  'NZXT': { cats: ['component'], base: ['H7 Flow','Kraken 240','H5 Elite','C1200','Function','Lift'] },
  'Cooler Master': { cats: ['component'], base: ['TD500','Hyper 212','MasterBox','ML240','V850','Cosmos'] },
  'Thermaltake': { cats: ['component'], base: ['TT 650W','Core P3','Toughpower','Floe','Versa','Smart'] },
  'Seagate': { cats: ['component'], base: ['Seagate 2TB','FireCuda','BarraCuda','IronWolf','One Touch','Expansion'] },
  'Western Digital': { cats: ['component'], base: ['SN850X','My Passport','Blue','Black','Red','Elements'] },
  'SanDisk': { cats: ['component'], base: ['SanDisk 128GB','Extreme 1TB','Ultra','Extreme Pro','iXpand','Clip'] },
  'ViewSonic': { cats: ['monitor'], base: ['VX2780','VX3276','XG2405','TD1655','VP2785','Elite'] },
  'BenQ': { cats: ['monitor'], base: ['MOBIUZ','PD2705Q','GW2780','Zowie','SW270C','EX2710Q'] },
  'AOC': { cats: ['monitor'], base: ['24G2','Q27G2','27G2','C24G2','U28G2','AG273'] },
  'HyperX': { cats: ['audio'], base: ['Cloud III','Alloy Origins','Pulsefire','QuadCast','Cloud Alpha','Haste'] },
  'SteelSeries': { cats: ['audio'], base: ['Arctis Nova','Rival 3','Apex Pro','Aerox','Prime','QcK'] },
  'Keychron': { cats: ['audio'], base: ['K2 Pro','Q1 Pro','K8 Pro','V1','C3','Q6'] },
  'Akko': { cats: ['audio'], base: ['5075B Plus','3084B','3068B','MOD007','ACR Pro','Alice'] },
  'Gateron': { cats: ['component'], base: ['Oil King','Milky Yellow','Box White','Ink Black','Cap Brown','Pro Red'] },
  
  'Nothing': { cats: ['phone','audio'], base: ['Nothing Phone','Nothing Ear','Nothing Watch'] },
  'Framework': { cats: ['laptop'], base: ['Framework Laptop 16','Framework Laptop 13','Framework Chromebook'] },
  'System76': { cats: ['laptop','component'], base: ['Lemur Pro','Oryx Pro','Thelio','Darter Pro'] },
  'Pine64': { cats: ['phone','laptop'], base: ['PinePhone','PineBook','PineTab'] },
  'Purism': { cats: ['phone','laptop'], base: ['Librem 5','Librem 14','Librem Mini'] },
  'Sennheiser': { cats: ['audio'], base: ['Momentum 4','HD 600','IE 600','Accentum','CX Plus'] },
  'Audio-Technica': { cats: ['audio'], base: ['ATH-M50x','ATH-R70x','ATH-CKS50TW','Sound Burger'] },
  'Beyerdynamic': { cats: ['audio'], base: ['DT 770 Pro','DT 990 Pro','Amiron Wireless','Aventho'] },
  'AKG': { cats: ['audio'], base: ['K712 Pro','N700NC','K371','P220'] },
  'Shure': { cats: ['audio'], base: ['SM7B','MV7','SE215','Aonic 50'] },
  'Focusrite': { cats: ['audio','component'], base: ['Scarlett 2i2','Clarett+','Vocaster','RedNet'] },
  'Elgato': { cats: ['component','audio'], base: ['Stream Deck','Key Light','Wave:3','Cam Link','Facecam'] },
  'Rode': { cats: ['audio'], base: ['Rodecaster Pro','NT1','Wireless GO','VideoMic'] },
  'Asrock': { cats: ['component'], base: ['B650M','X670E','Z790','DeskMeet','Jupiter'] },
  'EVGA': { cats: ['component'], base: ['SuperNOVA 850','RTX 3080 FTW','Z690 Dark','X20'] },
  'Sapphire': { cats: ['component'], base: ['Nitro+ RX 7900','Pulse RX 7800','Toxic RX 6900'] },
  'PowerColor': { cats: ['component'], base: ['Red Devil RX 7900','Hellhound RX 7800','Liquid Devil'] },
  'XFX': { cats: ['component'], base: ['Speedster MERC','QICK 308','Swift 309'] },
  'Zotac': { cats: ['component'], base: ['AMP Extreme','Twin Edge','Magnus One'] }
};

// --- LOGO THƯƠNG HIỆU THẬT ---
const brandLogos = {
  'Urbanista': 'https://logo.clearbit.com/urbanista.com',
  'Skullcandy': 'https://logo.clearbit.com/skullcandy.com',
  'Havit': 'https://logo.clearbit.com/havit.hk',
  'Honor': 'https://logo.clearbit.com/honor.com',
  'Colorful': 'https://logo.clearbit.com/colorful.cn',
  'PNY': 'https://logo.clearbit.com/pny.com',
  'Beats': 'https://logo.clearbit.com/beatsbydre.com',
  'Apple': 'https://logo.clearbit.com/apple.com',
  'iPhone': 'https://logo.clearbit.com/apple.com',
  'Samsung': 'https://logo.clearbit.com/samsung.com',
  'Xiaomi': 'https://logo.clearbit.com/mi.com',
  'ASUS': 'https://logo.clearbit.com/asus.com',
  'Dell': 'https://logo.clearbit.com/dell.com',
  'HP': 'https://logo.clearbit.com/hp.com',
  'Lenovo': 'https://logo.clearbit.com/lenovo.com',
  'MSI': 'https://logo.clearbit.com/msi.com',
  'Acer': 'https://logo.clearbit.com/acer.com',
  'Sony': 'https://logo.clearbit.com/sony.com',
  'Logitech': 'https://logo.clearbit.com/logitech.com',
  'Razer': 'https://logo.clearbit.com/razer.com',
  'Corsair': 'https://logo.clearbit.com/corsair.com',
  'Kingston': 'https://logo.clearbit.com/kingston.com',
  'Intel': 'https://logo.clearbit.com/intel.com',
  'AMD': 'https://logo.clearbit.com/amd.com',
  'NVIDIA': 'https://logo.clearbit.com/nvidia.com',
  'Gigabyte': 'https://logo.clearbit.com/gigabyte.com',
  'Microsoft': 'https://logo.clearbit.com/microsoft.com',
  'Google': 'https://logo.clearbit.com/google.com',
  'Huawei': 'https://logo.clearbit.com/huawei.com',
  'Oppo': 'https://logo.clearbit.com/oppo.com',
  'Vivo': 'https://logo.clearbit.com/vivo.com',
  'Realme': 'https://logo.clearbit.com/realme.com',
  'OnePlus': 'https://logo.clearbit.com/oneplus.com',
  'Nokia': 'https://logo.clearbit.com/nokia.com',
  'LG': 'https://logo.clearbit.com/lg.com',
  'Philips': 'https://logo.clearbit.com/philips.com',
  'JBL': 'https://logo.clearbit.com/jbl.com',
  'Bose': 'https://logo.clearbit.com/bose.com',
  'Marshall': 'https://logo.clearbit.com/marshallheadphones.com',
  'Anker': 'https://logo.clearbit.com/anker.com',
  'Baseus': 'https://logo.clearbit.com/baseus.com',
  'Ugreen': 'https://logo.clearbit.com/ugreen.com',
  'NZXT': 'https://logo.clearbit.com/nzxt.com',
  'Cooler Master': 'https://logo.clearbit.com/coolermaster.com',
  'Thermaltake': 'https://logo.clearbit.com/thermaltake.com',
  'Seagate': 'https://logo.clearbit.com/seagate.com',
  'Western Digital': 'https://logo.clearbit.com/westerndigital.com',
  'SanDisk': 'https://logo.clearbit.com/sandisk.com',
  'ViewSonic': 'https://logo.clearbit.com/viewsonic.com',
  'BenQ': 'https://logo.clearbit.com/benq.com',
  'AOC': 'https://logo.clearbit.com/aoc.com',
  'HyperX': 'https://logo.clearbit.com/hyperxgaming.com',
  'SteelSeries': 'https://logo.clearbit.com/steelseries.com',
  'Keychron': 'https://logo.clearbit.com/keychron.com',
  'Akko': 'https://logo.clearbit.com/akkogear.com',
  'Gateron': 'https://logo.clearbit.com/gateron.com',
  'Nothing': 'https://logo.clearbit.com/nothing.tech',
  'Framework': 'https://logo.clearbit.com/frame.work',
  'System76': 'https://logo.clearbit.com/system76.com',
  'Pine64': 'https://logo.clearbit.com/pine64.org',
  'Purism': 'https://logo.clearbit.com/puri.sm',
  'Sennheiser': 'https://logo.clearbit.com/sennheiser.com',
  'Audio-Technica': 'https://logo.clearbit.com/audio-technica.com',
  'Beyerdynamic': 'https://logo.clearbit.com/beyerdynamic.com',
  'AKG': 'https://logo.clearbit.com/akg.com',
  'Shure': 'https://logo.clearbit.com/shure.com',
  'Focusrite': 'https://logo.clearbit.com/focusrite.com',
  'Elgato': 'https://logo.clearbit.com/elgato.com',
  'Rode': 'https://logo.clearbit.com/rode.com',
  'Asrock': 'https://logo.clearbit.com/asrock.com',
  'EVGA': 'https://logo.clearbit.com/evga.com',
  'Sapphire': 'https://logo.clearbit.com/sapphiretech.com',
  'PowerColor': 'https://logo.clearbit.com/powercolor.com',
  'XFX': 'https://logo.clearbit.com/xfxforce.com',
  'Zotac': 'https://logo.clearbit.com/zotac.com'
};

const brandColors = {
  'iPhone': '000000', 'Samsung': '1428A0', 'Xiaomi': 'FF6900', 'ASUS': '00539B', 'Dell': '007DB8',
  'HP': '0096D6', 'Lenovo': 'E2231A', 'MSI': 'FF0000', 'Acer': '83B81A', 'Sony': '000000',
  'Logitech': '00B8FC', 'Razer': '44D62C', 'Corsair': '000000', 'Kingston': 'FF0000', 'Intel': '0071C5',
  'AMD': 'ED1C24', 'NVIDIA': '76B900', 'Gigabyte': 'F60F1C', 'Microsoft': 'F25022', 'Google': '4285F4',
  'Huawei': 'FF0000', 'Oppo': '008E5A', 'Vivo': '415FFF', 'Realme': 'FFC915', 'OnePlus': 'F5010C',
  'Nokia': '124191', 'LG': 'A50034', 'Philips': '0B5ED7', 'JBL': 'FF6600', 'Bose': '000000',
  'Marshall': '000000', 'Anker': '00A7E1', 'Baseus': 'FF5A00', 'Ugreen': '009688', 'NZXT': '5D2E8C',
  'Cooler Master': 'FF0000', 'Thermaltake': 'FF0000', 'Seagate': '00A04D', 'Western Digital': '000000',
  'SanDisk': 'ED1C24', 'ViewSonic': '00529B', 'BenQ': '9B1B30', 'AOC': 'ED1C24', 'HyperX': 'FF0000',
  'SteelSeries': 'FF4500', 'Keychron': '333333', 'Akko': 'FF9800', 'Gateron': '607D8B',
  'Nothing': '000000', 'Framework': '333333', 'System76': 'D90000', 'Pine64': 'FFCC00',
  'Purism': '5A2D82', 'Sennheiser': '000000', 'Audio-Technica': '000000', 'Beyerdynamic': '003C7D',
  'AKG': '000000', 'Shure': '005A8C', 'Focusrite': 'E60012', 'Elgato': '000000', 'Rode': '000000',
  'Asrock': 'E60012', 'EVGA': '1A1A1A', 'Sapphire': '003C7D', 'PowerColor': 'E60012', 'XFX': '000000', 'Zotac': 'FFC107'
};

// --- LOGO THƯƠNG HIỆU CHÍNH THỨC (Simple Icons → favicon → chữ cái) ---
const SI_SLUG = {
  'iPhone':'apple','Samsung':'samsung','Xiaomi':'xiaomi','ASUS':'asus','Dell':'dell','HP':'hp','Lenovo':'lenovo',
  'MSI':'msi','Acer':'acer','Sony':'sony','Logitech':'logitech','Razer':'razer','Corsair':'corsair',
  'Kingston':'kingstontechnology','Intel':'intel','AMD':'amd','NVIDIA':'nvidia',
  'Google':'google','Huawei':'huawei','Vivo':'vivo','Realme':'realme','OnePlus':'oneplus','Nokia':'nokia',
  'LG':'lg','Philips':'philips','JBL':'jbl','Bose':'bose','Marshall':'marshall','Anker':'anker',
  'NZXT':'nzxt','Cooler Master':'coolermaster','Seagate':'seagate',
  'SanDisk':'sandisk','ViewSonic':'viewsonic','BenQ':'benq','AOC':'aoc','HyperX':'hyperx',
  'SteelSeries':'steelseries','Keychron':'keychron','Nothing':'nothing',
  'Framework':'framework','System76':'system76','Sennheiser':'sennheiser','Audio-Technica':'audiotechnica',
  'Beyerdynamic':'beyerdynamic','AKG':'akg','Shure':'shure','Focusrite':'focusrite','Elgato':'elgato',
  'Rode':'rode','Asrock':'asrock','EVGA':'evga','Sapphire':'sapphire'
};
const logoFallback = {};
const AVATAR_PALETTE = ['e11d78','7c3aed','0284c7','0d9488','ea580c','4f46e5','db2777','0891b2','9333ea','c026d3','be1218','65a30d'];
const avatarColor = k => brandColors[k] || AVATAR_PALETTE[stringToHash(k) % AVATAR_PALETTE.length];
const logoAvatar = k => `https://ui-avatars.com/api/?name=${encodeURIComponent(k)}&background=${avatarColor(k)}&color=fff&size=80&bold=true&rounded=true`;
const faviconOnly = new Set([
  'Gigabyte', 'Marshall', 'Anker', 'SanDisk', 'ViewSonic', 'BenQ', 'AOC',
  'Keychron', 'Beyerdynamic', 'AKG', 'Shure', 'Focusrite', 'Rode', 'Asrock',
  'EVGA', 'Realme', 'Nothing', 'Logitech', 'Philips', 'Sapphire',
  'Western Digital', 'PowerColor'
]);
Object.keys(brandLogos).forEach(k => {
  const domain = brandLogos[k].replace('https://logo.clearbit.com/', '');
  const fav = `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
  const si = k === 'Gigabyte' || k === 'Zotac' ? logoAvatar(k)
    : SI_SLUG[k] && !faviconOnly.has(k) ? `https://cdn.simpleicons.org/${SI_SLUG[k]}` : fav;
  brandLogos[k] = si;
  if (si !== fav && si !== logoAvatar(k)) logoFallback[si] = fav;
});
document.addEventListener('error', e => {
  const i = e.target;
  if (i.tagName === 'IMG' && logoFallback[i.src]) { e.stopPropagation(); i.src = logoFallback[i.src]; }
}, true);
// Logo xác minh theo thương hiệu trong bộ ảnh sản phẩm, lưu cục bộ để không phụ thuộc favicon bên thứ ba.
// Tên dòng sản phẩm của Apple dùng đúng logo Apple; 'Khác' chỉ là biểu tượng danh mục trung tính.
const LOCAL_BRAND_LOGOS = {
  'Colorful':'colorful.png', 'Beats':'beatsbydre.svg', 'Havit':'havit.png',
  'Skullcandy':'skullcandy.png', 'Urbanista':'urbanista.png', 'Khác':'other.svg',
  'PreSonus':'presonus.png', 'Canon':'canon.png', 'Gigabyte':'gigabyte.png',
  'GIGABYTE':'gigabyte.png', 'ROG':'rog.png', 'INNO3D':'inno3d.png',
  'APEVIA':'apevia.png', 'Gamemax':'gamemax.png', 'Team':'teamgroup.png',
  'KCAS':'kcas.png', 'Lexar':'lexar.png', 'GSKILL':'gskill.png',
  'Ktc':'ktc.png', 'PCTOP':'pctop.png', 'Provector':'provector.png',
  'iPad':'apple.svg', 'MacBook':'apple.svg', 'iMac':'apple.svg',
  'OPPO':'oppo.svg'
};
const brandLogo = b => LOCAL_BRAND_LOGOS[b] ? 'assets/brands/' + LOCAL_BRAND_LOGOS[b] : (brandLogos[b] || logoAvatar(b));

// --- ẢNH SẢN PHẨM: VẼ SVG ĐÚNG LOẠI THIẾT BỊ + TÊN ---
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const wrapName = (s, n = 20) => {
  const lines = ['']; 
  s.split(' ').forEach(w => {
    const i = lines.length - 1;
    if ((lines[i] + ' ' + w).trim().length <= n || !lines[i]) lines[i] = (lines[i] + ' ' + w).trim();
    else lines.push(w);
  });
  const out = lines.slice(0, 2);
  if (lines.length > 2) out[1] = out[1].slice(0, n - 1) + '…';
  return out;
};

function productKind(p) {
  const n = p.name.toLowerCase();
  if (/airpods|buds|earbuds|wf-1000|linkbuds|enco|liberty|freebuds|ear \(|nothing ear/.test(n)) return 'earbuds';
  if (/ipad|matepad|\btab\b|pinetab|surface pro|surface go/.test(n)) return 'tablet';
  if (p.cat === 'audio') {
    if (/blackwidow|k70|huntsman|k2 |q1 |k8 |q6|apex|alloy|5075|3084|3068|k380|g915|mod007|acr pro|alice|keychron|v1$|c3$/.test(n)) return 'keyboard';
    if (/mx master|g502|deathadder|basilisk|viper|rival|aerox|pulsefire|haste/.test(n)) return 'mouse';
    if (/srs|charge|flip|partybox|go 4|soundlink|stanmore|acton|emberton|z906|home speaker|nest|minor iv|willen/.test(n)) return 'speaker';
    return 'headphones';
  }
  if (p.cat === 'component') {
    if (/rtx|radeon|\brx |nitro\+|pulse rx|toxic|hellhound|red devil|speedster|qick|swift 309|amp extreme|twin edge|magnus/.test(n)) return 'gpu';
    if (/core i|ryzen|xeon|epyc|threadripper|nuc/.test(n)) return 'cpu';
    if (/nv2|fury|kc3000|sn850|passport|barracuda|firecuda|ironwolf|seagate|sandisk|extreme|datatraveler|ironkey|\d tb/.test(n)) return 'ssd';
    return 'cpu';
  }
  return { phone:'phone', laptop:'laptop', monitor:'monitor' }[p.cat] || 'cpu';
}

const SHAPES = {
  phone: c => `<rect x="105" y="45" width="90" height="170" rx="16" fill="${c}"/><rect x="112" y="54" width="76" height="152" rx="9" fill="#fff"/><circle cx="150" cy="62" r="3" fill="${c}"/>`,
  tablet: c => `<rect x="65" y="55" width="170" height="150" rx="14" fill="${c}"/><rect x="73" y="63" width="154" height="134" rx="8" fill="#fff"/>`,
  laptop: c => `<rect x="72" y="62" width="156" height="104" rx="8" fill="${c}"/><rect x="80" y="70" width="140" height="88" rx="4" fill="#fff"/><path d="M50 172h200l-14 18H64z" fill="${c}"/>`,
  monitor: c => `<rect x="55" y="60" width="190" height="120" rx="8" fill="${c}"/><rect x="63" y="68" width="174" height="104" rx="4" fill="#fff"/><rect x="140" y="180" width="20" height="26" fill="${c}"/><rect x="105" y="206" width="90" height="8" rx="4" fill="${c}"/>`,
  gpu: c => `<rect x="45" y="95" width="210" height="95" rx="10" fill="${c}"/><circle cx="110" cy="142" r="32" fill="#fff"/><circle cx="190" cy="142" r="32" fill="#fff"/><circle cx="110" cy="142" r="10" fill="${c}"/><circle cx="190" cy="142" r="10" fill="${c}"/><rect x="45" y="190" width="150" height="10" fill="#94a3b8"/>`,
  cpu: c => `<rect x="95" y="70" width="110" height="110" rx="10" fill="${c}"/><rect x="115" y="90" width="70" height="70" rx="6" fill="#fff"/>` +
    [0,1,2,3,4].map(i => `<rect x="${105+i*20}" y="58" width="6" height="12" fill="#94a3b8"/><rect x="${105+i*20}" y="180" width="6" height="12" fill="#94a3b8"/><rect x="83" y="${80+i*20}" width="12" height="6" fill="#94a3b8"/><rect x="205" y="${80+i*20}" width="12" height="6" fill="#94a3b8"/>`).join(''),
  ssd: c => `<rect x="60" y="95" width="180" height="100" rx="12" fill="${c}"/><rect x="78" y="112" width="90" height="30" rx="4" fill="#fff"/><circle cx="215" cy="175" r="6" fill="#fff"/>`,
  headphones: c => `<path d="M75 165a75 75 0 0 1 150 0" fill="none" stroke="${c}" stroke-width="14"/><rect x="62" y="150" width="34" height="62" rx="14" fill="${c}"/><rect x="204" y="150" width="34" height="62" rx="14" fill="${c}"/>`,
  earbuds: c => `<ellipse cx="115" cy="115" rx="26" ry="34" fill="${c}"/><rect x="106" y="140" width="12" height="60" rx="6" fill="${c}"/><ellipse cx="185" cy="115" rx="26" ry="34" fill="${c}"/><rect x="182" y="140" width="12" height="60" rx="6" fill="${c}"/>`,
  speaker: c => `<rect x="100" y="55" width="100" height="150" rx="22" fill="${c}"/><circle cx="150" cy="105" r="22" fill="#fff"/><circle cx="150" cy="165" r="26" fill="#fff"/>`,
  watch: c => `<rect x="120" y="35" width="60" height="180" rx="16" fill="${c}" opacity=".55"/><rect x="95" y="80" width="110" height="105" rx="26" fill="${c}"/><rect x="104" y="89" width="92" height="87" rx="18" fill="#fff"/>`,
  keyboard: c => `<rect x="45" y="105" width="210" height="100" rx="10" fill="${c}"/>` +
    [0,1,2].map(r => [0,1,2,3,4,5,6,7,8].map(i => `<rect x="${57+i*21}" y="${115+r*26}" width="17" height="19" rx="3" fill="#fff"/>`).join('')).join(''),
  mouse: c => `<rect x="108" y="55" width="84" height="145" rx="42" fill="${c}"/><rect x="147" y="70" width="6" height="35" rx="3" fill="#fff"/>`
};

/* ===== v21: ẢNH SẢN PHẨM DẠNG STUDIO RENDER (SVG, đúng loại thiết bị, không phụ thuộc mạng) ===== */
const FIN=[['#f1f3f7','#b4bac8'],['#5a606e','#242833'],['#b7cdff','#6b8fe0'],['#f3e0c4','#c9a46f'],['#c6ead4','#78b394'],['#d6c8ff','#8a6fd8']];
const accentOf=h=>{const n=parseInt(h,16);return ((n>>16)*.299+(n>>8&255)*.587+(n&255)*.114)<60?'#6366f1':'#'+h};
const scr=(x,y,w,h,r)=>['s','w1','w2'].map(u=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#${u})"/>`).join('');
const glass=(x,y,w,h,r)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#gl)"/>`;
const rb=(cx,cy,n,len,w,fill)=>Array.from({length:n},(_,i)=>`<ellipse cx="${cx}" cy="${cy-len}" rx="${w}" ry="${len}" fill="${fill}" transform="rotate(${i*360/n} ${cx} ${cy})"/>`).join('');
const SH2={
 phone:(f,a)=>`<rect x="99" y="34" width="102" height="198" rx="21" fill="url(#b)"/><rect x="104" y="39" width="92" height="188" rx="17" fill="#0b0d12"/>${scr(107,42,86,182,14)}<rect x="138" y="48" width="24" height="7" rx="3.5" fill="#05060a"/><text x="150" y="98" text-anchor="middle" font-size="26" font-weight="700" fill="#fff" font-family="Arial,sans-serif">9:41</text><rect x="118" y="186" width="64" height="26" rx="9" fill="#fff" opacity=".16"/>${glass(99,34,102,198,21)}<rect x="199" y="82" width="3" height="28" rx="1.5" fill="${f[1]}"/>`,
 tablet:(f,a)=>`<rect x="52" y="52" width="196" height="156" rx="17" fill="url(#b)"/><rect x="57" y="57" width="186" height="146" rx="13" fill="#0b0d12"/>${scr(63,63,174,134,8)}<rect x="78" y="82" width="52" height="30" rx="8" fill="#fff" opacity=".2"/><rect x="138" y="82" width="52" height="30" rx="8" fill="#fff" opacity=".14"/>${glass(52,52,196,156,17)}`,
 laptop:(f,a)=>`<rect x="64" y="54" width="172" height="114" rx="9" fill="#0d0f14"/>${scr(69,59,162,104,4)}<rect x="116" y="147" width="68" height="10" rx="5" fill="#fff" opacity=".3"/>${glass(64,54,172,114,9)}<path d="M42 170h216l-13 17a8 8 0 0 1-6.5 3.3H61.5A8 8 0 0 1 55 187z" fill="url(#b)"/><rect x="128" y="170" width="44" height="5" rx="2.5" fill="#000" opacity=".2"/>`,
 monitor:(f,a)=>`<path d="M136 180h28l6 28h-40z" fill="url(#b)"/><rect x="100" y="206" width="100" height="10" rx="5" fill="url(#b)"/><rect x="46" y="48" width="208" height="134" rx="9" fill="#0d0f14"/>${scr(51,53,198,120,4)}<path d="M51 173l52-54 38 34 36-28 72 48z" fill="#0b1020" opacity=".45"/>${glass(46,48,208,134,9)}`,
 gpu:(f,a)=>`<rect x="28" y="78" width="12" height="122" rx="2" fill="url(#b)"/><rect x="40" y="86" width="226" height="104" rx="12" fill="#161922"/><rect x="40" y="86" width="226" height="104" rx="12" fill="url(#b)" opacity=".22"/>${[100,206].map(cx=>`<circle cx="${cx}" cy="136" r="40" fill="#0a0c10"/>${rb(cx,136,9,19,10,'#323847')}<circle cx="${cx}" cy="136" r="9" fill="${a}"/>`).join('')}<rect x="52" y="178" width="202" height="4" rx="2" fill="${a}"/><rect x="64" y="190" width="96" height="11" rx="2" fill="#d4a94c"/>`,
 cpu:(f,a)=>`<rect x="82" y="72" width="136" height="136" rx="12" fill="#1f5f49"/><path d="M82 72h18L82 90z" fill="#d4a94c"/>${[0,1,2,3,4,5].map(i=>`<circle cx="${106+i*18}" cy="80" r="2.3" fill="#d4a94c"/><circle cx="${106+i*18}" cy="200" r="2.3" fill="#d4a94c"/><circle cx="90" cy="${106+i*18}" r="2.3" fill="#d4a94c"/><circle cx="210" cy="${106+i*18}" r="2.3" fill="#d4a94c"/>`).join('')}<rect x="98" y="88" width="104" height="104" rx="9" fill="url(#b)"/><rect x="114" y="104" width="72" height="72" rx="5" fill="#000" opacity=".1"/><rect x="120" y="120" width="60" height="4" rx="2" fill="${a}"/><rect x="120" y="132" width="42" height="3" rx="1.5" fill="#000" opacity=".3"/><rect x="120" y="142" width="50" height="3" rx="1.5" fill="#000" opacity=".3"/>`,
 ssd:(f,a)=>`<rect x="56" y="80" width="188" height="122" rx="12" fill="url(#b)"/><rect x="72" y="96" width="104" height="38" rx="6" fill="${a}"/><rect x="82" y="106" width="56" height="6" rx="3" fill="#fff"/><rect x="82" y="118" width="36" height="5" rx="2.5" fill="#fff" opacity=".7"/><rect x="226" y="118" width="18" height="40" rx="4" fill="#000" opacity=".22"/><circle cx="204" cy="184" r="5" fill="#000" opacity=".22"/>${glass(56,80,188,122,12)}`,
 headphones:(f,a)=>`<path d="M68 172a82 90 0 0 1 164 0" fill="none" stroke="url(#b)" stroke-width="15" stroke-linecap="round"/><path d="M80 164a70 76 0 0 1 140 0" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="5"/><rect x="50" y="142" width="48" height="82" rx="22" fill="url(#b)"/><rect x="202" y="142" width="48" height="82" rx="22" fill="url(#b)"/><ellipse cx="76" cy="183" rx="12" ry="26" fill="${a}"/><ellipse cx="224" cy="183" rx="12" ry="26" fill="${a}"/>`,
 earbuds:(f,a)=>`<rect x="132" y="104" width="9" height="46" rx="4.5" fill="url(#b)"/><ellipse cx="120" cy="100" rx="20" ry="27" fill="url(#b)"/><rect x="159" y="104" width="9" height="46" rx="4.5" fill="url(#b)"/><ellipse cx="180" cy="100" rx="20" ry="27" fill="url(#b)"/><rect x="84" y="148" width="132" height="76" rx="36" fill="url(#b)"/><rect x="84" y="176" width="132" height="3" fill="#000" opacity=".16"/><circle cx="150" cy="198" r="3.5" fill="${a}"/>`,
 speaker:(f,a)=>`<path d="M116 100q34-38 68 0" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round"/><rect x="58" y="96" width="184" height="108" rx="54" fill="url(#b)"/><rect x="74" y="110" width="152" height="80" rx="40" fill="url(#dt)"/><circle cx="150" cy="150" r="9" fill="${a}"/>`,
 watch:(f,a)=>`<rect x="116" y="26" width="68" height="208" rx="24" fill="#2a2f3b"/><rect x="209" y="112" width="8" height="24" rx="4" fill="${f[1]}"/><rect x="90" y="76" width="120" height="128" rx="34" fill="url(#b)"/><rect x="98" y="84" width="104" height="112" rx="27" fill="#05060a"/>${[[32,'#f43f5e',150],[21,'#34d399',120],[10,'#38bdf8',80]].map(([r,c,d])=>`<circle cx="150" cy="140" r="${r}" fill="none" stroke="${c}" stroke-width="7" stroke-dasharray="${d} 300" stroke-linecap="round" transform="rotate(-90 150 140)"/>`).join('')}${glass(98,84,104,112,27)}`,
 keyboard:(f,a)=>`<rect x="30" y="100" width="240" height="112" rx="12" fill="#12151c"/><rect x="38" y="204" width="224" height="10" rx="5" fill="${a}" opacity=".55" filter="url(#sh)"/>${[0,1,2].map(r=>Array.from({length:11},(_,i)=>`<rect x="${40+i*20.5}" y="${110+r*22}" width="17" height="18" rx="3.5" fill="#2b303c"/><rect x="${40+i*20.5}" y="${110+r*22}" width="17" height="2.5" rx="1.2" fill="hsl(${(i*30+r*24)%360},85%,62%)"/>`).join('')).join('')}<rect x="56" y="176" width="46" height="18" rx="3.5" fill="#2b303c"/><rect x="108" y="176" width="100" height="18" rx="3.5" fill="#2b303c"/><rect x="214" y="176" width="46" height="18" rx="3.5" fill="#2b303c"/>`,
 mouse:(f,a)=>`<path d="M150 46c42 0 60 30 60 78v38c0 36-27 60-60 60s-60-24-60-60v-38c0-48 18-78 60-78z" fill="url(#b)"/><path d="M150 46v72M90 120q60 12 120 0" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="2"/><rect x="144" y="74" width="12" height="28" rx="6" fill="${a}"/><path d="M98 176q52 42 104 0" fill="none" stroke="${a}" stroke-width="4" stroke-linecap="round"/>${glass(90,46,120,176,60)}`
};
const _ic={},_z=s=>`translate(${150*(1-s)} ${130*(1-s)}) scale(${s})`;
const svgProductImage=(p,size=300,v=0)=>{
  const key=p.brand+'|'+p.name+'|'+size+'|'+v;if(_ic[key])return _ic[key];
  const f=FIN[(stringToHash(p.name)+v)%FIN.length],a=accentOf(avatarColor(p.brand)),k=productKind(p);
  const tf=['',`rotate(-9 150 150)`,_z(1.55),`rotate(9 150 150)`,_z(1.9)][v%5];
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 300 300"><defs>
<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fafbff"/><stop offset="1" stop-color="#e6ebf6"/></linearGradient>
<radialGradient id="hl"><stop offset="0" stop-color="${a}" stop-opacity=".24"/><stop offset="1" stop-color="${a}" stop-opacity="0"/></radialGradient>
<linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${f[0]}"/><stop offset="1" stop-color="${f[1]}"/></linearGradient>
<linearGradient id="s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="#0b1020"/></linearGradient>
<radialGradient id="w1" cx=".25" cy=".85" r=".75"><stop offset="0" stop-color="#ff7ab6" stop-opacity=".8"/><stop offset="1" stop-color="#ff7ab6" stop-opacity="0"/></radialGradient>
<radialGradient id="w2" cx=".85" cy=".15" r=".65"><stop offset="0" stop-color="#7dd3fc" stop-opacity=".7"/><stop offset="1" stop-color="#7dd3fc" stop-opacity="0"/></radialGradient>
<linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient>
<pattern id="dt" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#000" opacity=".12"/><circle cx="4" cy="4" r="1.7" fill="#000" opacity=".45"/></pattern>
<filter id="sh" x="-20%" y="-300%" width="140%" height="700%"><feGaussianBlur stdDeviation="6"/></filter></defs>
<rect width="300" height="300" fill="url(#bg)"/><circle cx="150" cy="140" r="115" fill="url(#hl)"/>
<g transform="${tf}"><ellipse cx="150" cy="238" rx="98" ry="9" fill="#1b2240" opacity=".3" filter="url(#sh)"/>${(SH2[k]||SH2.cpu)(f,a)}</g></svg>`;
  return _ic[key]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
};

// --- BỘ ẢNH THEO DANH MỤC (Unsplash) + ẢNH SVG DỰ PHÒNG KHI ẢNH LỖI ---
const UNS = {
  phone: ['1511707171634-5f897ff02aa9','1592899677977-9c10ca588bbd','1580910051074-3eb694886505','1610945415295-d9bbf067e59c','1567581935884-3349723552ca','1533228100845-08145b01de14','1510557880182-3d4d3cba35a5','1546054454-aa26e2b734c7','1601784551446-20c9e07cdbdb','1523206489230-c012c64b2b48','1565849904461-04a58ad377e0','1605236453806-6ff36851218e','1598327105666-5b89351aff97','1574944985070-8f3ebc6b79d2','1607936854279-55e8a4c64888','1556656793-08538906a9f8','1526406915894-7bcd65f60845','1573148195900-7845dcb9b127','1591337676887-a217a6970a8a','1601972599720-36938d4ecd31'],
  laptop: ['1496181133206-80ce9b88a853','1517336714731-489689fd1ca8','1531297484001-80022131f5a1','1611186871348-b1ce696e52c9','1541807084-5c52b6b3adef','1593642632823-8f785ba67e45','1525547719571-a2d4ac8945e2','1588872657578-7efd1f1555ed','1603302576837-37561b2e2302','1593642702821-c8da6771f0c6','1498050108023-c5249f4df085','1516387938699-a93567ec168e','1484788984921-03950022c9ef','1588702547919-26089e690ecc','1611078489935-0cb964de46d6','1587614382346-4ec70e388b28'],
  component: ['1591799264318-7e6ef8ddb7ea','1518770660439-4636190af475','1555617981-dac3880eac6e','1587202372775-e229f172b9d7','1591488320449-011701bb6704','1563770660941-20978e870e26','1540829917886-91ab031b1764','1610465299996-30f240ac2b1c','1600348712270-5af9e3590f66','1587145820266-a5951ee6f620'],
  audio: ['1505740420928-5e560c06d30e','1546435770-a3e426bf472b','1583394838336-acd977736f90','1484704849700-f032a568e944','1618366712010-f4ae9c647dcb','1524678606370-a47ad25cb82a','1590658268037-6bf12165a8df','1572536147248-ac59a8abfa4b','1606220588913-b3aacb4d2f46','1613040809024-b4ef7ba99bc3'],
  monitor: ['1527443224154-c4a3942d3acf','1585792180666-f7347c490ee2','1547082299-de196ea013d6','1593640408182-31c70c8268f5','1552831388-6a0b3575b32a','1616763355603-9755a640a287','1547394765-185e1e68f34e','1614624532983-4ce03382d63d','1593642532744-d377ab507dc8','1616588589676-62b3bd4ff6d2']
};
function stringToHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) { hash = ((hash << 5) - hash) + str.charCodeAt(i); hash = hash & hash; }
  return Math.abs(hash);
}
// --- BỘ ẢNH THEO SẢN PHẨM (Local) + ẢNH SVG DỰ PHÒNG KHI ẢNH LỖI ---
const imgFb = {};
const localProductImages = {
  iPhone: [
    'assets/products/iphone/iPhone 16 Pink.jpg',
    'assets/products/iphone/1144547692839090991.jpg',
    'assets/products/iphone/1035546508122105788.jpg',
    'assets/products/iphone/1123085225880094162.jpg',
    'assets/products/iphone/1121748219712244437.jpg',
    'assets/products/iphone/573012752601418479.jpg',
    'assets/products/iphone/616641374020458200.jpg',
    'assets/products/iphone/809662839301702250.jpg'
  ],
  Vivo: [
    'assets/products/vivo/Vivo X300 Pro.jpg',
    'assets/products/vivo/Vivo X300 Pro (1).jpg',
    'assets/products/vivo/Vivo X300 Ultra 5G 16GB_512GB Preto (Volcano Black) Dual SIM.jpg',
    'assets/products/vivo/Vivo X200 Pro 5G (Titanium Grey, 16GB RAM, 512GB Storage).jpg',
    'assets/products/vivo/Vivo X200 Pro Mini.jpg',
    'assets/products/vivo/vivo v30 pro.jpg',
    'assets/products/vivo/Vivo V50 5G_ la cámara de la gama media china sube de nivel sin olvidarse de los 6_000 mAh.jpg',
    'assets/products/vivo/Vivo V40 pro.jpg',
    'assets/products/vivo/Vivo V40e_ 5500mAh Battery & 50MP Camera – Ultimate Power and Clarity.jpg',
    'assets/products/vivo/Vivo V80 8gb+128gb Horizon Blue Global Version Unlocked.jpg',
    'assets/products/vivo/Vivo X90 Series.jpg',
    'assets/products/vivo/vivo X90 Pro+ full specs.jpg',
    'assets/products/vivo/vivo Y36 5G.jpg',
    'assets/products/vivo/Vivo Y21.jpg',
    'assets/products/vivo/Vivo Y16 (Stellar Black, 3GB RAM, 64GB Storage) with No Cost EMI_Additional Exchange Offers.jpg',
    'assets/products/vivo/Vivo Y18e - Gem Green.jpg',
    'assets/products/vivo/Vivo Y30 Price in Bangladesh, India, KSA, UAE.jpg',
    'assets/products/vivo/Celular Y05 128 GB 4 GB Negro Desbloqueado.jpg'
  ],
  Nokia: [
    'assets/products/nokia/Nokia G10 Review – A Budget Smartphone with Big Battery Life.jpg',
    'assets/products/nokia/ny01.jpg',
    'assets/products/nokia/ny02.jpg',
    'assets/products/nokia/ny03.jpg',
    'assets/products/nokia/ny04.jpg',
    'assets/products/nokia/ny05.jpg',
    'assets/products/nokia/ny06.jpg',
    'assets/products/nokia/ny07.jpg',
    'assets/products/nokia/ny08.jpg',
    'assets/products/nokia/ny09.jpg',
    'assets/products/nokia/ny10.jpg',
    'assets/products/nokia/ny11.jpg',
    'assets/products/nokia/ny12.jpg',
    'assets/products/nokia/ny13.jpg',
    'assets/products/nokia/ny14.jpg',
    'assets/products/nokia/ny15.jpg',
    'assets/products/nokia/ny16.jpg',
    'assets/products/nokia/ny17.jpg',
    'assets/products/nokia/nx01.jpg',
    'assets/products/nokia/nx02.jpg',
    'assets/products/nokia/nx03.jpg',
    'assets/products/nokia/nx04.jpg',
    'assets/products/nokia/nx05.jpg',
    'assets/products/nokia/nx06.jpg',
    'assets/products/nokia/nx07.jpg',
    'assets/products/nokia/nx08.jpg',
    'assets/products/nokia/nx09.jpg',
    'assets/products/nokia/nx10.jpg',
    'assets/products/nokia/nx11.jpg',
    'assets/products/nokia/nx12.jpg',
  ],
  Samsung: [
    'assets/products/samsung/Samsung Galaxy S22 Ultra.jpg',
    'assets/products/samsung/Samsung Galaxy S25.jpg',
    'assets/products/samsung/Samsung s24.jpg',
    'assets/products/samsung/samsung s24 (1).jpg',
    'assets/products/samsung/1086141635173869934.jpg',
    'assets/products/samsung/573012752607713350.jpg',
    'assets/products/samsung/1008947122789696773.jpg'
  ]
};

// ===== Pool mo rong: anh local moi de moi thuong hieu khong bi trung anh =====
const POOL_EXTRA = {
  phone: [
    'assets/pool/phone/01.jpg',
    'assets/pool/phone/02.jpg',
    'assets/pool/phone/03.jpg',
    'assets/pool/phone/04.jpg',
    'assets/pool/phone/05.jpg',
    'assets/pool/phone/06.jpg',
    'assets/pool/phone/07.jpg',
    'assets/pool/phone/08.jpg',
    'assets/pool/phone/09.jpg',
    'assets/pool/phone/10.jpg',
    'assets/pool/phone/11.jpg',
    'assets/pool/phone/12.jpg'
  ],
  laptop: [
    'assets/pool/laptop/01.jpg',
    'assets/pool/laptop/02.jpg',
    'assets/pool/laptop/03.jpg',
    'assets/pool/laptop/04.jpg',
    'assets/pool/laptop/05.jpg',
    'assets/pool/laptop/06.jpg',
    'assets/pool/laptop/07.jpg',
    'assets/pool/laptop/08.jpg',
    'assets/pool/laptop/09.jpg',
    'assets/pool/laptop/10.jpg',
    'assets/pool/laptop/11.jpg',
    'assets/pool/laptop/12.jpg',
    'assets/pool/laptop/13.jpg',
    'assets/pool/laptop/14.jpg',
    'assets/pool/laptop/15.jpg',
    'assets/pool/laptop/16.jpg',
    'assets/pool/laptop/17.jpg',
    'assets/pool/laptop/18.jpg',
    'assets/pool/laptop/19.jpg',
    'assets/pool/laptop/20.jpg',
    'assets/pool/laptop/21.jpg',
    'assets/pool/laptop/22.jpg',
    'assets/pool/laptop/23.jpg',
    'assets/pool/laptop/24.jpg',
    'assets/pool/laptop/25.jpg',
    'assets/pool/laptop/26.jpg',
    'assets/pool/laptop/27.jpg',
    'assets/pool/laptop/28.jpg',
    'assets/pool/laptop/29.jpg',
    'assets/pool/laptop/30.jpg',
    'assets/pool/laptop/31.jpg',
    'assets/pool/laptop/32.jpg',
    'assets/pool/laptop/33.jpg'
  ],
  monitor: [
    'assets/pool/monitor/01.jpg',
    'assets/pool/monitor/02.jpg',
    'assets/pool/monitor/03.jpg',
    'assets/pool/monitor/04.jpg',
    'assets/pool/monitor/05.jpg',
    'assets/pool/monitor/06.jpg',
    'assets/pool/monitor/07.jpg',
    'assets/pool/monitor/08.jpg',
    'assets/pool/monitor/09.jpg',
    'assets/pool/monitor/10.jpg',
    'assets/pool/monitor/11.jpg',
    'assets/pool/monitor/12.jpg',
    'assets/pool/monitor/13.jpg',
    'assets/pool/monitor/14.jpg',
    'assets/pool/monitor/15.jpg',
    'assets/pool/monitor/16.jpg',
    'assets/pool/monitor/17.jpg',
    'assets/pool/monitor/18.jpg',
    'assets/pool/monitor/19.jpg',
    'assets/pool/monitor/20.jpg',
    'assets/pool/monitor/21.jpg',
    'assets/pool/monitor/22.jpg',
    'assets/pool/monitor/23.jpg',
    'assets/pool/monitor/24.jpg',
    'assets/pool/monitor/25.jpg',
    'assets/pool/monitor/26.jpg',
    'assets/pool/monitor/27.jpg',
    'assets/pool/monitor/28.jpg',
    'assets/pool/monitor/29.jpg',
    'assets/pool/monitor/30.jpg'
  ],
  component: [
    'assets/pool/component/01.jpg',
    'assets/pool/component/02.jpg',
    'assets/pool/component/03.jpg',
    'assets/pool/component/04.jpg',
    'assets/pool/component/05.jpg',
    'assets/pool/component/06.jpg',
    'assets/pool/component/07.jpg',
    'assets/pool/component/08.jpg',
    'assets/pool/component/09.jpg',
    'assets/pool/component/10.jpg',
    'assets/pool/component/11.jpg',
    'assets/pool/component/12.jpg',
    'assets/pool/component/13.jpg',
    'assets/pool/component/14.jpg',
    'assets/pool/component/15.jpg',
    'assets/pool/component/16.jpg',
    'assets/pool/component/17.jpg',
    'assets/pool/component/18.jpg',
    'assets/pool/component/19.jpg',
    'assets/pool/component/20.jpg',
    'assets/pool/component/21.jpg',
    'assets/pool/component/22.jpg',
    'assets/pool/component/23.jpg',
    'assets/pool/component/24.jpg',
    'assets/pool/component/25.jpg',
    'assets/pool/component/26.jpg',
    'assets/pool/component/27.jpg',
    'assets/pool/component/28.jpg',
    'assets/pool/component/29.jpg',
    'assets/pool/component/30.jpg',
    'assets/pool/component/31.jpg',
    'assets/pool/component/32.jpg',
    'assets/pool/component/33.jpg',
    'assets/pool/component/34.jpg',
    'assets/pool/component/35.jpg'
  ],
  audio: [
    'assets/pool/audio/01.jpg',
    'assets/pool/audio/02.jpg',
    'assets/pool/audio/03.jpg',
    'assets/pool/audio/04.jpg',
    'assets/pool/audio/05.jpg',
    'assets/pool/audio/06.jpg',
    'assets/pool/audio/07.jpg',
    'assets/pool/audio/08.jpg',
    'assets/pool/audio/09.jpg',
    'assets/pool/audio/10.jpg',
    'assets/pool/audio/11.jpg',
    'assets/pool/audio/12.jpg',
    'assets/pool/audio/13.jpg',
    'assets/pool/audio/14.jpg',
    'assets/pool/audio/15.jpg',
    'assets/pool/audio/16.jpg',
    'assets/pool/audio/17.jpg',
    'assets/pool/audio/18.jpg',
    'assets/pool/audio/19.jpg',
    'assets/pool/audio/20.jpg',
    'assets/pool/audio/21.jpg',
    'assets/pool/audio/22.jpg',
    'assets/pool/audio/23.jpg',
    'assets/pool/audio/24.jpg',
    'assets/pool/audio/25.jpg',
    'assets/pool/audio/26.jpg',
    'assets/pool/audio/27.jpg',
    'assets/pool/audio/28.jpg',
    'assets/pool/audio/29.jpg',
    'assets/pool/audio/30.jpg',
    'assets/pool/audio/31.jpg'
  ]
};
const EXPANDED_UNS = {};
Object.keys(UNS).forEach(c => { EXPANDED_UNS[c] = UNS[c].concat(POOL_EXTRA[c] || []); });
const IPHONE_POOL = UNS.phone.concat([
    'assets/products/iphone/ipx1.jpg',
    'assets/products/iphone/ipx2.jpg',
    'assets/products/iphone/ipx3.jpg',
    'assets/products/iphone/ipx4.jpg',
    'assets/products/iphone/ipx5.jpg'
]);
const _brandOff = {};
function brandOffset(b) {
  if (_brandOff[b] === undefined) {
    let h = 5381; const s = (b || '').toLowerCase();
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
    _brandOff[b] = h % 997;
  }
  return _brandOff[b];
}
const variantImageAdjustments = {
  phone: ['', '&sat=-100&exp=-20', '&hue=210&sat=30'],
  audio: ['&sat=-80&exp=-12', '&sat=-45&exp=2', '&sat=-70&exp=22']
};
const getProductImage = (product, size = 300, view = 0, variant = 0) => {
  const viewIndex = Math.max(0, Math.floor(Number(view) || 0)) % 5;
  const variantIndex = Math.max(0, Math.floor(Number(variant) || 0));
  const productIndex = Number.isInteger(product.id) ? product.id : stringToHash(product.name + product.brand);
  if (product.localImage) return encodeURI(product.localImage);
  if (product.brand === 'iPhone' && product.cat === 'phone') {
    const imageIndex = product.brandProductIndex - localProductImages.iPhone.length;
    if (imageIndex >= 0 && imageIndex < IPHONE_POOL.length) {
      const photoIndex = (imageIndex + variantIndex * 5 + viewIndex) % IPHONE_POOL.length;
      const photo = IPHONE_POOL[photoIndex];
      const src = `https://images.unsplash.com/photo-${photo}?auto=format&fit=crop&w=${size}&h=${size}&q=85`;
      imgFb[src] = [product, size, variantIndex * 5 + viewIndex];
      return src;
    }
    return svgProductImage(product, size, product.brandProductIndex + variantIndex * 5 + viewIndex);
  }
  const localImages = localProductImages[product.brand];
  const brandSupportsCategory = (
    (product.brand === 'iPhone' && product.cat === 'phone') ||
    ((product.brand === 'Samsung' || product.brand === 'Vivo' || product.brand === 'Nokia') && product.cat === 'phone') ||
    (!['iPhone', 'Samsung', 'Vivo', 'Nokia'].includes(product.brand))
  );
  if (brandSupportsCategory && localImages && localImages.length) {
    const name = product.name.toLowerCase();
    let selected = (brandOffset(product.brand) + (product.brandProductIndex || 0)) % localImages.length;
    if (product.brand === 'iPhone') {
      selected = productIndex % localImages.length;
    }
    if (product.brand === 'Vivo') {
      if (/x300/.test(name)) selected = name.includes('ultra') ? 2 : (name.includes('1') ? 1 : 0);
      else if (/x200/.test(name)) selected = name.includes('mini') ? 4 : 3;
      else if (/v30/.test(name) || /30 pro/.test(name)) selected = 5;
      else if (/v50/.test(name)) selected = 6;
      else if (/v40/.test(name)) selected = name.includes('e') ? 8 : 7;
      else if (/v80/.test(name)) selected = 9;
      else if (/x90/.test(name)) selected = name.includes('pro') ? 11 : 10;
      else if (/y36/.test(name)) selected = 12;
      else if (/y21/.test(name)) selected = 13;
      else if (/y16/.test(name)) selected = 14;
      else if (/y18/.test(name)) selected = 15;
      else if (/y30/.test(name)) selected = 16;
    }
    if (product.brand === 'Nokia') {
      if (/n73/.test(name)) selected = name.includes('2026') ? 1 : 2;
      else if (/edge/.test(name)) selected = 3;
      else if (/beam/.test(name)) selected = 4;
      else if (/dragon/.test(name)) selected = 5;
      else if (/mini/.test(name)) selected = 6;
      else if (/king/.test(name)) selected = 7;
      else if (/morph/.test(name)) selected = 8;
      else if (/odyssey/.test(name)) selected = 9;
      else if (/royal/.test(name)) selected = 10;
      else if (/wind/.test(name)) selected = 11;
      else if (/star/.test(name)) selected = 12;
      else if (/zenjutsu/.test(name)) selected = name.includes('ultimate') ? 14 : 13;
      else if (/k70/.test(name)) selected = 15;
      else if (/g10/.test(name) || /g42/.test(name)) selected = 0;
    }
    const src = encodeURI(localImages[selected]);
    return src;
  }
  const photos = EXPANDED_UNS[product.cat] || UNS[product.cat] || UNS.phone;
  const photo = photos[(brandOffset(product.brand) + (product.brandProductIndex || 0) + variantIndex * 5 + viewIndex) % photos.length];
  const adjustment = (variantImageAdjustments[product.cat] || [])[variantIndex] || '';
  const src = (typeof photo === 'string' && photo.indexOf('assets/') === 0) ? photo : `https://images.unsplash.com/photo-${photo}?auto=format&fit=crop&w=${size}&h=${size}&q=85${adjustment}`;
  imgFb[src] = [product, size, variantIndex * 5 + viewIndex];
  return src;
};
document.addEventListener('error', e => {
  const i = e.target;
  if (i.tagName === 'IMG' && imgFb[i.src]) { const [p, sz, v] = imgFb[i.src]; delete imgFb[i.src]; e.stopPropagation(); i.src = svgProductImage(p, sz, v); }
}, true);

function generateProductName(brand, cat, index) {
  const def = BRAND_DEFS[brand];
  const cycle = Math.floor(index / def.base.length);
  const categoryData = {
    phone: {
      prefix: 'Điện thoại',
      model: ['Pro Max', 'Plus', 'Ultra', '5G', 'Lite', 'Pro', 'Max', '2025']
    },
    laptop: {
      prefix: 'Laptop',
      model: ['13"', '14"', '15"', '16"', '17"', 'OLED', 'Gaming', 'Workstation']
    },
    component: {
      prefix: 'Linh kiện',
      model: ['24GB', '32GB', '1TB', '2TB', '650W', '850W', 'DDR5', 'OC Edition']
    },
    audio: {
      prefix: 'Thiết bị âm thanh',
      model: ['Wireless', 'ANC', 'Pro', 'Plus', 'Gaming', 'Hi-Res', 'Studio', 'True Wireless']
    },
    monitor: {
      prefix: 'Màn hình',
      model: ['27" 4K', '32" QHD', '24" 144Hz', '27" 165Hz', '34" Ultrawide', 'OLED', 'IPS', 'Gaming']
    }
  };
  const data = categoryData[cat];
  if (!data) return `${brand} ${def.base[index % def.base.length]}`;
  const model = data.model[index % data.model.length];
  return `${brand} ${data.prefix} ${model}${cycle ? ' ' + (cycle + 1) : ''}`;
}

let _sd = 20261117; const rnd = () => { _sd = (Math.imul(_sd, 1664525) + 1013904223) >>> 0; return _sd / 4294967296; };
function generatePrice(cat) {
  const ranges = { phone:[3000000,35000000], laptop:[12000000,60000000], component:[500000,30000000], audio:[300000,10000000], monitor:[3000000,20000000] };
  const [min,max] = ranges[cat];
  return (Math.round((rnd() * (max - min) + min) / 1000) * 1000).toLocaleString('vi-VN') + 'đ';
}

function generateBadge() {
  const options = ['-5%', '-8%', '-10%', '-12%', '-15%', '-18%', '-20%', '-22%', '-25%', '-30%', 'HOT', 'Mới', 'Best'];
  const b = options[Math.floor(rnd() * options.length)];
  return b === 'HOT' || b === 'Mới' || b === 'Best' ? b : (b.startsWith('-') ? b : '-10%');
}

const products = [];
let productId = 0;

Object.keys(BRAND_DEFS).forEach(brand => {
  const def = BRAND_DEFS[brand]; 
  const total = 30; 
  for (let i = 0; i < total; i++) {
    const cat = def.cats[i % def.cats.length];
    const name = generateProductName(brand, cat, i);
    const price = generatePrice(cat);
    const badge = generateBadge();
    const localImage = brand === 'iPhone' ? localProductImages.iPhone[i] || null : null;
    products.push({
      id: productId++, 
      cat, 
      brand, 
      brandProductIndex: i,
      name, 
      price,
      img: brand.slice(0, 3) + ' ' + (i + 1), 
      localImage,
      badge,
      best: rnd() > 0.7 ? 1 : 0, 
      hot: rnd() > 0.6 ? 1 : 0,
      priceVal: +price.replace(/\D/g, '')
    });
  }
});

// ===== Thay sản phẩm bằng ảnh thật, đúng tên (dữ liệu: real-products.js) =====
(() => {
  const key = p => p.brand + '|' + p.cat, used = new Set();
  REAL_PRODUCTS.forEach(r => {
    let p = products.find(x => x.brand === r.brand && x.cat === r.cat && !used.has(x));
    if (!p) { p = { id: productId++, cat: r.cat, brand: r.brand, brandProductIndex: 0, img: r.name, badge: 'Mới', best: 0, hot: 0 }; products.push(p); }
    Object.assign(p, { name: r.name, localImage: r.img, priceVal: r.price, price: r.price.toLocaleString('vi-VN') + 'đ' });
    used.add(p);
    if (!BRAND_DEFS[r.brand]) BRAND_DEFS[r.brand] = { cats: [r.cat], base: [r.brand] };
    else if (!BRAND_DEFS[r.brand].cats.includes(r.cat)) BRAND_DEFS[r.brand].cats.push(r.cat);
  });
  const covered = new Set([...used].map(key));
  const rest = products.filter(p => !used.has(p) && !(ONLY_REAL && covered.has(key(p))));
  // Sản phẩm ảnh thật đứng đầu, xen kẽ các danh mục
  const groups = {}; used.forEach(p => (groups[p.cat] = groups[p.cat] || []).push(p));
  const mixed = []; for (let i = 0; mixed.length < used.size; i++) Object.values(groups).forEach(g => g[i] && mixed.push(g[i]));
  mixed.forEach((p, i) => { p.best = i % 3 === 0 ? 1 : 0; p.hot = i % 2 === 0 ? 1 : 0; });
  products.splice(0, products.length, ...mixed, ...rest);
  products.forEach((p, i) => { p.id = i; });   // code dùng products[id] nên id phải khớp vị trí
})();

// ===== Thêm 225 sản phẩm thật từ ảnh Pinterest (dữ liệu: pinterest-products.js) =====
(() => {
  if (typeof PINTEREST_PRODUCTS === 'undefined' || !PINTEREST_PRODUCTS.length) return;
  const pint = PINTEREST_PRODUCTS.map(r => {
    const p = { id: productId++, cat: r.cat, brand: r.brand, brandProductIndex: 0, img: r.name,
                badge: 'Mới', best: 0, hot: 0, name: r.name, localImage: r.img,
                priceVal: r.price, price: r.price.toLocaleString('vi-VN') + 'đ' };
    if (!BRAND_DEFS[r.brand]) BRAND_DEFS[r.brand] = { cats: [r.cat], base: [r.brand] };
    else if (!BRAND_DEFS[r.brand].cats.includes(r.cat)) BRAND_DEFS[r.brand].cats.push(r.cat);
    return p;
  });
  pint.forEach((p, i) => { p.best = i % 5 === 0 ? 1 : 0; p.hot = i % 4 === 0 ? 1 : 0; });
  const nReal = (typeof REAL_PRODUCTS !== 'undefined') ? REAL_PRODUCTS.length : 0;
  products.splice(Math.min(nReal, products.length), 0, ...pint);
  products.forEach((p, i) => { p.id = i; });
})();

// ============================================================
// 2. CÁC HÀM TIỆN ÍCH RENDER GIAO DIỆN
// ============================================================
const cats = {
  phone: ['📱','Điện thoại & Tablet','Smartphone, iPad, máy tính bảng'],
  laptop: ['💻','Laptop & PC','Laptop văn phòng, gaming, PC build'],
  component: ['🖥️','Linh kiện PC','CPU, VGA, RAM, SSD, Mainboard'],
  audio: ['🎧','Âm thanh & Phụ kiện','Tai nghe, loa, chuột, bàn phím'],
  monitor: ['🖵','Màn hình','Màn hình 4K, Gaming, Đồ họa']
};

const card = p => `
  <div class="product-card" data-id="${p.id}">
    <div class="product-image">
      <span class="product-badge">${p.badge}</span>${SPON(p) ? '<span class="ad-tag">Tài trợ</span>' : ''}
      <button class="wishlist-btn${wish.has(p.id) ? ' active' : ''}">${wish.has(p.id) ? '♥' : '♡'}</button>
      <img src="${getProductImage(p, 300)}" alt="${p.name}" loading="lazy"><button class="qv-btn" onclick="quickView(${p.id}, event)">👁 Xem nhanh</button><button class="cmp-btn${cmp.includes(p.id) ? ' on' : ''}" title="So sánh" onclick="toggleCmp(${p.id}, event)">⚖</button>
    </div>
    <div class="product-info">
      <div class="product-brand"><img src="${brandLogo(p.brand)}" alt="" onerror="this.style.display='none'" style="width:16px;height:16px;display:inline-block;vertical-align:-3px;margin-right:6px;border-radius:4px;object-fit:contain">${p.brand}</div>
      <div class="product-title">${p.name}</div>
      <div class="p-meta"><span class="p-star">★ ${pMeta(p).r}</span><span>Đã bán ${pMeta(p).s}</span></div>
      <div class="product-price">${p.price}${oldPrice(p)}</div>
      <div class="p-actions"><button class="add-cart" onclick="startCheckout(${p.id}, event)">Mua ngay</button><button class="cart-add" title="Thêm vào giỏ" onclick="addToCart(${p.id}, event)">🛒+</button></div>
    </div>
  </div>`;

const sug = p => `
  <a class="sug" data-product="${p.id}">
    <img src="${getProductImage(p, 100)}" alt="" loading="lazy">
    <div>
      <div class="sug-n">${p.name}</div>
      <div class="sug-p">${p.price}</div>
    </div>
  </a>`;

const catCard = k => `
  <div class="cc" data-route="${k}">
    <div class="cc-i">${k === 'phone' ? '<span class="cat-logo cat-phone" aria-hidden="true"></span>' : k === 'laptop' ? '<span class="cat-logo cat-laptop" aria-hidden="true"></span>' : k === 'monitor' ? '<span class="cat-logo cat-monitor" aria-hidden="true"></span>' : k === 'component' ? '<span class="cat-logo cat-component" aria-hidden="true"></span>' : cats[k][0]}</div>
    <h3>${cats[k][1]}</h3>
    <p>${cats[k][2]}</p>
  </div>`;

// ============================================================
// 3. KHỞI TẠO TRANG CHỦ
// ============================================================
document.getElementById('homeCats').innerHTML = ['phone', 'laptop', 'component', 'audio'].map(catCard).join('');
document.getElementById('allCats').innerHTML = Object.keys(cats).map(catCard).join('');

// ===== TIỆN ÍCH MỚI: đánh giá, giá cũ, giỏ hàng, toast =====
const pMeta = p => { const h = (p.id * 2654435761) >>> 0, v = 50 + (h >>> 3) % 4950;
  return { r: (4.2 + (h % 80) / 100).toFixed(1), v, s: v > 999 ? (v / 1000).toFixed(1).replace('.', ',') + 'k' : v }; };
const oldPrice = p => { const pc = p.badge && p.badge[0] === '-' ? parseInt(p.badge.slice(1)) : 0;
  return pc ? `<s class="p-old">${(Math.round(p.priceVal / (1 - pc / 100) / 1000) * 1000).toLocaleString('vi-VN')}đ</s>` : ''; };
const flCard = (p, bar) => `<div class="fl-card" data-product="${p.id}">${bar ? `<span class="product-badge">${p.badge}</span>` : ''}<img src="${getProductImage(p, 200)}" alt="" loading="lazy"><div class="fl-n">${p.name}</div><div class="product-price">${p.price}${oldPrice(p)}</div>${bar ? `<div class="fl-bar"><i style="width:${55 + (p.id * 7) % 40}%"></i><span>Đã bán ${pMeta(p).s}</span></div>` : ''}</div>`;
let toastT; function toast(m) { const t = document.getElementById('toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200); }
let cart = [], fromCart = false, coupon = null;
const SPON = p => p.id % 29 === 3;
const wish = new Set(), cmp = [];
let _st = {}; try { _st = JSON.parse(localStorage.getItem('tm_state_v2') || '{}'); } catch (e) {}
(_st.wish || []).forEach(i => wish.add(i)); cart = _st.cart || []; coupon = _st.coupon || null;
const saveState = () => { try { localStorage.setItem('tm_state_v2', JSON.stringify({ wish: [...wish], cart, coupon })); } catch (e) {} };
const COUPONS = { TECH50: { t: 'f', v: 50000 }, GIAM10: { t: 'p', v: 10 }, TECHMART: { t: 'p', v: 5 } };
const discAmt = t => !coupon ? 0 : coupon.t === 'f' ? Math.min(coupon.v, t) : Math.round(t * coupon.v / 100);
function applyCoupon() {
  const c = document.getElementById('cpnIn').value.trim().toUpperCase();
  if (COUPONS[c]) { coupon = { ...COUPONS[c], code: c }; toast('🏷️ Áp dụng mã ' + c + ' thành công'); } else { coupon = null; toast('❌ Mã giảm giá không hợp lệ'); }
  updateCart();
}
function cartItemUnitPrice(item) {
  return Number.isFinite(item.unitPrice) ? item.unitPrice : products[item.id].priceVal;
}
function addToCart(id, e, q) {
  if (e) e.stopPropagation();
  const product = products[+id];
  if (!product) return;
  const detail = curP && curP.id === +id && document.getElementById('page-product').classList.contains('active');
  const variantIndex = detail ? selectedProductVariantIndex() : 0;
  const unitPrice = productVariantPrice(product, variantIndex);
  const variantLabel = productVariantLabel(product, variantIndex);
  const it = cart.find(c => c.id == id && (Number(c.variantIndex) || 0) === variantIndex); q = q || 1;
  it ? it.qty += q : cart.push({ id: +id, qty: q, variantIndex, variantLabel, unitPrice });
  updateCart(); toast('🛒 Đã thêm vào giỏ hàng');
}
function updateCart() {
  const total = cart.reduce((a, c) => a + cartItemUnitPrice(c) * c.qty, 0), cnt = cart.reduce((a, c) => a + c.qty, 0);
  document.getElementById('cartCount').textContent = cnt;
  const dsc = discAmt(total); saveState();
  document.getElementById('cartTotal').textContent = (total - dsc).toLocaleString('vi-VN') + 'đ';
  document.getElementById('cdDisc').textContent = dsc ? `🏷️ ${coupon.code}: -${dsc.toLocaleString('vi-VN')}đ` : '';
  document.getElementById('shipBar').style.width = Math.min(100, total / 5000) + '%';
  document.getElementById('shipTxt').textContent = !cnt ? '🚚 Miễn phí vận chuyển cho đơn từ 500.000đ' : total >= 500000 ? '🎉 Bạn đã được miễn phí vận chuyển!' : `Mua thêm ${(500000 - total).toLocaleString('vi-VN')}đ để được miễn phí vận chuyển`;
  document.getElementById('cartItems').innerHTML = cart.length ? cart.map(c => { const p = products[c.id], variantIndex = Number(c.variantIndex) || 0, unitPrice = cartItemUnitPrice(c);
    return `<div class="ci"><img src="${getProductImage(p, 100)}" alt=""><div class="ci-i"><div class="ci-n">${p.name}</div>${c.variantLabel ? `<small class="ci-variant">${c.variantLabel}</small>` : ''}<div class="ci-p">${unitPrice.toLocaleString('vi-VN')}đ</div><div class="ci-q"><button data-cq="${c.id}:${variantIndex}:-1">−</button><b>${c.qty}</b><button data-cq="${c.id}:${variantIndex}:1">+</button></div></div><button class="ci-x" data-cr="${c.id}" data-cv="${variantIndex}">🗑</button></div>`; }).join('')
    : '<div class="cd-empty">🛒<br>Giỏ hàng đang trống.<br>Hãy chọn sản phẩm bạn thích!</div>';
}
function toggleCart(o) { document.getElementById('cartDrawer').classList.toggle('open', o); document.getElementById('cartShade').classList.toggle('open', o); }
function checkoutFromCart() {
  if (!cart.length) { toast('Giỏ hàng đang trống'); return; }
  checkoutItems = cart.map(c => {
    const product = products[c.id], unitPrice = cartItemUnitPrice(c);
    return { ...product, qty: c.qty, variantIndex: Number(c.variantIndex) || 0, variantLabel: c.variantLabel || '', priceVal: unitPrice, price: unitPrice.toLocaleString('vi-VN') + 'đ' };
  }); fromCart = true;
  renderCheckoutItems(); toggleCart(false); navigate('checkout');
  const tt = checkoutItems.reduce((a, c) => a + c.priceVal * c.qty, 0), dd = discAmt(tt);
  
}
document.getElementById('openCart').onclick = () => toggleCart(true);
document.getElementById('closeCart').onclick = document.getElementById('cartShade').onclick = () => toggleCart(false);
document.getElementById('cartItems').addEventListener('click', e => {
  const q = e.target.closest('[data-cq]'), r = e.target.closest('[data-cr]');
  if (q) {
    const [id, variant, delta] = q.dataset.cq.split(':');
    const it = cart.find(c => c.id == id && (Number(c.variantIndex) || 0) === +variant);
    if (it) { it.qty += +delta; if (it.qty < 1) cart = cart.filter(c => c !== it); updateCart(); }
  }
  if (r) { cart = cart.filter(c => c.id != r.dataset.cr || (Number(c.variantIndex) || 0) !== +r.dataset.cv); updateCart(); }
});
updateCart();
const tbMsgs = ['🚚 Miễn phí vận chuyển đơn từ 500k', '🔥 Flash Sale mỗi ngày – giảm đến 40%', '🎁 Đăng ký email nhận voucher 100K', '🛡️ Bảo hành chính hãng – đổi trả 30 ngày'];
let tbI = 0; setInterval(() => { const t = document.getElementById('tbMsg'); t.style.opacity = 0; setTimeout(() => { t.textContent = tbMsgs[++tbI % tbMsgs.length]; t.style.opacity = 1; }, 300); }, 4000);
document.getElementById('tbMsg').style.transition = 'opacity .3s';
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => toTop.classList.toggle('show', scrollY > 600));
toTop.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
document.getElementById('brandMarquee').innerHTML = (() => {
  const it = Object.keys(BRAND_DEFS).map(b => `<span class="mq-i" data-brand="${b}"><img src="${brandLogo(b)}" alt="" onerror="this.style.display='none'">${b}</span>`).join('');
  return it + it;
})();

// ============================================================
// TỐI ƯU MỚI: XỬ LÝ PHẦN TẤT CẢ SẢN PHẨM
// ============================================================
let currentFilter = 'all';
let currentPage = 1;
const itemsPerPage = 24;
let filteredProducts = [...products];

const allGrid = document.getElementById('allProductsGrid');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const filterBar = document.getElementById('filterBar');

function applyFilterAndRender(resetPage = true) {
  if (resetPage) currentPage = 1;
  
  if (currentFilter === 'sale') {
    filteredProducts = products.filter(p => p.badge && p.badge.startsWith('-'));
  } else if (currentFilter === 'price-asc') {
    filteredProducts = [...products].sort((a, b) => a.priceVal - b.priceVal);
  } else if (currentFilter === 'price-desc') {
    filteredProducts = [...products].sort((a, b) => b.priceVal - a.priceVal);
  } else {
    filteredProducts = [...products];
  }

  allGrid.innerHTML = '';
  renderProductsChunk();
}

function renderProductsChunk() {
  const start = (currentPage - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const chunk = filteredProducts.slice(start, end);
  
  if (chunk.length === 0 && currentPage === 1) {
    allGrid.innerHTML = '<p style="grid-column:1/-1;text-align:center;padding:40px;color:var(--mut)">Không tìm thấy sản phẩm nào.</p>';
    loadMoreBtn.style.display = 'none';
    return;
  }

  const html = chunk.map(card).join('');
  allGrid.insertAdjacentHTML('beforeend', html);

  if (end >= filteredProducts.length) {
    loadMoreBtn.disabled = true;
    loadMoreBtn.textContent = 'Đã hiển thị tất cả';
  } else {
    loadMoreBtn.disabled = false;
    loadMoreBtn.textContent = 'Xem thêm sản phẩm';
  }
}

filterBar.addEventListener('click', e => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  
  filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  
  currentFilter = btn.dataset.filter;
  applyFilterAndRender(true);
});

loadMoreBtn.addEventListener('click', () => {
  currentPage++;
  renderProductsChunk();
});

applyFilterAndRender(true);

// ============================================================
// 4. TRANG THƯƠNG HIỆU (LOGO THẬT)
// ============================================================
const allBrands = Object.keys(BRAND_DEFS);
document.getElementById('brandList').innerHTML = allBrands.map(b => {
  const logoUrl = brandLogo(b);
  return `<div class="cc" data-brand="${b}" style="text-align:center">
    <img src="${logoUrl}" alt="${b}" style="width:60px;height:60px;border-radius:50%;margin:0 auto 16px;object-fit:contain;background:#fff;padding:4px;box-shadow:0 4px 10px rgba(0,0,0,0.1)" onerror="this.onerror=null;this.src='${logoAvatar(b)}'">
    <h4 style="font-weight:800">${b}</h4>
  </div>`;
}).join('');

function openBrandDetail(brand) {
  const brandProducts = products.filter(p => p.brand === brand);
  document.getElementById('brandDetailTitle').innerText = `Sản phẩm của ${brand} (${brandProducts.length})`;
  document.getElementById('brandProducts').innerHTML = brandProducts.map(card).join('');
  navigate('brand-detail');
}

// ============================================================
// 5. TẠO CÁC TRANG DANH MỤC ĐỘNG
// ============================================================
const main = document.getElementById('main');
Object.keys(cats).forEach(k => {
  const d = document.createElement('div');
  d.className = 'page-view';
  d.id = 'page-' + k;
  d.innerHTML = `<button class="back-btn" data-route="home">← Quay lại</button><h1 class="page-title">${cats[k][0]} ${cats[k][1]}</h1><div class="product-grid"></div>`;
  main.appendChild(d);
});

document.querySelectorAll('.page-view').forEach(pg => {
  const c = pg.id.replace('page-', ''), g = pg.querySelector('.product-grid');
  if (g && c !== 'brand-detail' && c !== 'product' && c !== 'home') {
    let list = products.filter(p => p.cat === c || c === 'promotions');
    if (list.length > 60) list = list.slice(0, 60);
    g.innerHTML = list.map(card).join('');
  }
});

// ============================================================
// 6. TÌM KIẾM GỢI Ý
// ============================================================
const si = document.getElementById('si'), sd = document.getElementById('sd'), $ = id => document.getElementById(id);
$('bs').innerHTML = products.filter(p => p.best).slice(0, 5).map(sug).join('');
$('hp').innerHTML = products.filter(p => p.hot).slice(0, 5).map(sug).join('');

si.addEventListener('focus', () => {
  
  sd.classList.add('active');
});

let searchTimeout;
si.addEventListener('input', e => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    const k = e.target.value.toLowerCase().trim();
    $('s1').style.display = $('s2').style.display = k ? 'none' : 'block';
    $('s3').style.display = k ? 'block' : 'none';
    const r = products.filter(p => p.name.toLowerCase().includes(k) || p.brand.toLowerCase().includes(k)).slice(0, 15);
    $('sr').innerHTML = k ? r.map(sug).join('') : '';
    $('s4').style.display = k && !r.length ? 'block' : 'none';
  }, 300);
});

document.addEventListener('click', e => {
  if (!e.target.closest('.search-wrapper') || e.target.closest('.sug')) {
    sd.classList.remove('active');
    if (e.target.closest('.sug')) si.value = '';
  }
});

// ============================================================
// 7. TRANG CHI TIẾT SẢN PHẨM
// ============================================================
let cdi, curP;
const V = {
  phone: ['Màu sắc', ['Titan Tự nhiên', 'Titan Đen', 'Titan Xanh']],
  laptop: ['Cấu hình', ['8GB/256GB', '16GB/512GB', '32GB/1TB']],
  component: ['Phiên bản', ['Chính hãng', 'OEM']],
  audio: ['Màu sắc', ['Đen', 'Bạc', 'Trắng']],
  monitor: ['Kích thước', ['27 inch', '32 inch']]
};
const VARIANT_PRICE_RATES = [0, 0.05, 0.10];
function selectedProductVariantIndex() {
  const selected = document.querySelector('#page-product [data-var].sel');
  return selected ? Number(selected.dataset.var) || 0 : 0;
}
function productVariantPrice(product, variantIndex) {
  const options = V[product.cat] ? V[product.cat][1] : ['Mặc định'];
  const index = Math.max(0, Math.min(options.length - 1, Math.floor(Number(variantIndex) || 0)));
  return Math.round(product.priceVal * (1 + VARIANT_PRICE_RATES[index]) / 1000) * 1000;
}
function productVariantLabel(product, variantIndex) {
  const options = V[product.cat] ? V[product.cat][1] : ['Mặc định'];
  return options[Math.max(0, Math.min(options.length - 1, Math.floor(Number(variantIndex) || 0)))];
}
function updateProductPrice() {
  if (!curP) return;
  const variantIndex = selectedProductVariantIndex();
  const unitPrice = productVariantPrice(curP, variantIndex);
  const qtyElement = document.querySelector('#page-product #qty');
  const qty = Math.max(1, Number.parseInt(qtyElement ? qtyElement.textContent : '1', 10) || 1);
  const priceText = unitPrice.toLocaleString('vi-VN') + 'đ';
  const unitPriceElement = document.getElementById('detailUnitPrice');
  const oldPriceElement = document.getElementById('detailOldPrice');
  const unitSummaryElement = document.getElementById('detailUnitSummary');
  const qtySummaryElement = document.getElementById('detailQty');
  const totalElement = document.getElementById('detailTotalPrice');
  if (unitPriceElement) unitPriceElement.textContent = priceText;
  if (oldPriceElement) {
    const discount = curP.badge && curP.badge[0] === '-' ? parseInt(curP.badge.slice(1), 10) : 0;
    oldPriceElement.textContent = discount
      ? Math.round(unitPrice / (1 - discount / 100) / 1000).toLocaleString('vi-VN') + 'đ'
      : '';
  }
  if (unitSummaryElement) unitSummaryElement.textContent = priceText;
  if (qtySummaryElement) qtySummaryElement.textContent = qty;
  if (totalElement) totalElement.textContent = (unitPrice * qty).toLocaleString('vi-VN') + 'đ';
  const stickyPrice = document.querySelector('#v24Buy .v24-bn span');
  if (stickyPrice) stickyPrice.textContent = priceText;
}
const REV = [
  [5, 'nguyen_thinh_1984', '2026-04-23 21:31', 'Nhận được đơn hàng mình rất hài lòng, sản phẩm đúng mô tả, đóng gói cẩn thận. Sẽ ủng hộ shop tiếp.'],
  [5, 'hanhmai_205', '2026-01-08 19:35', 'Hàng đẹp, chính hãng, shop tư vấn nhiệt tình. Rất đáng mua nhé!'],
  [4, 'minhquan.dev', '2025-12-20 09:12', 'Dùng ổn, hiệu năng tốt. Chỉ có hộp hơi móp một chút.'],
  [5, 'lanphuong88', '2025-11-02 14:50', 'Mua lần 2 rồi, vẫn hài lòng. Giao nhanh trong ngày.'],
  [3, 'tuan_gamer', '2025-10-15 20:05', 'Tạm được, giá hợp lý.'],
  [5, 'bichngoc_97', '2025-09-30 08:40', 'Chất lượng tuyệt vời, bảo hành rõ ràng.']
];
const stars = n => '★'.repeat(n) + '☆'.repeat(5 - n);

function revHTML(s) {
  const filtered = REV.filter(r => !s || r[0] == s);
  if (filtered.length === 0) return '<p class="mut" style="padding:20px 0">Chưa có đánh giá.</p>';
  return filtered.map(r => `
    <div class="rv">
      <div class="av">${r[1][0].toUpperCase()}</div>
      <div>
        <b>${r[1]}</b>
        <div class="st">${stars(r[0])}</div>
        <div class="mut">${r[2]} | Phân loại: ${curP.name}</div>
        <p>${r[3]}</p>
      </div>
    </div>
  `).join('');
}

function openProduct(id) {
  const p = curP = products[+id];
  if (!p) return;
  
  const n = +p.price.replace(/\D/g, '');
  const pc = p.badge && p.badge[0] === '-' ? parseInt(p.badge.slice(1)) : 0;
  const old = pc ? (Math.round(n / (1 - pc / 100) / 1000) * 1000).toLocaleString('vi-VN') + 'đ' : '';
  const vv = V[p.cat] || ['Phân loại', ['Mặc định']];
  const c = k => REV.filter(r => r[0] == k).length;

  $('page-product').innerHTML = `
    <button class="back-btn" data-route="${p.cat}">← Quay lại</button>
    <div class="pd">
      <div>
        <img id="mainImg" class="mainimg" src="${getProductImage(p, 560)}" alt="" loading="lazy">
        <div class="ths">
          ${[0,1,2,3,4].map(i => `<img data-th="${i}" class="${i===0?'on':''}" src="${getProductImage(p, 120, i)}" alt="${p.name} - Ảnh ${i+1}" loading="lazy">`).join('')}
        </div>
        <div class="share" style="display:flex;align-items:center;gap:12px;margin-top:24px;font-size:0.9rem">
          Chia sẻ: 
          <button style="background:var(--soft);width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;transition:var(--t)" onmouseover="this.style.background='var(--p)';this.style.color='#fff'" onmouseout="this.style.background='var(--soft)';this.style.color='inherit'">💬</button>
          <button style="background:var(--soft);width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;transition:var(--t)" onmouseover="this.style.background='var(--p)';this.style.color='#fff'" onmouseout="this.style.background='var(--soft)';this.style.color='inherit'">📘</button>
          <button style="background:var(--soft);width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;transition:var(--t)" onmouseover="this.style.background='var(--p)';this.style.color='#fff'" onmouseout="this.style.background='var(--soft)';this.style.color='inherit'">📌</button>
          <button data-fav style="margin-left:auto;color:var(--acc);font-weight:700;font-size:1rem;background:transparent">♡ Yêu thích (<span id="fc">7</span>)</button>
        </div>
      </div>
      
      <div>
        <h1 class="pt"><span class="tag">Yêu thích+</span>${p.name} chính hãng <a data-brand-link="${p.brand}" style="color:var(--p)">${p.brand}</a></h1>
        <div class="rt"><u>4.9</u> <span class="st">★★★★★</span> | <u>235</u> Đánh giá | <u>1,2k</u> Đã bán</div>
        <div class="pbox"><span class="pr" id="detailUnitPrice">${p.price}</span>${old ? `<s id="detailOldPrice">${old}</s> <span class="tag">${p.badge}</span>` : ''}</div>
        
        <div class="row"><span class="lb">Voucher của Shop</span><span class="vc">Giảm 1k</span><span class="vc">Giảm 5%</span><span class="vc">Giảm 5k</span><span class="vc">Giảm 10%</span></div>
        <div class="row"><span class="lb">Vận chuyển</span>🚚 Miễn phí vận chuyển đơn từ 500k · Giao từ Hà Nội</div>
        <div class="row"><span class="lb">Đảm bảo</span>🛡 Đổi ý miễn phí 15 ngày · Bảo hành chính hãng</div>
        
        <div class="row">
          <span class="lb">${vv[0]}</span>
          <div class="vars">
            ${vv[1].map((o, i) => `<button data-var="${i}" class="${i?'':'sel'}" aria-pressed="${i===0}">${o}</button>`).join('')}
          </div>
        </div>
        
        <div class="row">
          <span class="lb">Số lượng</span>
          <div class="qty"><button data-qty="-1">−</button><b id="qty">1</b><button data-qty="1">+</button></div>
          <span class="mut">Còn 120 sản phẩm</span>
        </div>
        <div class="pd-total" role="status" aria-live="polite">
          <div><b>Tổng tiền</b><small><span id="detailQty">1</span> sản phẩm × <span id="detailUnitSummary">${p.price}</span></small></div>
          <strong id="detailTotalPrice">${p.price}</strong>
        </div>

        <div class="row pd-actions">
          <button class="btn o" onclick="startCheckout(${p.id}, event)">🛒 Mua ngay</button>
          <button class="btn s" onclick="startCheckout(${p.id}, event)">Thanh toán</button>
        </div>
      </div>
    </div>
    
    <div class="shop">
      <div class="shopav">🐼</div>
      <div>
        <b style="font-size:1.1rem">TechMart Official</b>
        <div class="mut" style="margin-top:4px">Hoạt động 4 phút trước</div>
        <button class="btn o" style="padding:8px 20px;margin-top:12px; font-size:0.9rem">💬 Chat ngay</button>
      </div>
      <div class="shopst">
        <span class="mut">Đánh giá<b>194,8k</b></span><span class="mut">Tỷ lệ phản hồi<b>100%</b></span><span class="mut">Tham gia<b>3 năm trước</b></span><span class="mut">Sản phẩm<b>1,8k</b></span><span class="mut">Thời gian phản hồi<b>trong vài giờ</b></span><span class="mut">Người theo dõi<b>57,1k</b></span>
      </div>
    </div>
    
    <div class="pg">
      <div class="box">
        <h3 class="hd">Thông số sản phẩm</h3>
        <div class="sp"><span>Danh mục</span><span style="color:var(--p)">TechMart › ${cats[p.cat][1]}</span></div>
        <div class="sp"><span>Thương hiệu</span><span><a data-brand-link="${p.brand}" style="color:var(--p)">${p.brand}</a></span></div>
        <div class="sp"><span>Nhà sản xuất</span><span>${p.brand} Official</span></div>
        <div class="sp"><span>Bảo hành</span><span>12 tháng chính hãng</span></div>
        <div class="sp"><span>Gửi từ</span><span>Thành phố Hà Nội</span></div>
        <h3 class="hd" style="margin-top:32px">Mô tả sản phẩm</h3>
        <p style="line-height:2; font-size:0.95rem">THÔNG TIN CHI TIẾT VỀ SẢN PHẨM<br>${p.name} – hàng chính hãng ${p.brand}, mới 100% nguyên seal.<br>- Thiết kế tinh tế, hiệu năng mạnh mẽ, độ bền cao.<br>- Hỗ trợ đổi trả trong 30 ngày nếu lỗi nhà sản xuất.<br>Shop ĐẢM BẢO:<br>- Chất lượng sản phẩm tốt.<br>- Sản phẩm được kiểm tra kỹ càng trước khi giao hàng.</p>
      </div>
      
      <div class="box" style="height:fit-content">
        <div class="mut" style="margin-bottom:16px; font-weight:600">Voucher của Shop</div>
        <div class="vo"><div><b style="color:var(--acc); font-size:1.1rem">Giảm 1k</b><div class="mut" style="margin-top:4px">Đơn tối thiểu 5k<br>HSD: 02.12.2026</div></div><button data-claim>Nhận</button></div>
        <div class="vo"><div><b style="color:var(--acc); font-size:1.1rem">Giảm 5%</b><div class="mut" style="margin-top:4px">Đơn tối thiểu 38k<br>HSD: 09.01.2027</div></div><button data-claim>Nhận</button></div>
        <div class="vo"><div><b style="color:var(--acc); font-size:1.1rem">Giảm 5k</b><div class="mut" style="margin-top:4px">Đơn tối thiểu 70k<br>HSD: 09.01.2027</div></div><button data-claim>Nhận</button></div>
      </div>
    </div>
    
    <div class="box" style="margin-top:24px">
      <h3 class="hd">Đánh giá sản phẩm</h3>
      <div class="rsum">
        <div><span class="big">4.9</span> <span style="font-size:1.2rem;font-weight:700">trên 5</span><div class="st" style="font-size:1.8rem; margin-top:4px">★★★★★</div></div>
        <div class="fl">
          <button data-star="0" class="sel">Tất cả</button>
          ${[5,4,3,2,1].map(k => `<button data-star="${k}">${k} Sao (${c(k)})</button>`).join('')}
        </div>
      </div>
      <div id="revList">${revHTML(0)}</div>
    </div>
  `;
  
  navigate('product');
  updateProductPrice();
}

$('page-product').addEventListener('click', e => {
  const t = e.target.closest('[data-th],[data-var],[data-qty],[data-star],[data-fav],[data-claim]');
  if (!t) return;
  const d = t.dataset;
  if ('th' in d) {
    const variantIndex = [...$('page-product').querySelectorAll('[data-var]')].findIndex(b => b.classList.contains('sel'));
    $('mainImg').src = getProductImage(curP, 560, d.th, variantIndex);
    t.parentElement.querySelectorAll('img').forEach(i => i.classList.toggle('on', i === t));
  } else if ('var' in d) {
    t.parentElement.querySelectorAll('button').forEach(b => {
      b.classList.toggle('sel', b === t);
      b.setAttribute('aria-pressed', b === t);
    });
    document.dispatchEvent(new CustomEvent('tm:product-variant-change', {
      detail: { productId: curP.id, variantIndex: +d.var }
    }));
    updateProductPrice();
  } else if (d.qty) {
    const q = $('qty'); q.textContent = Math.max(1, +q.textContent + +d.qty);
    updateProductPrice();
  } else if (d.star !== undefined) {
    t.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('sel', b === t));
    $('revList').innerHTML = revHTML(+d.star);
  } else if ('fav' in d) {
    const on = t.dataset.on = t.dataset.on ? '' : '1';
    t.firstChild.textContent = on ? '♥ Yêu thích (' : '♡ Yêu thích (';
    $('fc').textContent = on ? 8 : 7;
  } else if ('claim' in d) {
    t.textContent = 'Đã nhận';
  }
});

// ============================================================
// 8. ROUTER ĐIỀU HƯỚNG & CÁC SỰ KIỆN KHÁC
// ============================================================
function navigate(r) {
  if (!document.getElementById('page-' + r)) r = 'home';
  document.querySelectorAll('.page-view').forEach(p => p.classList.remove('active'));
  $('page-' + r).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (r === 'promotions') countdown();
}

document.addEventListener('click', e => {
  const isAction = e.target.closest('.product-card, [data-product], [data-brand], [data-brand-link], .add-cart, .btn.o, .btn.s');
  if (false) {
    e.preventDefault(); e.stopPropagation(); ov.classList.add('active'); return;
  }

  const brandCard = e.target.closest('[data-brand]');
  if (brandCard) { e.preventDefault(); openBrandDetail(brandCard.dataset.brand); return; }

  const brandLink = e.target.closest('[data-brand-link]');
  if (brandLink) { e.preventDefault(); openBrandDetail(brandLink.dataset.brandLink); return; }

  const pc = e.target.closest('.product-card,[data-product]');
  if (pc && !e.target.closest('.wishlist-btn,.add-cart')) {
    e.preventDefault(); openProduct(pc.dataset.id || pc.dataset.product); return;
  }

  const el = e.target.closest('[data-route]');
  if (el) { e.preventDefault(); navigate(el.dataset.route); }
  
  const w = e.target.closest('.wishlist-btn');
  if (w) { w.classList.toggle('active'); w.textContent = w.classList.contains('active') ? '♥' : '♡'; }
  
  const q = e.target.closest('.faq-q');
  if (q) {
    const a = q.nextElementSibling;
    a.style.display = a.style.display === 'block' ? 'none' : 'block';
  }
});

function countdown() {
  clearInterval(cdi);
  let s = 2 * 3600 + 45 * 60 + 30;
  cdi = setInterval(() => {
    if (s <= 0) return clearInterval(cdi);
    s--;
    $('cdH').textContent = String(Math.floor(s / 3600)).padStart(2, '0');
    $('cdM').textContent = String(Math.floor(s % 3600 / 60)).padStart(2, '0');
    $('cdS').textContent = String(s % 60).padStart(2, '0');
  }, 1000);
}

// ============================================================
// 9. AI HỖ TRỢ KHÁCH HÀNG
// ============================================================
const aiChatBtn = document.getElementById('aiChatBtn');
const aiChatBox = document.getElementById('aiChatBox');
const aiMessages = document.getElementById('aiMessages');
const aiInput = document.getElementById('aiInput');

aiChatBtn.onclick = () => { aiChatBox.classList.toggle('active'); };
document.getElementById('closeAi').onclick = () => { aiChatBox.classList.remove('active'); };

function normalizeText(text) {
  return text.toLowerCase()
    .replace(/[.,!?;:()"']/g, '')
    .replace(/\b(ko|k|hok|khong|khum)\b/g, 'không')
    .replace(/\b(mik|mình|tôi|tớ|em|anh|chi|chị)\b/g, 'tôi')
    .replace(/\b(nhé|ạ|ơi|với|giúp|dùm|hộ|đc|được|cần|muốn)\b/g, '')
    .replace(/\s+/g, ' ').trim();
}

function extractPrice(text) {
  const priceKeywords = { 'triệu': 1000000, 'củ': 1000000, 'tr': 1000000, 'nghìn': 1000, 'k': 1000, 'ngàn': 1000, 'tỷ': 1000000000 };
  let priceLimit = null, isAbove = false;
  const match = text.match(/(\d+)\s*(triệu|củ|tr|nghìn|k|ngàn|tỷ)/);
  if (match) {
    const num = parseInt(match[1]);
    const unit = match[2];
    priceLimit = num * (priceKeywords[unit] || 1);
    if (text.includes('trên') || text.includes('hơn') || text.includes('cao hơn')) isAbove = true;
  }
  return { limit: priceLimit, isAbove };
}

function findProductsByIntent(text) {
  const cleanText = normalizeText(text);
  let results = [...products];
  let intentMsg = "Dưới đây là các sản phẩm phù hợp với nhu cầu của bạn:";
  
  const matchedBrand = Object.keys(BRAND_DEFS).find(brand => cleanText.includes(brand.toLowerCase()));
  if (matchedBrand) {
    results = results.filter(p => p.brand === matchedBrand);
    intentMsg = `Các sản phẩm của thương hiệu ${matchedBrand} tại TechMart:`;
  }

  const catKeywords = {
    'laptop': ['laptop', 'máy tính', 'pc', 'macbook'],
    'phone': ['điện thoại', 'smartphone', 'iphone', 'samsung', 'phone'],
    'audio': ['tai nghe', 'loa', 'âm thanh', 'headphone', 'earbuds'],
    'component': ['linh kiện', 'vga', 'card', 'cpu', 'ram', 'ssd', 'mainboard'],
    'monitor': ['màn hình', 'monitor', 'display']
  };
  
  for (const [cat, keywords] of Object.entries(catKeywords)) {
    if (keywords.some(kw => cleanText.includes(kw))) {
      results = results.filter(p => p.cat === cat);
      if (!matchedBrand) intentMsg = `Các sản phẩm ${cats[cat][1]} nổi bật:`;
      break;
    }
  }

  const priceData = extractPrice(cleanText);
  if (priceData.limit) {
    if (priceData.isAbove) {
      results = results.filter(p => p.priceVal >= priceData.limit);
      intentMsg = `Các sản phẩm có giá trên ${priceData.limit.toLocaleString('vi-VN')}đ:`;
    } else {
      results = results.filter(p => p.priceVal <= priceData.limit);
      intentMsg = `Các sản phẩm có giá dưới ${priceData.limit.toLocaleString('vi-VN')}đ:`;
    }
  }

  if (results.length === 0) {
    results = products.filter(p => p.hot || p.best).slice(0, 4);
    intentMsg = "Tôi không tìm thấy sản phẩm chính xác, nhưng đây là các mẫu HOT/BEST đang bán chạy:";
  } else {
    results.sort((a, b) => (b.best - a.best) || (b.hot - a.hot));
  }

  return { results: results.slice(0, 3), intentMsg };
}

function compareProducts(text) {
  const cleanText = normalizeText(text);
  const matchedProducts = products.filter(p => cleanText.includes(p.name.toLowerCase()));
  
  if (matchedProducts.length < 2) {
    const keywords = ['iphone', 'samsung', 'macbook', 'asus', 'dell', 'sony', 'xiaomi'];
    const foundBrands = keywords.filter(k => cleanText.includes(k));
    if (foundBrands.length >= 2) {
      const p1 = products.find(p => p.brand.toLowerCase().includes(foundBrands[0]));
      const p2 = products.find(p => p.brand.toLowerCase().includes(foundBrands[1]));
      if (p1 && p2) return { p1, p2 };
    }
  }
  
  if (matchedProducts.length >= 2) return { p1: matchedProducts[0], p2: matchedProducts[1] };
  return null;
}

window.sendAiMessage = function() {
  const text = aiInput.value.trim();
  if (!text) return;
  
  aiMessages.innerHTML += `<div class="ai-msg user">${esc(text)}</div>`;
  aiInput.value = '';
  aiMessages.scrollTop = aiMessages.scrollHeight;
  
  setTimeout(() => {
    let reply = "";
    let results = [];
    const lower = normalizeText(text);
    
    if (lower.includes('chào') || lower.includes('hello') || lower.includes('hi') || lower.includes('alo')) {
      reply = "Xin Chào bạn cần tôi giúp điều gì?";
    }
    else if (lower.includes('so sánh') || lower.includes(' vs ') || lower.includes(' với ')) {
      const comp = compareProducts(text);
      if (comp) {
        const { p1, p2 } = comp;
        reply = `<b>⚖️ So sánh nhanh:</b><br><br>
        <b>1. ${p1.name} (${p1.brand})</b><br>
        - Giá: <span style="color:var(--acc);font-weight:800">${p1.price}</span><br>
        - Đánh giá: ★ ${pMeta(p1).r}<br><br>
        <b>2. ${p2.name} (${p2.brand})</b><br>
        - Giá: <span style="color:var(--acc);font-weight:800">${p2.price}</span><br>
        - Đánh giá: ★ ${pMeta(p2).r}<br><br>
        <i>* Gợi ý: ${p1.priceVal < p2.priceVal ? `${p1.name} có giá tốt hơn.` : `${p2.name} có giá tốt hơn.`}</i>`;
        results = [p1, p2];
      } else {
        reply = "Bạn muốn so sánh 2 sản phẩm nào? Vui lòng ghi rõ tên (VD: 'so sánh iPhone 15 và Samsung S24').";
      }
    }
    else if (lower.includes('tư vấn') || lower.includes('gợi ý') || lower.includes('tốt hơn') || lower.includes('cao cấp')) {
      results = products.filter(p => p.priceVal > 25000000).slice(0, 3);
      reply = "Nếu bạn muốn một sản phẩm cao cấp hơn, tôi gợi ý các mẫu Flagship sau:";
    }
    else if (products.some(p => lower.includes(p.name.toLowerCase()))) {
      const p = products.find(p => lower.includes(p.name.toLowerCase()));
      results = [p];
      reply = `<b>📱 ${p.name}</b><br>- Danh mục: ${cats[p.cat][1]}<br>- Thương hiệu: ${p.brand}<br>- Bảo hành: 12 tháng<br>- Giá: <span style="color:var(--acc);font-weight:800">${p.price}</span><br><br><i>Bạn có muốn mua sản phẩm này không?</i>`;
    }
    else {
      const found = findProductsByIntent(text);
      results = found.results;
      reply = found.intentMsg;
    }
    
    let html = `<div class="ai-msg bot">${reply}`;
    if (results.length > 0) {
      html += `<div style="margin-top:8px; display:flex; flex-direction:column; gap:8px">`;
      results.forEach(p => {
        html += `<div style="background:var(--card); padding:8px; border-radius:8px; display:flex; gap:8px; align-items:center; cursor:pointer; border:1px solid var(--line)" onclick="openProduct(${p.id})">
          <img src="${getProductImage(p, 50)}" alt="" style="width:40px;height:40px;border-radius:4px;object-fit:contain">
          <div style="font-size:0.8rem;font-weight:700">${p.name}<br><span style="color:var(--acc)">${p.price}</span></div>
        </div>`;
      });
      html += `</div>`;
    }
    html += `</div>`;
    
    aiMessages.innerHTML += html;
    aiMessages.scrollTop = aiMessages.scrollHeight;
  }, 800);
};

// ============================================================
// 10. TÍNH NĂNG THANH TOÁN (CHECKOUT)
// ============================================================
let checkoutItems = [];

window.startCheckout = function(id, e) {
  if(e) e.stopPropagation();
  
  
  const p = products.find(pr => pr.id === +id);
  if (!p) return;

  const isProductDetail = curP && curP.id === p.id && document.getElementById('page-product').classList.contains('active');
  const variantIndex = isProductDetail ? selectedProductVariantIndex() : 0;
  const qtyElement = isProductDetail ? document.getElementById('qty') : null;
  const qty = qtyElement ? Math.max(1, Number.parseInt(qtyElement.textContent, 10) || 1) : 1;
  const unitPrice = productVariantPrice(p, variantIndex);
  checkoutItems = [{
    ...p,
    qty,
    variantIndex,
    variantLabel: productVariantLabel(p, variantIndex),
    priceVal: unitPrice,
    price: unitPrice.toLocaleString('vi-VN') + 'đ'
  }];
  
  renderCheckoutItems();
  navigate('checkout');
};

function renderCheckoutItems() {
  let total = 0;
  let html = '';
  
  if (checkoutItems.length === 0) {
    html = '<p style="text-align:center;color:var(--mut)">Chưa có sản phẩm nào.</p>';
  } else {
    checkoutItems.forEach((item) => {
      total += item.priceVal * item.qty;
      html += `
        <div class="order-summary-item">
          <img src="${getProductImage(item, 100)}" alt="">
          <div style="flex:1">
            <div style="font-weight:700;font-size:0.9rem">${item.name}</div>
              ${item.variantLabel ? `<div style="font-size:0.8rem;color:var(--mut)">Phân loại: ${item.variantLabel}</div>` : ''}
              <div style="font-size:0.8rem;color:var(--mut)">SL: ${item.qty}</div>
          </div>
          <div style="font-weight:800;color:var(--acc)">${item.price}</div>
        </div>
      `;
    });
  }
  
  document.getElementById('checkoutItems').innerHTML = html;
  document.getElementById('checkoutTotal').textContent = total.toLocaleString('vi-VN') + 'đ';
}

window.placeOrder = function() {
  const name = document.querySelector('#page-checkout input[type="text"]').value;
  const phone = document.querySelector('#page-checkout input[type="tel"]').value;
  const address = document.querySelector('#page-checkout textarea').value;
  
  if (!name || !phone || !address) {
    alert('Vui lòng nhập đầy đủ thông tin giao hàng (Họ tên, SĐT, Địa chỉ).');
    return;
  }

  const totalStr = document.getElementById('checkoutTotal').textContent;
  
  checkoutItems = [];
  
  showOrderOK(name, totalStr, address, phone);
  
  navigate('home');
};

// ===== SẢN PHẨM ĐÃ XEM, GỢI Ý TƯƠNG TỰ, THÊM VÀO GIỎ TRÊN TRANG CHI TIẾT =====
let recent = [];
function renderRecent() {
  document.getElementById('recentSec').style.display = recent.length ? 'block' : 'none';
  document.getElementById('recentRow').innerHTML = recent.map(id => flCard(products[id], false)).join('');
}
const _openProduct = openProduct;
openProduct = function (id) {
  _openProduct(id);
  const p = products[+id]; if (!p) return;
  recent = [p.id, ...recent.filter(x => x != p.id)].slice(0, 8); renderRecent();
  const im = document.getElementById('mainImg'); if (im) { const w = document.createElement('div'); w.className = 'zoomwrap'; im.replaceWith(w); w.appendChild(im); }
  const pb = document.querySelector('#page-product .pbox');
  if (pb) { const d = new Date(Date.now() + (2 + p.id % 3) * 864e5), dn = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'][d.getDay()];
    pb.insertAdjacentHTML('afterend', `<div class="deliv">🚚 Nhận hàng dự kiến: <b>${dn}, ${d.getDate()}/${d.getMonth() + 1}</b> · Đổi trả miễn phí 30 ngày</div><div class="stock">🔥 Chỉ còn ${3 + p.id % 9} sản phẩm · ${pMeta(p).v} người đã mua</div>${instBox(p)}<div class="live">👀 <b id="liveN">${8 + p.id % 25}</b> người đang xem sản phẩm này</div>`); }
  const bs = document.querySelector('#page-product .btn.s');
  if (bs) bs.insertAdjacentHTML('beforebegin', `<button class="btn o" onclick="addToCart(${p.id}, event, +document.getElementById('qty').textContent)">🛍️ Thêm vào giỏ</button>`);
  const sim = products.filter(x => x.cat === p.cat && x.id !== p.id).slice((p.id * 3) % 40, (p.id * 3) % 40 + 8);
  document.getElementById('page-product').insertAdjacentHTML('beforeend', `<div class="sim"><h2 class="h2">🔎 Sản phẩm tương tự</h2><div class="flash-row rec-row">${sim.map(x => flCard(x, false)).join('')}</div></div>`);
};
const _startCheckout = window.startCheckout;
window.startCheckout = function (id, e) { fromCart = false; _startCheckout(id, e); };
const _placeOrder = window.placeOrder;
window.placeOrder = function () {
  const was = fromCart, had = checkoutItems.length; _placeOrder();
  if (had && !checkoutItems.length) toast('📦 Mã đơn: ' + (window.__lastCode || '') + ' – tra cứu ở mục Tra cứu đơn hàng');
  if (!checkoutItems.length && was) { cart = []; fromCart = false; updateCart(); }
};

// ===== XEM NHANH, YÊU THÍCH, LỌC/SẮP XẾP, GIAO DIỆN TỐI, THÔNG BÁO MUA HÀNG =====
function quickView(id, e) {
  if (e) e.stopPropagation();
  const p = products[+id], m = pMeta(p);
  document.getElementById('qvBody').innerHTML = `<div class="qv-img"><img src="${getProductImage(p, 400)}" alt=""></div><div class="qv-info"><div class="product-brand">${p.brand}</div><h3>${p.name}</h3><div class="p-meta" style="justify-content:flex-start;gap:14px"><span class="p-star">★ ${m.r}</span><span>Đã bán ${m.s}</span></div><span class="pr">${p.price}${oldPrice(p)}</span><ul><li>✔ Chính hãng 100%, nguyên seal</li><li>✔ Bảo hành 12 tháng</li><li>✔ Đổi trả miễn phí 30 ngày</li></ul><div class="qv-btns"><button class="btn s" onclick="closeQv();startCheckout(${p.id}, event)">Mua ngay</button><button class="btn o" onclick="addToCart(${p.id}, event)">🛒 Thêm vào giỏ</button><button class="btn o" onclick="qvDetail(${p.id})">Chi tiết</button></div></div>`;
  document.getElementById('qv').classList.add('active');
}
const closeQv = () => document.getElementById('qv').classList.remove('active');
function qvDetail(id) { closeQv();  openProduct(id); }
document.getElementById('closeQv').onclick = closeQv;
document.getElementById('qv').onclick = e => { if (e.target.id === 'qv') closeQv(); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeQv(); toggleCart(false); } });

document.addEventListener('click', e => {
  const w = e.target.closest('.wishlist-btn'); if (!w) return;
  const c = w.closest('.product-card'); if (!c) return;
  w.classList.contains('active') ? wish.add(+c.dataset.id) : wish.delete(+c.dataset.id);
  document.getElementById('wishCount').textContent = wish.size;
  saveState(); if (w.classList.contains('active')) toast('♥ Đã thêm vào yêu thích');
});
document.getElementById('openWish').onclick = () => {
  document.getElementById('wishGrid').innerHTML = wish.size ? [...wish].map(id => card(products[id])).join('') : '<p style="grid-column:1/-1;text-align:center;padding:50px;color:var(--mut)">Bạn chưa có sản phẩm yêu thích nào. Bấm ♡ trên sản phẩm để lưu lại nhé!</p>';
  navigate('wishlist');
};

Object.keys(cats).forEach(k => {
  const grid = document.querySelector('#page-' + k + ' .product-grid'); if (!grid) return;
  const brands = [...new Set(products.filter(p => p.cat === k && !(k === 'laptop' && p.brand === 'iPhone')).map(p => p.brand))].sort();
  grid.insertAdjacentHTML('beforebegin', `<div class="toolbar"><select data-sort><option value="">Sắp xếp: Mặc định</option><option value="asc">Giá thấp → cao</option><option value="desc">Giá cao → thấp</option><option value="hot">Bán chạy nhất</option><option value="sale">Giảm giá nhiều</option></select><select data-brandsel><option value="">Tất cả thương hiệu</option>${brands.map(b => `<option>${b}</option>`).join('')}</select><span class="cnt"></span></div>`);
  const bar = grid.previousElementSibling, draw = () => {
    const so = bar.querySelector('[data-sort]').value, br = bar.querySelector('[data-brandsel]').value;
    let l = products.filter(p => p.cat === k && !(k === 'laptop' && p.brand === 'iPhone') && (!br || p.brand === br));
    if (so === 'asc') l.sort((a, b) => a.priceVal - b.priceVal); if (so === 'desc') l.sort((a, b) => b.priceVal - a.priceVal);
    if (so === 'hot') l.sort((a, b) => pMeta(b).v - pMeta(a).v);
    if (so === 'sale') l.sort((a, b) => (parseInt(b.badge.slice(1)) || 0) - (parseInt(a.badge.slice(1)) || 0));
    bar.querySelector('.cnt').textContent = l.length + ' sản phẩm'; grid.innerHTML = l.slice(0, 80).map(card).join('');
  };
  bar.addEventListener('change', draw); draw();
});

document.documentElement.dataset.theme = 'light';

window.addEventListener('scroll', () => { document.getElementById('prog').style.width = (scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight) * 100) + '%'; });
const spN = ['Minh Anh', 'Quốc Bảo', 'Thu Hà', 'Văn Long', 'Ngọc Trâm', 'Đức Thịnh', 'Phương Linh', 'Hoàng Nam'], spC = ['TP.HCM', 'Hà Nội', 'Đà Nẵng', 'Cần Thơ', 'Biên Hòa', 'Hải Phòng', 'Nha Trang'];
function showSP() {
  const p = products[Math.floor(Math.random() * products.length)], el = document.getElementById('sp');
  el.innerHTML = `<img src="${getProductImage(p, 100)}" alt=""><div><b>${spN[Math.floor(Math.random() * spN.length)]}</b> ở ${spC[Math.floor(Math.random() * spC.length)]} vừa mua<br><span style="color:var(--p);font-weight:700">${p.name}</span></div>`;
  el.classList.add('show'); setTimeout(() => el.classList.remove('show'), 4500);
}
setTimeout(() => { showSP(); setInterval(showSP, 16000); }, 9000);

// ===== SO SÁNH, TRẢ GÓP, TOP BÁN CHẠY, TRA CỨU ĐƠN, VÒNG QUAY, THANH ĐIỀU HƯỚNG MOBILE =====
const fmt = n => n.toLocaleString('vi-VN');
function instBox(p) { return `<div class="inst"><b>💳 Trả góp 0% – duyệt nhanh 5 phút</b><div class="inst-r">${[6, 12].map(m => `<span>${m} tháng: <b style="color:var(--acc)">${fmt(Math.round(p.priceVal * .7 / m))}đ/tháng</b></span>`).join('')}<small>Trả trước 30% = ${fmt(Math.round(p.priceVal * .3))}đ</small></div></div>`; }
function drawCmp() {
  document.getElementById('cmpImgs').innerHTML = cmp.map(id => `<img src="${getProductImage(products[id], 80)}" alt="">`).join('');
  document.getElementById('cmpGo').disabled = cmp.length < 2; document.getElementById('cmpGo').textContent = `So sánh (${cmp.length})`;
  document.getElementById('cmpBar').classList.toggle('show', cmp.length > 0);
  document.querySelectorAll('.cmp-btn').forEach(b => { const c = b.closest('.product-card'); if (c) b.classList.toggle('on', cmp.includes(+c.dataset.id)); });
}
function toggleCmp(id, e) {
  if (e) e.stopPropagation(); id = +id; const i = cmp.indexOf(id);
  if (i >= 0) cmp.splice(i, 1); else if (cmp.length >= 3) { toast('Chỉ so sánh tối đa 3 sản phẩm'); return; } else cmp.push(id);
  drawCmp();
}
function clearCmp() { cmp.length = 0; drawCmp(); }
function openCmp() {
  const L = cmp.map(id => products[id]), low = Math.min(...L.map(p => p.priceVal));
  const row = (t, f) => `<tr><th>${t}</th>${L.map(p => `<td>${f(p)}</td>`).join('')}</tr>`;
  document.getElementById('cmpBody').innerHTML = `<table class="cmp-t">${row('Ảnh', p => `<img src="${getProductImage(p, 200)}" alt="">`)}${row('Tên', p => `<b>${p.name}</b>`)}${row('Giá', p => `<span class="pr2">${p.price}</span>${p.priceVal === low ? '<br><span class="cmp-best">✔ Giá tốt nhất</span>' : ''}`)}${row('Thương hiệu', p => p.brand)}${row('Danh mục', p => cats[p.cat][1])}${row('Đánh giá', p => `<span class="p-star">★ ${pMeta(p).r}</span>`)}${row('Đã bán', p => pMeta(p).s)}${row('Bảo hành', p => '12 tháng chính hãng')}${row('Trả góp 12T', p => fmt(Math.round(p.priceVal * .7 / 12)) + 'đ/tháng')}${row('', p => `<button class="btn s" style="padding:10px 18px;font-size:.85rem" onclick="document.getElementById('cmpM').classList.remove('active');startCheckout(${p.id}, event)">Mua ngay</button>`)}</table>`;
  document.getElementById('cmpM').classList.add('active');
}
document.getElementById('closeCmp').onclick = () => document.getElementById('cmpM').classList.remove('active');
document.getElementById('cmpM').onclick = e => { if (e.target.id === 'cmpM') e.target.classList.remove('active'); };

function trackOrder() {
  const c = document.getElementById('trkIn').value.trim().toUpperCase(); if (!c) { toast('Vui lòng nhập mã đơn hàng'); return; }
  const st = 1 + stringToHash(c) % 4, S = [['📝', 'Đã đặt hàng'], ['📦', 'Đang xử lý'], ['🚚', 'Đang giao'], ['✅', 'Đã giao']];
  document.getElementById('trkRes').innerHTML = `<p style="margin-top:18px">Mã đơn: <b>${c}</b> · Trạng thái: <b style="color:var(--ok)">${S[st - 1][1]}</b></p><div class="trk">${S.map((x, i) => `<div class="${i < st ? 'ok' : ''}"><i>${x[0]}</i>${x[1]}</div>`).join('')}</div>`;
}
document.getElementById('trkIn').addEventListener('keydown', e => { if (e.key === 'Enter') trackOrder(); });

const PR = [{ t: '50K', c: 'TECH50' }, { t: '10%', c: 'GIAM10' }, { t: '5%', c: 'TECHMART' }, { t: '🍀', c: null }, { t: '100K', c: 'LUCKY100' }, { t: '🚚', c: 'FREESHIP' }];
COUPONS.LUCKY100 = { t: 'f', v: 100000 }; COUPONS.FREESHIP = { t: 'f', v: 30000 };
const wh = document.getElementById('wh'); let spun = false, rot = 0;
wh.innerHTML = PR.map((x, i) => `<span style="transform:translate(-50%,-50%) rotate(${i * 60 + 30}deg) translateY(-88px)">${x.t}</span>`).join('');
document.getElementById('wheelBtn').onclick = () => document.getElementById('wheelM').classList.add('active');
document.getElementById('closeWheel').onclick = () => document.getElementById('wheelM').classList.remove('active');
document.getElementById('wheelM').onclick = e => { if (e.target.id === 'wheelM') e.target.classList.remove('active'); };
document.getElementById('spinBtn').onclick = function () {
  if (spun) return; spun = true; this.disabled = true; this.style.opacity = .5;
  const i = Math.floor(Math.random() * 6); rot += 360 * 5 + (360 - (i * 60 + 30)) + (Math.random() * 30 - 15) - (rot % 360);
  wh.style.transform = `rotate(${rot}deg)`;
  setTimeout(() => { const r = PR[i], el = document.getElementById('whRes');
    if (r.c) { el.innerHTML = `🎉 Chúc mừng! Mã của bạn: <span style="color:var(--acc)">${r.c}</span><br><small style="color:var(--mut)">Đã điền sẵn vào giỏ hàng</small>`; document.getElementById('cpnIn').value = r.c; toast('🎁 Bạn nhận được mã ' + r.c); }
    else el.textContent = 'Chúc bạn may mắn lần sau! 🍀'; }, 4400);
};

document.getElementById('mbCart').onclick = () => toggleCart(true);
document.getElementById('mbWish').onclick = () => document.getElementById('openWish').onclick();
document.getElementById('mbAcc').onclick = () => { if (!isLoggedIn) ov.classList.add('active'); else toast('👤 Bạn đã đăng nhập'); };
document.addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); si.focus(); } });
document.getElementById('wishCount').textContent = wish.size;

// ===== QUẢNG CÁO: BANNER, UTM, PIXEL, EXIT POPUP, GIỚI THIỆU, CÔNG CỤ =====
const ADS_CONFIG = { fbPixel: '', tiktokPixel: '', gaId: '' }; // Điền ID thật từ tài khoản quảng cáo của bạn
(function loadPixels() {
  const c = ADS_CONFIG;
  if (c.fbPixel) { !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js'); fbq('init', c.fbPixel); fbq('track', 'PageView'); }
  if (c.gaId) { const g = document.createElement('script'); g.async = true; g.src = 'https://www.googletagmanager.com/gtag/js?id=' + c.gaId; document.head.appendChild(g); window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); }; gtag('js', new Date()); gtag('config', c.gaId); }
  if (c.tiktokPixel) { !function (w, d, t) { w.TiktokAnalyticsObject = t; var q = w[t] = w[t] || []; q.methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie']; q.setAndDefer = function (t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))); }; }; for (var i = 0; i < q.methods.length; i++) q.setAndDefer(q, q.methods[i]); q.load = function (e, n) { var u = 'https://analytics.tiktok.com/i18n/pixel/events.js'; q._i = q._i || {}; q._i[e] = []; q._i[e]._u = u; q._t = q._t || {}; q._t[e] = +new Date; q._o = q._o || {}; q._o[e] = n || {}; var o = document.createElement('script'); o.type = 'text/javascript'; o.async = !0; o.src = u + '?sdkid=' + e + '&lib=' + t; var a = document.getElementsByTagName('script')[0]; a.parentNode.insertBefore(o, a); }; q.load(c.tiktokPixel); q.page(); }(window, document, 'ttq'); }
})();
const qs = new URLSearchParams(location.search), utm = { src: qs.get('utm_source'), cmp: qs.get('utm_campaign'), ref: qs.get('ref') };
const evs = [], EVM = { ViewContent: ['ViewContent', 'ViewContent', 'view_item'], AddToCart: ['AddToCart', 'AddToCart', 'add_to_cart'], InitiateCheckout: ['InitiateCheckout', 'InitiateCheckout', 'begin_checkout'], Purchase: ['Purchase', 'CompletePayment', 'purchase'] };
window.dataLayer = window.dataLayer || [];
function trk(ev, d = {}) {
  const o = { event: ev, ...d, currency: 'VND', source: utm.src || 'direct' }; evs.unshift({ ...o, t: new Date().toLocaleTimeString('vi-VN') }); dataLayer.push(o);
  try { const m = EVM[ev]; if (window.fbq) fbq('track', m[0], d); if (window.ttq) ttq.track(m[1], d); if (window.gtag) gtag('event', m[2], d); } catch (e) {}
  const el = document.getElementById('evLog'); if (el) el.innerHTML = evs.slice(0, 15).map(x => `<div class="ev"><b>${x.event}</b><span>${x.t} · nguồn: ${x.source}${x.name ? ' · ' + x.name : ''}${x.value ? ' · ' + fmt(x.value) + 'đ' : ''}</span></div>`).join('');
}
const _atc = addToCart; addToCart = function (id, e, q) { const n = cart.reduce((a, c) => a + c.qty, 0); _atc(id, e, q); if (cart.reduce((a, c) => a + c.qty, 0) > n) trk('AddToCart', { name: products[+id].name, value: products[+id].priceVal }); };
const _opx = openProduct; openProduct = function (id) { _opx(id); if (products[+id]) trk('ViewContent', { name: products[+id].name, value: products[+id].priceVal }); };
const _scx = window.startCheckout; window.startCheckout = function (id, e) { if (products[+id]) trk('InitiateCheckout', { name: products[+id].name, value: products[+id].priceVal }); _scx(id, e); };
const _cfc = checkoutFromCart; checkoutFromCart = function () { if (cart.length) trk('InitiateCheckout', { value: cart.reduce((a, c) => a + cartItemUnitPrice(c) * c.qty, 0) }); _cfc(); };
const _pox = window.placeOrder; window.placeOrder = function () { window.__items = checkoutItems.map(c => ({ ...c })); const v = checkoutItems.reduce((a, c) => a + c.priceVal * c.qty, 0), had = checkoutItems.length; _pox(); if (had && !checkoutItems.length) trk('Purchase', { value: v }); };

const ADS = [
  { bg: 'linear-gradient(120deg,#4f46e5,#7c3aed)', t: 'iPhone 15 Series – Trả góp 0%', s: 'Thu cũ đổi mới, trợ giá đến 3 triệu', r: 'phone' },
  { bg: 'linear-gradient(120deg,#0f172a,#be123c)', t: 'Laptop Gaming RTX – Giảm đến 5 triệu', s: 'Tặng kèm chuột và balo cao cấp', r: 'laptop' },
  { bg: 'linear-gradient(120deg,#059669,#0ea5e9)', t: 'Tai nghe chống ồn – Mua 2 giảm 10%', s: 'Sony · Bose · JBL chính hãng', r: 'audio' },
  { bg: 'linear-gradient(120deg,#f59e0b,#f43f5e)', t: 'Flash Sale mỗi ngày', s: 'Giảm đến 40% – số lượng có hạn', r: 'promotions' }
];
document.getElementById('adcTrack').innerHTML = ADS.map(a => {
  return `<div class="adc-s" data-route="${a.r}" style="--ad-bg:${a.bg}" aria-label="Quảng cáo: ${a.t}">
    <div class="adc-color" style="background:${a.bg}" aria-hidden="true"></div>
    <div class="adc-copy"><span class="adc-tag">QUẢNG CÁO</span><h3>${a.t}</h3><p>${a.s}</p><span class="adc-cta">Xem ngay →</span></div>
  </div>`;
}).join('');
document.getElementById('adcDots').innerHTML = ADS.map((a, i) => `<button type="button" data-d="${i}" aria-label="Chuyển đến quảng cáo ${i + 1}: ${a.t}" aria-current="${i === 0 ? 'true' : 'false'}"></button>`).join('');
let adI = 0, adT;
const adCarousel = document.getElementById('adc');
const adVideo = document.getElementById('adcBgVideo');
let adCarouselVisible = false;
function syncAdVideo() {
  if (!adVideo) return;
  if (adCarouselVisible && !document.hidden && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    adVideo.play().catch(error => {
      if (error.name !== 'AbortError') console.error('Không thể tự phát video banner:', error);
    });
  } else {
    adVideo.pause();
    if (adVideo.readyState > 0) adVideo.currentTime = 0;
  }
}
function adShow(i) { adI = (i + ADS.length) % ADS.length; document.getElementById('adcTrack').style.transform = `translateX(-${adI * 100}%)`; document.querySelectorAll('#adcDots button').forEach((d, k) => { const active = k === adI; d.classList.toggle('on', active); d.setAttribute('aria-current', String(active)); }); }
function adGo(d) { adShow(adI + d); adAuto(); }
if (adVideo) {
  const adVideoObserver = new IntersectionObserver(entries => {
    adCarouselVisible = entries[0].isIntersecting;
    syncAdVideo();
  }, { threshold: .15 });
  adVideoObserver.observe(adCarousel);
}
function adAuto() { clearInterval(adT); if (document.hidden || adCarousel.matches(':hover') || adCarousel.contains(document.activeElement)) return; adT = setInterval(() => adShow(adI + 1), 5000); }
document.getElementById('adcDots').onclick = e => { const d = e.target.closest('[data-d]'); if (d) { adShow(+d.dataset.d); adAuto(); } };
adCarousel.addEventListener('mouseenter', () => clearInterval(adT));
adCarousel.addEventListener('mouseleave', adAuto);
adCarousel.addEventListener('focusin', () => clearInterval(adT));
adCarousel.addEventListener('focusout', e => { if (!adCarousel.contains(e.relatedTarget)) adAuto(); });
document.addEventListener('visibilitychange', () => { adAuto(); syncAdVideo(); });
adShow(0); adAuto();

Object.assign(COUPONS, { FB10: { t: 'p', v: 10 }, TIKTOK15: { t: 'p', v: 15 }, ZALO50: { t: 'f', v: 50000 }, GG5: { t: 'p', v: 5 }, BAN100: { t: 'f', v: 100000 }, EXIT15: { t: 'p', v: 15 } });
const CAMP = { facebook: ['FB10', 'Facebook'], tiktok: ['TIKTOK15', 'TikTok'], zalo: ['ZALO50', 'Zalo'], google: ['GG5', 'Google'] };
const bar = (t, b, fn) => { document.getElementById('campTxt').textContent = t; const bt = document.getElementById('campBtn'); bt.textContent = b; bt.onclick = fn; document.getElementById('campBar').classList.add('show'); };
document.getElementById('campX').onclick = () => document.getElementById('campBar').classList.remove('show');
const srcKey = (utm.src || '').toLowerCase();
if (utm.ref) { coupon = { ...COUPONS.BAN100, code: 'BAN100' }; updateCart(); bar('🤝 Bạn được bạn bè mời! Voucher 100.000đ đã tự áp dụng vào giỏ hàng.', 'Mua sắm ngay', () => document.getElementById('campX').click()); }
else if (CAMP[srcKey]) { const [code, nm] = CAMP[srcKey]; coupon = { ...COUPONS[code], code }; updateCart(); bar(`🎯 Chào bạn đến từ ${nm}! Mã ưu đãi ${code} đã tự áp dụng vào giỏ hàng.`, 'Xem giỏ hàng', () => toggleCart(true)); }
else if (cart.length) bar(`🛒 Bạn còn ${cart.reduce((a, c) => a + c.qty, 0)} sản phẩm trong giỏ hàng. Hoàn tất đơn để không bỏ lỡ ưu đãi!`, 'Xem giỏ hàng', () => toggleCart(true));
const T0 = document.title;
document.addEventListener('visibilitychange', () => { document.title = document.hidden && cart.length ? '🛒 Giỏ hàng đang chờ bạn!' : T0; });

let exitShown = false; const exitM = document.getElementById('exitM');
function showExit() { if (exitShown || !cart.length) return; exitShown = true; exitM.classList.add('active'); }
document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY < 5) showExit(); });
setTimeout(showExit, 70000);
document.getElementById('closeExit').onclick = () => exitM.classList.remove('active');
exitM.onclick = e => { if (e.target === exitM) exitM.classList.remove('active'); };
document.getElementById('exitGo').onclick = () => { coupon = { ...COUPONS.EXIT15, code: 'EXIT15' }; updateCart(); exitM.classList.remove('active'); toast('🎁 Đã áp dụng mã EXIT15 vào giỏ hàng'); };
setInterval(() => { const e = document.getElementById('liveN'); if (e) e.textContent = Math.max(3, +e.textContent + Math.floor(Math.random() * 5) - 2); }, 3500);

let refC = ''; try { refC = localStorage.getItem('tm_ref') || ''; } catch (e) {}
if (!refC) { refC = 'TM-' + Math.random().toString(36).slice(2, 6).toUpperCase(); try { localStorage.setItem('tm_ref', refC); } catch (e) {} }
const refLink = () => location.href.split('?')[0].split('#')[0] + '?utm_source=referral&utm_medium=friend&ref=' + refC;
document.getElementById('refCode').textContent = refC;
document.getElementById('refFb').href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(refLink());
function copyRef() { (navigator.clipboard ? navigator.clipboard.writeText(refLink()) : Promise.reject()).then(() => toast('✅ Đã sao chép link giới thiệu'), () => prompt('Sao chép link:', refLink())); }

const uB = () => { const q = new URLSearchParams({ utm_source: uSrc.value, utm_medium: uMed.value, utm_campaign: uCmp.value.trim().replace(/\s+/g, '_') }); uOut.value = location.href.split('?')[0].split('#')[0] + '?' + q; };
['uSrc', 'uMed', 'uCmp'].forEach(i => document.getElementById(i).addEventListener('input', uB)); uB();
function copyUtm() { (navigator.clipboard ? navigator.clipboard.writeText(uOut.value) : Promise.reject()).then(() => toast('✅ Đã sao chép link chiến dịch'), () => prompt('Sao chép link:', uOut.value)); }
function calcAd() {
  const B = +aB.value, C = +aC.value, R = +aR.value, O = +aO.value, M = +aM.value, k = C ? B / C : 0, od = k * R / 100, rev = od * O, roas = B ? rev / B : 0, pf = rev * M / 100 - B;
  aOut.innerHTML = [[Math.round(k).toLocaleString('vi-VN'), 'Lượt click'], [od.toFixed(1), 'Số đơn dự kiến'], [fmt(Math.round(rev)) + 'đ', 'Doanh thu'], [roas.toFixed(2) + 'x', 'ROAS'], [M ? (100 / M).toFixed(1) + 'x' : '–', 'ROAS hòa vốn'], [(pf < 0 ? '-' : '') + fmt(Math.abs(Math.round(pf))) + 'đ', pf < 0 ? 'Lỗ dự kiến' : 'Lãi dự kiến'], [od ? fmt(Math.round(B / od)) + 'đ' : '–', 'Chi phí mỗi đơn (CPA)']].map(x => `<div><b style="${x[1].includes('Lỗ') ? 'color:#dc2626' : ''}">${x[0]}</b><span>${x[1]}</span></div>`).join('');
}
['aB', 'aC', 'aR', 'aO', 'aM'].forEach(i => document.getElementById(i).addEventListener('input', calcAd)); calcAd();

// ===== MEGA MENU, TRANG CHI TIẾT NÂNG CAO, TÀI KHOẢN, ĐƠN HÀNG, LỊCH SỬ TÌM KIẾM =====
COUPONS.COMBO5 = { t: 'p', v: 5 };
const mega = document.getElementById('mega'), navEl = document.querySelector('.main-nav');
function fillMega(k) {
  const cnt = {}; products.filter(p => p.cat === k).forEach(p => cnt[p.brand] = (cnt[p.brand] || 0) + 1);
  const br = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a]).slice(0, 12), top = products.filter(p => p.cat === k).sort((a, b) => pMeta(b).v - pMeta(a).v).slice(0, 3);
  mega.innerHTML = `<div class="container mg"><div><h4>Thương hiệu nổi bật – ${cats[k][1]}</h4><div class="mg-b">${br.map(b => `<span data-brand="${b}"><img src="${brandLogo(b)}" alt="" onerror="this.style.display='none'">${b}</span>`).join('')}</div><a class="mg-all" data-route="${k}">Xem tất cả ${cats[k][1]} →</a></div><div><h4>🔥 Bán chạy nhất</h4><div class="mg-p">${top.map(p => flCard(p, false)).join('')}</div></div></div>`;
  mega.classList.add('show');
}
document.querySelectorAll('.nav-links a[data-route]').forEach(a => { const k = a.dataset.route; a.addEventListener('mouseenter', () => { if (cats[k]) fillMega(k); else mega.classList.remove('show'); }); });
navEl.addEventListener('mouseleave', () => mega.classList.remove('show'));
mega.addEventListener('click', () => mega.classList.remove('show'));

const SPECS = {
  phone: [['Màn hình', ['6.1" OLED 120Hz', '6.7" AMOLED 120Hz', '6.8" Dynamic AMOLED']], ['Chip xử lý', ['Snapdragon 8 Gen 3', 'Apple A17 Pro', 'Dimensity 9300']], ['RAM', ['8GB', '12GB', '16GB']], ['Bộ nhớ', ['128GB', '256GB', '512GB']], ['Camera sau', ['48MP + 12MP', '50MP + 12MP + 10MP', '200MP + 12MP']], ['Pin', ['4.500 mAh', '5.000 mAh', '5.500 mAh']]],
  laptop: [['CPU', ['Core i7-13700H', 'Ryzen 7 7840HS', 'Apple M3']], ['RAM', ['16GB', '32GB', '8GB']], ['Ổ cứng', ['SSD 512GB', 'SSD 1TB', 'SSD 256GB']], ['Màn hình', ['15.6" FHD 144Hz', '14" 2.8K OLED', '16" QHD+ 165Hz']], ['Card đồ họa', ['RTX 4060 8GB', 'RTX 4070 8GB', 'Tích hợp']], ['Pin', ['70Wh', '56Wh', '90Wh']]],
  component: [['Bảo hành', ['36 tháng', '24 tháng', '12 tháng']], ['Chuẩn kết nối', ['PCIe 4.0', 'DDR5', 'USB 3.2']], ['Công suất', ['650W', '850W', '450W']], ['Xuất xứ', ['Chính hãng', 'Nhập khẩu', 'Chính hãng']], ['Tình trạng', ['Mới 100%', 'Mới 100%', 'Mới 100%']]],
  audio: [['Kết nối', ['Bluetooth 5.3', 'USB-C / 3.5mm', 'Không dây 2.4GHz']], ['Thời lượng pin', ['30 giờ', '40 giờ', '24 giờ']], ['Chống ồn', ['ANC chủ động', 'Không', 'ANC + Ambient']], ['Trọng lượng', ['250g', '180g', '320g']], ['Chống nước', ['IPX4', 'IPX5', 'Không']]],
  monitor: [['Kích thước', ['27 inch', '32 inch', '24 inch']], ['Độ phân giải', ['4K UHD', '2K QHD', 'Full HD']], ['Tần số quét', ['144Hz', '165Hz', '60Hz']], ['Tấm nền', ['IPS', 'OLED', 'VA']], ['Cổng kết nối', ['HDMI 2.1 + DP', 'HDMI + USB-C', 'HDMI + VGA']]]
};
function bundleOf(p) {
  const pick = (cat, i) => { const l = products.filter(x => x.cat === cat && x.id !== p.id && x.priceVal < 3000000); return l.length ? l[(p.id + i) % l.length] : null; };
  return [pick(p.cat === 'audio' ? 'phone' : 'audio', 1), pick('component', 2)].filter(Boolean);
}
function addBundle(ids) {
  
  ids.forEach(i => {
    const it = cart.find(c => c.id == i && (Number(c.variantIndex) || 0) === 0);
    it ? it.qty++ : cart.push({
      id: +i,
      qty: 1,
      variantIndex: 0,
      variantLabel: productVariantLabel(products[i], 0),
      unitPrice: productVariantPrice(products[i], 0)
    });
  });
  if (!coupon) coupon = { ...COUPONS.COMBO5, code: 'COMBO5' };
  updateCart(); toast('🎁 Đã thêm combo vào giỏ – giảm 5% (COMBO5)'); toggleCart(true);
}
let rvStar = 5;
const _opz = openProduct;
openProduct = function (id) {
  _opz(id); const p = products[+id]; if (!p) return; const pp = document.getElementById('page-product');
  const bu = bundleOf(p), all = [p, ...bu], sum = all.reduce((a, x) => a + x.priceVal, 0), ids = all.map(x => x.id);
  const inst = pp.querySelector('.inst');
  if (inst && bu.length) inst.insertAdjacentHTML('afterend', `<div class="bundle"><h4>🎁 Mua kèm tiết kiệm – giảm thêm 5%</h4><div class="bd-r">${all.map((x, i) => `${i ? '<span class="bd-p">+</span>' : ''}<div class="bd-i"><img src="${getProductImage(x, 100)}" alt="">${x.name.slice(0, 22)}<br><span style="color:var(--acc)">${x.price}</span></div>`).join('')}<div class="bd-s"><s>${fmt(sum)}đ</s><b>${fmt(Math.round(sum * .95))}đ</b><button class="btn s" style="padding:9px 18px;font-size:.82rem;margin-top:6px" onclick="addBundle([${ids}])">Thêm combo vào giỏ</button></div></div></div>`);
  const sp = SPECS[p.cat] || [];
  pp.querySelector('.pg').insertAdjacentHTML('afterend', `<div class="box" style="margin-top:24px"><h3 class="hd">⚙️ Thông số kỹ thuật chi tiết</h3><table class="spec-t">${sp.map((r, i) => `<tr><td>${r[0]}</td><td>${r[1][(p.id + i) % r[1].length]}</td></tr>`).join('')}<tr><td>Thương hiệu</td><td>${p.brand}</td></tr><tr><td>Bảo hành</td><td>12 tháng chính hãng</td></tr></table><h3 class="hd" style="margin-top:28px">💬 Hỏi đáp</h3><div class="qa"><b>Sản phẩm có xuất hóa đơn VAT không?</b><span>Có, TechMart xuất hóa đơn VAT đầy đủ khi bạn yêu cầu lúc đặt hàng.</span></div><div class="qa"><b>Có hỗ trợ trả góp không?</b><span>Hỗ trợ trả góp 0% qua thẻ tín dụng và công ty tài chính, duyệt trong 5 phút.</span></div><div class="qa"><b>Đổi trả thế nào nếu lỗi?</b><span>Đổi mới trong 30 ngày nếu lỗi từ nhà sản xuất, miễn phí vận chuyển hai chiều.</span></div></div>`);
  const rl = document.getElementById('revList');
  if (rl) rl.insertAdjacentHTML('beforebegin', `<div class="rv-form"><b>✍️ Viết đánh giá của bạn</b><div><span class="rv-st" id="rvSt">${[1, 2, 3, 4, 5].map(n => `<i class="on" data-s="${n}">★</i>`).join('')}</span></div><textarea id="rvTx" rows="2" placeholder="Chia sẻ trải nghiệm của bạn về sản phẩm..."></textarea><button class="btn s" style="padding:10px 22px;font-size:.88rem" onclick="submitReview()">Gửi đánh giá</button></div>`);
  rvStar = 5;
  document.getElementById('stk').innerHTML = `<img src="${getProductImage(p, 100)}" alt=""><div class="n">${p.name}</div><span class="pr">${p.price}</span><button class="btn o" onclick="addToCart(${p.id}, event)">🛒 Thêm vào giỏ</button><button class="btn s" onclick="startCheckout(${p.id}, event)">Mua ngay</button>`;
  const o = document.getElementById('ld-prod'); if (o) o.remove();
  const ld = document.createElement('script'); ld.type = 'application/ld+json'; ld.id = 'ld-prod';
  ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Product', name: p.name, brand: { '@type': 'Brand', name: p.brand }, category: cats[p.cat][1], offers: { '@type': 'Offer', price: p.priceVal, priceCurrency: 'VND', availability: 'https://schema.org/InStock' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: pMeta(p).r, reviewCount: 235 } });
  document.head.appendChild(ld);
};
document.getElementById('page-product').addEventListener('click', e => {
  const st = e.target.closest('#rvSt i'); if (st) { rvStar = +st.dataset.s; document.querySelectorAll('#rvSt i').forEach(i => i.classList.toggle('on', +i.dataset.s <= rvStar)); }
  const h = e.target.closest('.helpful'); if (h && !h.dataset.d) { h.dataset.d = 1; h.textContent = '👍 Cảm ơn bạn! (' + (+h.dataset.n + 1) + ')'; }
});
function submitReview() {
  if (!isLoggedIn) { ov.classList.add('active'); return; }
  const t = document.getElementById('rvTx').value.trim(); if (t.length < 5) { toast('Vui lòng viết ít nhất 5 ký tự'); return; }
  const d = new Date(); REV.unshift([rvStar, 'ban_' + (window.__via || 'techmart').toLowerCase(), d.toISOString().slice(0, 10) + ' ' + d.toTimeString().slice(0, 5), esc(t)]);
  document.getElementById('revList').innerHTML = revHTML(0); document.getElementById('rvTx').value = ''; toast('⭐ Cảm ơn bạn đã đánh giá!');
}
window.addEventListener('scroll', () => document.getElementById('stk').classList.toggle('show', document.getElementById('page-product').classList.contains('active') && scrollY > 560));
const _nv = navigate; navigate = function (r) { _nv(r); document.getElementById('stk').classList.remove('show'); mega.classList.remove('show'); };

const _hl = window.handleLogin; window.handleLogin = function (pl) { window.__via = pl; _hl(pl); };
const getOrders = () => { try { return JSON.parse(localStorage.getItem('tm_orders') || '[]'); } catch (e) { return []; } };
function showOrderOK(name, totalStr, address, phone) {
  const code = 'TM' + Date.now().toString().slice(-6); window.__lastCode = code;
  const val = +totalStr.replace(/\D/g, ''), items = (window.__items || []).map(i => i.name + ' ×' + i.qty);
  const od = getOrders(); od.unshift({ code, date: new Date().toLocaleDateString('vi-VN'), val, items, status: 'Đang xử lý' });
  try { localStorage.setItem('tm_orders', JSON.stringify(od.slice(0, 30))); } catch (e) {}
  document.getElementById('okBody').innerHTML = `<div class="ck">✓</div><h3>Đặt hàng thành công!</h3><p>Cảm ơn <b>${esc(name)}</b>. TechMart sẽ liên hệ xác nhận trong ít phút.</p><div class="code">${code}</div><p>Tổng thanh toán: <b style="color:var(--acc)">${totalStr}</b></p><p>Giao đến: ${esc(address)} · ${esc(phone)}</p><p style="color:var(--ok);font-weight:700;margin-top:6px">🎁 Bạn nhận +${Math.floor(val / 10000)} điểm thưởng</p><div class="qv-btns" style="margin-top:20px;justify-content:center"><button class="btn o" onclick="document.getElementById('okM').classList.remove('active');document.getElementById('trkIn').value='${code}';navigate('track');trackOrder()">📦 Theo dõi đơn</button><button class="btn s" onclick="document.getElementById('okM').classList.remove('active')">Tiếp tục mua sắm</button></div>`;
  document.getElementById('okM').classList.add('active');
  for (let i = 0; i < 36; i++) { const c = document.createElement('span'); c.className = 'cf'; c.textContent = ['🎉', '✨', '🎊', '💜', '⭐'][i % 5]; c.style.left = Math.random() * 100 + 'vw'; c.style.animationDelay = Math.random() * .9 + 's'; document.body.appendChild(c); setTimeout(() => c.remove(), 4000); }
}
function renderAccount() {
  const od = getOrders(), spent = od.reduce((a, o) => a + o.val, 0), pts = Math.floor(spent / 10000), tier = pts >= 5000 ? '🥇 Vàng' : pts >= 1000 ? '🥈 Bạc' : '🥉 Thành viên';
  document.getElementById('accBody').innerHTML = `<div class="acc-top"><div class="acc-av">${window.__user ? window.__user.name[0].toUpperCase() : '😊'}</div><div><h2 style="font-weight:800">${esc((window.__user && window.__user.name) || 'Khách hàng TechMart')}</h2><div style="opacity:.9">Đăng nhập bằng ${window.__via || 'tài khoản'} · Hạng ${tier}</div></div><div style="margin-left:auto;text-align:right"><div style="font-size:.8rem;opacity:.85">Mã giới thiệu</div><b style="font-size:1.2rem">${refC}</b><br><button class="au-out" onclick="logout()">⎋ Đăng xuất</button></div></div><div class="acc-st"><div><b>${od.length}</b>Đơn hàng</div><div><b>${fmt(pts)}</b>Điểm thưởng</div><div><b>${wish.size}</b>Sản phẩm yêu thích</div></div><div class="box"><h3 class="hd">📦 Đơn hàng gần đây</h3>${od.length ? od.map(o => `<div class="ord"><b>${o.code}</b><span>${o.date}</span><span style="flex:1;min-width:160px">${o.items.join(', ').slice(0, 70)}</span><b style="color:var(--acc)">${fmt(o.val)}đ</b><button onclick="document.getElementById('trkIn').value='${o.code}';navigate('track');trackOrder()">Theo dõi</button></div>`).join('') : '<p style="color:var(--mut);padding:20px 0">Bạn chưa có đơn hàng nào. Hãy mua sắm và quay lại đây để xem lịch sử!</p>'}</div>`;
}
openL.onclick = () => { if (!isLoggedIn) ov.classList.add('active'); else { renderAccount(); navigate('account'); } };
document.getElementById('mbAcc').onclick = () => openL.onclick();

const hist = (() => { try { return JSON.parse(localStorage.getItem('tm_hist') || '[]'); } catch (e) { return []; } })();
function drawHist() { const k = si.value.trim(); document.getElementById('s5').style.display = !k && hist.length ? 'block' : 'none'; document.getElementById('hist').innerHTML = hist.map(h => `<div class="search-chip" data-h="${h.replace(/"/g, '')}">${esc(h)}</div>`).join(''); }
function saveHist() { const k = si.value.trim(); if (k.length < 2) return; const i = hist.indexOf(k); if (i >= 0) hist.splice(i, 1); hist.unshift(k); hist.length = Math.min(hist.length, 6); try { localStorage.setItem('tm_hist', JSON.stringify(hist)); } catch (e) {} }
si.addEventListener('input', drawHist); si.addEventListener('focus', drawHist);
si.addEventListener('keydown', e => { if (e.key === 'Enter') saveHist(); });
document.querySelector('.search-bar button').addEventListener('click', saveHist);
document.getElementById('hist').addEventListener('click', e => { const c = e.target.closest('[data-h]'); if (c) { si.value = c.dataset.h; si.dispatchEvent(new Event('input')); } });

// ===== BỐ CỤC MỚI: DANH MỤC NHANH, CHIP LỌC, SỐ LIỆU, BLOG, COOKIE, KHU VỰC, HIỆU ỨNG CUỘN =====
const QC = [['phone', '📱', 'Điện thoại', '#6366f1,#8b5cf6'], ['laptop', '💻', 'Laptop', '#0ea5e9,#6366f1'], ['component', '🖥️', 'Linh kiện', '#f59e0b,#f97316'], ['audio', '🎧', 'Âm thanh', '#ec4899,#f43f5e'], ['monitor', '🖵', 'Màn hình', '#8b5cf6,#ec4899'], ['promotions', '🔥', 'Khuyến mãi', '#ef4444,#f97316'], ['brands', '🏷️', 'Thương hiệu', '#334155,#64748b'], ['blog', '📰', 'Blog', '#14b8a6,#22c55e']];

let catF = 'all';
const chips = document.getElementById('catChips');
chips.innerHTML = '<button class="on" data-c="all">Tất cả</button>' + Object.keys(cats).map(k => `<button data-c="${k}">${cats[k][0]} ${QC.find(q => q[0] === k)[2]}</button>`).join('');
chips.onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; catF = b.dataset.c; chips.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); applyFilterAndRender(true); };
applyFilterAndRender = function (resetPage = true) {
  if (resetPage) currentPage = 1;
  let l = catF === 'all' ? [...products] : products.filter(p => p.cat === catF);
  if (currentFilter === 'sale') l = l.filter(p => p.badge && p.badge[0] === '-');
  else if (currentFilter === 'price-asc') l.sort((a, b) => a.priceVal - b.priceVal);
  else if (currentFilter === 'price-desc') l.sort((a, b) => b.priceVal - a.priceVal);
  filteredProducts = l; loadMoreBtn.style.display = ''; allGrid.innerHTML = ''; renderProductsChunk();
};

const BL = [['linear-gradient(135deg,#4f46e5,#a855f7)', 'Đánh giá', 'Đánh giá iPhone 15 Pro Max: có đáng nâng cấp?', 'Camera, chip A17 Pro và thời lượng pin sau 2 tuần sử dụng thực tế.', '6 phút đọc', '1592899677977-9c10ca588bbd', 'Điện thoại thông minh'], ['linear-gradient(135deg,#0f172a,#be123c)', 'Tư vấn', 'Build PC Gaming 30 triệu: cấu hình tối ưu 2026', 'Gợi ý CPU, VGA, RAM cân bằng để chơi mượt game AAA ở 2K.', '8 phút đọc', '1591488320449-011701bb6704', 'Linh kiện máy tính'], ['linear-gradient(135deg,#059669,#0ea5e9)', 'So sánh', 'MacBook Air M3 vs Pro M3: chọn máy nào?', 'So sánh hiệu năng, màn hình và giá để chọn đúng nhu cầu của bạn.', '5 phút đọc', '1517336714731-489689fd1ca8', 'Laptop trên bàn làm việc']];
document.getElementById('blogP').innerHTML = BL.map(b => `<div class="bp" data-route="blog"><img class="cv" src="https://images.unsplash.com/photo-${b[5]}?auto=format&fit=crop&w=960&q=85" alt="${b[6]}" loading="lazy" decoding="async"><div class="bd"><small>${b[1].toUpperCase()} · ${b[4]}</small><h3>${b[2]}</h3><p>${b[3]}</p></div></div>`).join('');

const ioR = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); ioR.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll('.perks,.marquee,.trio,.flash,.all-products-header,.ref,.cnt-sec,.testiS,.blogS').forEach(el => { el.classList.add('rv-up'); ioR.observe(el); });
const ioC = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; ioC.unobserve(e.target); const t = e.target, n = +t.dataset.n, d = t.dataset.d ? 1 : 0, sf = t.dataset.s || '', t0 = performance.now();
  (function f(now) { const k = Math.min(1, (now - t0) / 1400), v = n * (1 - Math.pow(1 - k, 3)); t.textContent = (d ? (v / 10).toFixed(1) : Math.round(v).toLocaleString('vi-VN')) + sf; if (k < 1) requestAnimationFrame(f); })(t0); }), { threshold: .6 });
document.querySelectorAll('.stats b').forEach(b => ioC.observe(b));

const heroAdVideo = document.getElementById('heroAdVideo');
if (heroAdVideo) {
  const resetHeroAdVideo = () => {
    heroAdVideo.pause();
    if (heroAdVideo.readyState > 0) heroAdVideo.currentTime = 0;
  };
  const heroAdObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) {
        resetHeroAdVideo();
        return;
      }
      if (heroAdVideo.readyState > 0) heroAdVideo.currentTime = 0;
      heroAdVideo.play().catch(error => {
        if (error.name !== 'AbortError') console.error('Không thể tự phát video quảng cáo:', error);
      });
    });
  }, { threshold: .35 });
  heroAdObserver.observe(heroAdVideo);
}

const hdr = document.querySelector('.main-header');
window.addEventListener('scroll', () => hdr.classList.toggle('sc', scrollY > 40));
const cityS = document.getElementById('cityS'); try { const c = localStorage.getItem('tm_city'); if (c) cityS.value = c; } catch (e) {}
cityS.onchange = () => { try { localStorage.setItem('tm_city', cityS.value); } catch (e) {} toast('Đã chọn khu vực giao hàng: ' + cityS.value.replace('📍 ', '')); };
const ck = document.getElementById('cookie'); let ckd = false; try { ckd = localStorage.getItem('tm_ck'); } catch (e) {}
if (!ckd) setTimeout(() => ck.classList.add('show'), 2500);
['ckOk', 'ckNo'].forEach(id => document.getElementById(id).onclick = () => { ck.classList.remove('show'); try { localStorage.setItem('tm_ck', id === 'ckOk' ? 'yes' : 'no'); } catch (e) {} });

// ===== ĐĂNG NHẬP / ĐĂNG KÝ NÂNG CẤP =====
COUPONS.WELCOME100 = { t: 'f', v: 100000 };
const $a = id => document.getElementById(id), AU = { ov: $a('ov') };
const getUsers = () => { try { return JSON.parse(localStorage.getItem('tm_users') || '[]'); } catch (e) { return []; } };
const saveUsers = u => { try { localStorage.setItem('tm_users', JSON.stringify(u)); } catch (e) {} };
const hpw = (pw, id) => stringToHash(pw + '|' + id.toLowerCase());
const okId = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || /^(0|\+84)\d{9,10}$/.test(v.replace(/[\s.-]/g, ''));
const normId = v => v.trim().toLowerCase().replace(/[\s.-]/g, '');
function setErr(id, m) { const e = $a('e_' + id), f = e && e.closest('.fld'); if (e) e.textContent = m || ''; if (f) { f.classList.remove('bad'); if (m) { void f.offsetWidth; f.classList.add('bad'); } } }
function btnLoad(b, on) { b.classList.toggle('ld', on); }

const HEAD = {
  login: ['Mua sắm công nghệ<br>trọn niềm tin', 'Đăng nhập để theo dõi đơn hàng, tích điểm và nhận ưu đãi dành riêng cho bạn.'],
  reg: ['Tạo tài khoản TechMart', 'Đăng ký miễn phí và nhận voucher 100.000đ cho đơn hàng đầu tiên.'],
  pOtp: ['Hoàn tất xác minh', 'Nhập mã xác nhận để bảo vệ tài khoản của bạn.']
};
const SL = [
  ['Mua sắm công nghệ<br>trọn niềm tin', 'Đăng nhập để theo dõi đơn hàng, tích điểm và nhận ưu đãi dành riêng cho bạn.'],
  ['Hàng chính hãng<br>giá tốt mỗi ngày', 'Hơn 2.000 sản phẩm từ 70+ thương hiệu. Bảo hành chính hãng và đổi trả trong 30 ngày.'],
  ['Giao nhanh trong ngày<br>trả góp 0%', 'Giao hàng linh hoạt nội thành. Hỗ trợ trả góp với thủ tục đơn giản.']
];
let slI = 0, slT; const hero = document.querySelector('.au-hero');
function showSlide(i) { hero.classList.add('fade'); setTimeout(() => { $a('auH').innerHTML = SL[i][0]; $a('auP').textContent = SL[i][1]; hero.classList.remove('fade'); }, 380); document.querySelectorAll('#auDots i').forEach((d, k) => d.classList.toggle('on', k === i)); }
$a('auH').innerHTML = SL[0][0]; $a('auP').textContent = SL[0][1];
slT = setInterval(() => { if (AU.ov.classList.contains('active') && $a('pLogin').classList.contains('on')) { slI = (slI + 1) % 3; showSlide(slI); } }, 4500);
$a('auFx').innerHTML = Array.from({ length: 16 }, () => `<span style="left:${Math.random() * 92}%;font-size:${16 + Math.random() * 20}px;animation-duration:${9 + Math.random() * 10}s;animation-delay:-${Math.random() * 16}s">${['📱', '💻', '🎧', '⌚', '🖥️', '⚡', '🎮', '📷', '🔋'][Math.floor(Math.random() * 9)]}</span>`).join('');

function auGo(id) {
  document.querySelectorAll('.au-p').forEach(p => p.classList.toggle('on', p.id === id));
  const tabs = document.querySelector('.au-tabs'); tabs.style.display = (id === 'pLogin' || id === 'pReg') ? '' : 'none';
  tabs.classList.toggle('reg', id === 'pReg'); tabs.querySelectorAll('button').forEach(b => b.classList.toggle('on', (b.dataset.t === 'reg') === (id === 'pReg')));
  const h = id === 'pReg' ? HEAD.reg : id === 'pOtp' ? HEAD.pOtp : SL[slI]; $a('auH').innerHTML = h[0]; $a('auP').textContent = h[1];
}
AU.ov.addEventListener('click', e => {
  const t = e.target.closest('[data-t]'), g = e.target.closest('[data-go]'), eye = e.target.closest('[data-eye]');
  if (t) auGo(t.dataset.t === 'reg' ? 'pReg' : 'pLogin'); if (g) auGo(g.dataset.go);
  if (eye) { const i = $a(eye.dataset.eye); i.type = i.type === 'password' ? 'text' : 'password'; eye.textContent = i.type === 'password' ? '👁' : '🙈'; }
});
closeM.onclick = () => ov.classList.remove('active'); ov.onclick = e => { if (e.target === ov) ov.classList.remove('active'); };
if (utm.ref) $a('rRef').value = utm.ref;

function strength(pw) { let n = 0; if (pw.length >= 8) n++; if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) n++; if (/\d/.test(pw)) n++; if (/[^A-Za-z0-9]/.test(pw)) n++; return pw ? Math.max(1, n) : 0; }
$a('rPw').addEventListener('input', e => { const n = strength(e.target.value), C = ['', '#ef4444', '#f59e0b', '#84cc16', '#10b981'], T = ['Nhập mật khẩu', 'Yếu', 'Trung bình', 'Khá', 'Mạnh'];
  document.querySelectorAll('.meter i').forEach((b, i) => b.style.background = i < n ? C[n] : ''); $a('mTx').textContent = T[n]; $a('mTx').style.color = C[n] || ''; });

function doLogin(u, via, remember, isNew) {
  window.__user = u; handleLogin(via); openL.textContent = '👤 ' + u.name.split(' ').slice(-1)[0];
  try { if (remember) localStorage.setItem('tm_user', JSON.stringify({ u, via })); else localStorage.removeItem('tm_user'); } catch (e) {}
  if (isNew && !coupon) { coupon = { ...COUPONS.WELCOME100, code: 'WELCOME100' }; updateCart(); }
  ov.classList.add('active'); auGo('pOk'); document.querySelector('.au-tabs').style.display = 'none';
  $a('okH').textContent = (isNew ? 'Chào mừng, ' : 'Xin chào, ') + u.name + '!';
  $a('okP').textContent = isNew ? 'Tài khoản của bạn đã được tạo thành công.' : 'Đăng nhập thành công. Chúc bạn mua sắm vui vẻ!';
  $a('okV').innerHTML = isNew ? '<div class="vch">🎁 Voucher chào mừng<b>WELCOME100</b><small style="color:var(--mut)">Giảm 100.000đ – đã tự áp dụng vào giỏ hàng</small></div>' : '';
  if (!isNew) setTimeout(() => { if ($a('pOk').classList.contains('on')) ov.classList.remove('active'); }, 1400);
}
$a('okGo').onclick = () => ov.classList.remove('active');
function socialLogin(v, b) { btnLoad(b, true); setTimeout(() => { btnLoad(b, false); doLogin({ name: 'Khách ' + v, id: v.toLowerCase() }, v, true, false); }, 900); }
function guestLogin() { doLogin({ name: 'Khách', id: 'guest' }, 'Khách', false, false); }
function logout() { isLoggedIn = false; window.__user = null; try { localStorage.removeItem('tm_user'); } catch (e) {} openL.textContent = '👤 Đăng nhập'; navigate('home'); toast('👋 Bạn đã đăng xuất'); auGo('pLogin'); ov.classList.add('active'); }

$a('fLogin').addEventListener('submit', e => {
  e.preventDefault(); const id = $a('lId').value, pw = $a('lPw').value, b = e.target.querySelector('.au-btn'); let bad = 0;
  if (!okId(id)) { setErr('lId', 'Vui lòng nhập email hoặc số điện thoại hợp lệ'); bad = 1; } else setErr('lId');
  if (!pw) { setErr('lPw', 'Vui lòng nhập mật khẩu'); bad = 1; } else setErr('lPw'); if (bad) return;
  btnLoad(b, true);
  setTimeout(() => { btnLoad(b, false); const u = getUsers().find(x => x.id === normId(id));
    if (!u) { setErr('lId', 'Tài khoản chưa tồn tại – hãy đăng ký hoặc đăng nhập nhanh bằng mạng xã hội'); return; }
    if (u.h !== hpw(pw, u.id)) { setErr('lPw', 'Mật khẩu chưa đúng, vui lòng thử lại'); return; }
    doLogin({ name: u.name, id: u.id }, 'Email', $a('lRem').checked, false); }, 800);
});
let pending = null;
$a('fReg').addEventListener('submit', e => {
  e.preventDefault(); const n = $a('rName').value.trim(), id = $a('rId').value, pw = $a('rPw').value, pw2 = $a('rPw2').value, b = e.target.querySelector('.au-btn'); let bad = 0;
  const chk = (c, f, m) => { if (c) { setErr(f, m); bad = 1; } else setErr(f); };
  chk(n.length < 2, 'rName', 'Vui lòng nhập họ và tên'); chk(!okId(id), 'rId', 'Email hoặc số điện thoại chưa hợp lệ');
  chk(!bad && getUsers().some(x => x.id === normId(id)), 'rId', 'Tài khoản này đã được đăng ký – hãy đăng nhập');
  chk(pw.length < 8, 'rPw', 'Mật khẩu cần tối thiểu 8 ký tự'); chk(pw2 !== pw, 'rPw2', 'Mật khẩu nhập lại chưa khớp');
  chk(!$a('rTerm').checked, 'rTerm', 'Bạn cần đồng ý điều khoản để tiếp tục'); if (bad) return;
  btnLoad(b, true); pending = { name: n, id: normId(id), h: hpw(pw, normId(id)) };
  setTimeout(() => { btnLoad(b, false); $a('otpTo').textContent = id.trim(); auGo('pOtp'); otpStart(); }, 700);
});
const oi = [...document.querySelectorAll('#otpBox input')]; let otpTm;
oi.forEach((el, i) => { el.addEventListener('input', () => { el.value = el.value.replace(/\D/g, ''); if (el.value && oi[i + 1]) oi[i + 1].focus(); if (oi.every(x => x.value)) $a('otpGo').click(); });
  el.addEventListener('keydown', e => { if (e.key === 'Backspace' && !el.value && oi[i - 1]) oi[i - 1].focus(); });
  el.addEventListener('paste', e => { const d = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 6); if (d) { e.preventDefault(); d.split('').forEach((c, k) => oi[k].value = c); oi[Math.min(d.length, 5)].focus(); } }); });
function otpStart() { oi.forEach(x => x.value = ''); oi[0].focus(); setErr('otp'); let t = 30; const a = $a('otpRe'); clearInterval(otpTm); a.style.pointerEvents = 'none'; a.style.opacity = .5; a.textContent = `Gửi lại mã (${t}s)`;
  otpTm = setInterval(() => { t--; if (t <= 0) { clearInterval(otpTm); a.style.pointerEvents = ''; a.style.opacity = 1; a.textContent = 'Gửi lại mã'; } else a.textContent = `Gửi lại mã (${t}s)`; }, 1000); }
$a('otpRe').onclick = () => { toast('📨 Đã gửi lại mã xác minh'); otpStart(); };
$a('otpGo').onclick = function () {
  const code = oi.map(x => x.value).join(''); if (code.length < 6) { $a('e_otp').textContent = 'Vui lòng nhập đủ 6 chữ số'; return; }
  btnLoad(this, true);
  setTimeout(() => { btnLoad(this, false); if (code !== '123456') { $a('e_otp').textContent = 'Mã xác minh chưa đúng. Mã demo: 123456'; oi.forEach(x => x.value = ''); oi[0].focus(); return; }
    const us = getUsers(); us.push(pending); saveUsers(us); clearInterval(otpTm); doLogin({ name: pending.name, id: pending.id }, 'Email', true, true); }, 700);
};
$a('fForgot').addEventListener('submit', e => { e.preventDefault(); const id = $a('fId').value; if (!okId(id)) { setErr('fId', 'Vui lòng nhập email hoặc số điện thoại hợp lệ'); return; } setErr('fId'); const b = e.target.querySelector('.au-btn'); btnLoad(b, true);
  setTimeout(() => { btnLoad(b, false); toast('📨 Đã gửi hướng dẫn đặt lại mật khẩu tới ' + id.trim()); auGo('pLogin'); }, 800); });

window.addEventListener('load', () => { let r = null; try { r = JSON.parse(localStorage.getItem('tm_user') || 'null'); } catch (e) {}
  if (r && r.u) { window.__user = r.u; handleLogin(r.via); openL.textContent = '👤 ' + r.u.name.split(' ').slice(-1)[0]; toast('👋 Chào mừng bạn quay lại, ' + r.u.name); } else if (!cart.length && !utm.src && !utm.ref) setTimeout(() => bar('🎁 Đăng ký tài khoản nhận ngay voucher 100.000đ cho đơn đầu tiên!', 'Đăng ký ngay', () => { ov.classList.add('active'); auGo('pReg'); document.getElementById('campX').click(); }), 3500); });

// ===== HIỆU ỨNG ĐỘNG: SPLASH, GÕ CHỮ, SPOTLIGHT, TILT, RIPPLE, BAY VÀO GIỎ, TIM, TICKER =====
setTimeout(() => { const sp = document.getElementById('splash'); sp.classList.add('out'); setTimeout(() => sp.remove(), 700); }, 1300);
const TK = ['🔥 FREESHIP TOÀN QUỐC ĐƠN TỪ 500K', '💳 TRẢ GÓP 0% – DUYỆT 5 PHÚT', '🎁 TẶNG VOUCHER 100K CHO KHÁCH MỚI', '⚡ FLASH SALE MỖI NGÀY – GIẢM ĐẾN 40%', '🛡️ BẢO HÀNH CHÍNH HÃNG – ĐỔI TRẢ 30 NGÀY', '🚚 GIAO NHANH 2 GIỜ NỘI THÀNH'];
document.getElementById('tickT').innerHTML = [...TK, ...TK, ...TK, ...TK].map(t => `<span>${t}</span>`).join('');
document.getElementById('railT').innerHTML = (l => [...l, ...l].map(p => flCard(p, false)).join(''))(products.filter((p, i) => i % 11 === 4).slice(0, 14));

const TW = ['điện thoại flagship', 'laptop gaming', 'linh kiện PC', 'tai nghe chống ồn', 'đồng hồ thông minh', 'màn hình 4K'], twE = document.getElementById('tw'); let twI = 0, twC = 0, twD = 0;
(function tw() { const w = TW[twI]; twC += twD ? -1 : 1; twE.textContent = w.slice(0, twC); let t = twD ? 35 : 75;
  if (!twD && twC === w.length) { twD = 1; t = 1500; } else if (twD && twC === 0) { twD = 0; twI = (twI + 1) % TW.length; t = 350; } setTimeout(tw, t); })();

document.addEventListener('mousemove', e => {
  const c = e.target.closest('.product-card,.perk'); if (c) { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); }
  const h = e.target.closest('.hero-main'); if (h) { const r = h.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; h.querySelectorAll('.float').forEach((f, i) => { f.style.setProperty('--px', x * (i + 1) * 22 + 'px'); f.style.setProperty('--py', y * (i + 1) * 22 + 'px'); }); }
 const t = e.target.closest('.hero-card:not(.hero-video-card),.tcard'); if (t) { const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; t.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-4px)`; }
});
document.addEventListener('mouseout', e => { const t = e.target.closest('.hero-card:not(.hero-video-card),.tcard'); if (t && !t.contains(e.relatedTarget)) t.style.transform = ''; });
window.addEventListener('scroll', () => { const d = document.querySelector('.hero-deco'); if (d) d.style.backgroundPosition = `${scrollY * .15}px ${scrollY * .25}px`; }, { passive: true });

document.addEventListener('mousedown', e => {
  const b = e.target.closest('.add-cart,.btn,.au-btn,.hero-btn,.place-order-btn,.cart-add,#loadMoreBtn,.cat-chips button,.filter-btn'); if (!b) return;
  const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2, sp = document.createElement('span'); sp.className = 'ripple';
  sp.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`; b.appendChild(sp); setTimeout(() => sp.remove(), 650);
});

function flyToCart(from) {
  const img = from && from.querySelector('img'), cb = document.getElementById('openCart'); if (!img || !cb) return;
  const a = img.getBoundingClientRect(), b = cb.getBoundingClientRect(), c = document.createElement('img'); c.src = img.src; c.className = 'fly';
  Object.assign(c.style, { left: a.left + 'px', top: a.top + 'px', width: Math.min(a.width, 160) + 'px', height: Math.min(a.height, 160) + 'px' }); document.body.appendChild(c);
  requestAnimationFrame(() => { c.style.transform = `translate(${b.left + b.width / 2 - a.left - Math.min(a.width, 160) / 2}px,${b.top + b.height / 2 - a.top - Math.min(a.height, 160) / 2}px) scale(.12)`; c.style.opacity = '.45'; });
  setTimeout(() => { c.remove(); cb.classList.remove('bump'); void cb.offsetWidth; cb.classList.add('bump'); }, 780);
}
const _atc3 = addToCart; addToCart = function (id, e, q) { const n = cart.reduce((a, c) => a + c.qty, 0); _atc3(id, e, q); if (e && e.target && cart.reduce((a, c) => a + c.qty, 0) > n) flyToCart(e.target.closest('.product-card,.qv-modal,#page-product,#stk,.fl-card')); };
const _uc = updateCart; updateCart = function () { _uc(); const em = document.getElementById('cartCount'); em.classList.remove('pop'); void em.offsetWidth; em.classList.add('pop'); };
function confetti(n) { for (let i = 0; i < n; i++) { const c = document.createElement('span'); c.className = 'cf'; c.textContent = ['🎉', '✨', '🎊', '💜', '⭐'][i % 5]; c.style.left = Math.random() * 100 + 'vw'; c.style.animationDelay = Math.random() * .6 + 's'; document.body.appendChild(c); setTimeout(() => c.remove(), 3600); } }
const _ac = applyCoupon; applyCoupon = function () { _ac(); if (coupon) confetti(22); };
document.addEventListener('click', e => {
  const w = e.target.closest('.wishlist-btn'); if (!w || !w.classList.contains('active')) return; const r = w.getBoundingClientRect();
  for (let i = 0; i < 7; i++) { const h = document.createElement('span'); h.className = 'hb'; h.textContent = '♥'; h.style.left = r.left + r.width / 2 + 'px'; h.style.top = r.top + r.height / 2 + 'px'; h.style.setProperty('--dx', (Math.random() * 90 - 45) + 'px'); h.style.setProperty('--dy', (-30 - Math.random() * 70) + 'px'); document.body.appendChild(h); setTimeout(() => h.remove(), 900); }
});
document.querySelectorAll('.cnt-sec,.testiS,.blogS').forEach(el => { el.style.position = 'relative'; el.insertAdjacentHTML('afterbegin', '<span class="blob b1"></span><span class="blob b2"></span>'); });


// Script block 3
(function(){
const $=s=>document.querySelector(s),S={xu:0,last:'',st:0,saved:[]};
try{Object.assign(S,JSON.parse(localStorage.getItem('tm_pk')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('tm_pk',JSON.stringify(S))}catch(e){}};
const today=()=>new Date().toDateString(), yest=()=>new Date(Date.now()-864e5).toDateString();
// 1. thanh tiến độ cuộn
addEventListener('scroll',()=>{$('#spBar').style.width=scrollY/Math.max(1,document.body.scrollHeight-innerHeight)*100+'%'},{passive:true});
// 2. nút Xu + Voucher trên header
const ha=$('.header-actions'),wb=$('#openWish');
ha.insertBefore(Object.assign(document.createElement('button'),{className:'cart-btn pk-btn',id:'pkXu',title:'Xu & điểm danh',innerHTML:'🪙<em id="pkXn">0</em>'}),wb);
ha.insertBefore(Object.assign(document.createElement('button'),{className:'cart-btn pk-btn',id:'pkVc',title:'Kho voucher',innerHTML:'🎟️<em>'+Object.keys(COUPONS).length+'</em>'}),wb);
const modal=h=>{$('#pkB').innerHTML=h;$('#pkM').classList.add('on')},close=()=>$('#pkM').classList.remove('on');
$('#pkM').onclick=e=>{if(e.target.id==='pkM'||e.target.closest('.pk-x'))close()};
const R=[100,200,300,500,700,1000,2000],xn=()=>$('#pkXn').textContent=S.xu>=1e3?(S.xu/1e3).toFixed(1)+'k':S.xu;xn();
function xuView(){
  const can=S.last!==today(),n=S.st%7;
  modal(`<h3>🪙 Điểm danh nhận Xu</h3><p>Bạn có <b style="color:var(--acc)">${S.xu.toLocaleString('vi-VN')} xu</b> · chuỗi ${S.st} ngày. 1 xu = 1đ khi mua sắm.</p><div class="pk-days">${R.map((r,i)=>`<div class="pk-day${i<n||(!can&&i===n-1)?' done':''}${can&&i===n?' now':''}">N${i+1}<b>+${r}</b></div>`).join('')}</div><button class="pk-go" id="pkCk"${can?'':' disabled'}>${can?'Điểm danh hôm nay':'Quay lại vào ngày mai nhé ✨'}</button>`);
  $('#pkCk').onclick=()=>{S.st=S.last===yest()?S.st+1:1;const r=R[(S.st-1)%7];S.xu+=r;S.last=today();save();xn();confetti(18);toast('🪙 +'+r+' xu đã vào ví!');xuView()};
}
$('#pkXu').onclick=xuView;
// 3. Kho voucher
function vcView(){
  const ks=(Array.isArray(COUPONS)?COUPONS.map(c=>c.code):Object.keys(COUPONS)).slice(0,4);
  modal(`<h3>🎟️ Kho voucher</h3><p>Lưu mã và áp dụng ngay vào giỏ hàng.</p>`+ks.map(k=>`<div class="pk-v"><div>MÃ<br>${k}</div><div><b>Ưu đãi ${k}</b>Áp dụng cho đơn hàng đủ điều kiện</div><button data-k="${k}">${S.saved.includes(k)?'Dùng ngay':'Lưu mã'}</button></div>`).join(''));
  $('#pkB').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;
    if(!S.saved.includes(k)){S.saved.push(k);save();b.textContent='Dùng ngay';toast('✅ Đã lưu mã '+k);return}
    close();toggleCart(true);const i=$('#cpnIn');if(i){i.value=k;applyCoupon()}};
}
$('#pkVc').onclick=vcView;
// 4. Tìm kiếm giọng nói
const SR=window.SpeechRecognition||window.webkitSpeechRecognition,sb=$('.search-bar button');
if(SR&&sb){const m=Object.assign(document.createElement('button'),{type:'button',className:'pk-mic',title:'Tìm bằng giọng nói',textContent:'🎤'});sb.before(m);
  m.onclick=()=>{const r=new SR();r.lang='vi-VN';m.classList.add('rec');r.onresult=e=>{const i=$('#si');i.value=e.results[0][0].transcript;i.dispatchEvent(new Event('input',{bubbles:true}));i.focus()};r.onend=r.onerror=()=>m.classList.remove('rec');try{r.start()}catch(e){m.classList.remove('rec')}}}
// 5. Live shopping mini
const L=$('#pkLive');let lp=null;
function liveNext(){const h=products.filter(p=>p.hot);lp=h[Math.floor(Math.random()*h.length)]||products[0];$('#pkLi').src=getProductImage(lp,200);$('#pkLt').textContent=lp.name;}
liveNext();setInterval(liveNext,12000);
setInterval(()=>{$('#pkEy').textContent=(1+Math.random()*1.5).toFixed(1)+'k'},3000);
setInterval(()=>{if(L.style.display==='none')return;const r=L.getBoundingClientRect(),h=document.createElement('span');h.className='pk-h';h.textContent=['❤️','🔥','💜','👏'][Math.random()*4|0];h.style.cssText=`left:${r.left+20+Math.random()*(r.width-50)}px;top:${r.top+60}px;--dx:${Math.random()*30-15}px`;document.body.appendChild(h);setTimeout(()=>h.remove(),1700)},1100);
$('#pkLb').onclick=e=>{addToCart(lp.id,{target:L})};
L.querySelector('.cl').onclick=()=>L.style.display='none';
L.querySelector('img').onclick=()=>openProduct(lp.id);
// 6. Thẻ sản phẩm: tag giao nhanh, thanh "suất còn lại", hiệu ứng xuất hiện
const dec=c=>{c.dataset.pk=1;c.classList.add('rv-in');const id=+c.dataset.id,p=products[id],a=c.querySelector('.product-price');if(!p||!a)return;const left=3+(id*7)%38,t=document.createElement('div');
  t.innerHTML=`<div class="pc-tags"><span>🚚 Giao 2h</span>${p.priceVal>=3e6?'<span>💳 Trả góp 0%</span>':'<span>✅ Chính hãng</span>'}</div>`+(p.badge&&p.badge[0]==='-'?`<div class="pc-stock"><i style="width:${100-left*2}%"></i><b>🔥 Chỉ còn ${left} suất</b></div>`:'');a.after(...t.children)};
let q=0;const scan=()=>{q=0;document.querySelectorAll('.product-card:not([data-pk])').forEach(dec)};
new MutationObserver(()=>{if(!q)q=requestAnimationFrame(scan)}).observe(document.body,{childList:true,subtree:true});scan();
// 8. Mua hàng nhận xu
const _pc=window.showOrderOK;if(typeof _pc==='function')window.showOrderOK=function(){const r=_pc.apply(this,arguments);S.xu+=500;save();xn();toast('🪙 Thưởng +500 xu cho đơn hàng!');return r};
})();


// Script block 4
(function(){
const $=s=>document.querySelector(s),D=Math.min(devicePixelRatio||1,2);
// 1. ẢNH NÉT HƠN: tự nâng độ phân giải theo màn hình (retina), chất lượng 90, làm mờ->nét khi tải
function hd(i){if(i.dataset.hd)return;i.dataset.hd=1;const o=i.src;if(!/images\.unsplash\.com/.test(o))return;
  const sz=i.id==='mainImg'?1000:null;
  const u=o.replace(/&w=(\d+)&h=(\d+)/,(m,w,h)=>`&w=${sz||Math.round(w*D)}&h=${sz||Math.round(h*D)}`).replace(/q=80/,'q=90');
  if(u!==o){if(imgFb[o])imgFb[u]=imgFb[o];i.src=u}
  if(i.complete&&i.naturalWidth)i.classList.add('ld')}
document.addEventListener('load',e=>{if(e.target.tagName==='IMG')e.target.classList.add('ld')},true);
let q=0;const scan=()=>{q=0;document.querySelectorAll('img[src*="unsplash"]:not([data-hd])').forEach(hd);pageEnh()};
new MutationObserver(()=>{if(!q)q=requestAnimationFrame(scan)}).observe(document.body,{childList:true,subtree:true});
// 2. GALLERY 5 GÓC NHÌN KHÁC NHAU + LIGHTBOX
let G={list:[],i:0,variant:0};
const toast2=m=>toast(m);
function setMain(i){const m=$('#mainImg');if(!m||!G.list.length)return;G.i=(i+G.list.length)%G.list.length;m.src=G.list[G.i];
  const selected=document.querySelector('#page-product [data-var].sel'),label=selected?selected.textContent.trim():'Mặc định';
  m.alt=(curP?curP.name+' - ':'')+label+' - Ảnh '+(G.i+1);
  document.querySelectorAll('.ths img').forEach((t,k)=>t.classList.toggle('on',k===G.i));
  const lb=$('#pkLb2');if(lb.classList.contains('on')){lb.querySelector('img').src=G.list[G.i];lb.querySelectorAll('.d i').forEach((d,k)=>d.classList.toggle('on',k===G.i))}}
function renderGallery(p,variant){const m=$('#mainImg'),thumbs=[...document.querySelectorAll('.ths img')];if(!m||!thumbs.length)return;
  G.variant=Math.max(0,Number(variant)||0);G.list=thumbs.map((t,i)=>getProductImage(p,1000,i,G.variant));G.i=0;
  const selected=document.querySelector('#page-product [data-var].sel'),label=selected?selected.textContent.trim():'Mặc định';
  m.dataset.hd=1;m.alt=p.name+' - '+label+' - Ảnh 1';m.src=G.list[0];
  thumbs.forEach((t,i)=>{t.dataset.hd=1;t.alt=p.name+' - '+label+' - Ảnh '+(i+1);t.src=getProductImage(p,200,i,G.variant)})}
function pageEnh(){const m=$('#mainImg');if(!m||m.dataset.g||typeof curP==='undefined'||!curP)return;m.dataset.g=1;const p=curP;
  renderGallery(p,0);
  const ths=$('.ths');if(!ths||ths.dataset.x)return;ths.dataset.x=1;
  const dl=n=>{const d=new Date(Date.now()+n*864e5);return d.toLocaleDateString('vi-VN',{weekday:'long',day:'numeric',month:'numeric'})},
  ex=document.createElement('div');ex.className='pk-ext';
  ex.innerHTML=`<div class="pk-row">📦 Giao tới <select id="pkCity"><option value="1">TP.HCM</option><option value="1">Hà Nội</option><option value="2">Đà Nẵng</option><option value="3">Tỉnh khác</option></select><b id="pkEta">${dl(1)}</b></div>
  <div class="pk-row">🔔 Nhận thông báo khi giá giảm <button id="pkAl">Theo dõi giá</button></div>
  <div class="pk-row">👥 Mua chung với bạn bè, giảm thêm 5% <button id="pkGb">Mời bạn</button></div>`;
  ths.after(ex);
  $('#pkCity').onchange=e=>$('#pkEta').textContent=dl(+e.target.value);
  $('#pkAl').onclick=e=>{e.target.textContent='✓ Đang theo dõi';e.target.disabled=true;toast('🔔 Sẽ báo ngay khi '+p.name+' giảm giá');
    setTimeout(()=>push('📉','Giá vừa giảm 5%',p.name+' – còn '+Math.round(p.priceVal*.95).toLocaleString('vi-VN')+'đ'),15000)};
  $('#pkGb').onclick=()=>{try{navigator.clipboard.writeText(location.href.split('#')[0]+'#group-'+p.id)}catch(e){}toast('👥 Đã sao chép link – đủ 2 người sẽ giảm thêm 5%')};
}
document.addEventListener('tm:product-variant-change',e=>{const d=e.detail;if(!d||!curP||d.productId!==curP.id)return;renderGallery(curP,d.variantIndex);setMain(0)});
document.addEventListener('click',e=>{const t=e.target.closest('.ths img');if(!t||!G.list.length)return;e.stopPropagation();setMain([...document.querySelectorAll('.ths img')].indexOf(t))},true);
const LB=$('#pkLb2'),open=()=>{LB.classList.add('on');LB.querySelector('.d').innerHTML=G.list.map(()=>'<i></i>').join('');setMain(G.i)};
document.addEventListener('click',e=>{if(e.target.id==='mainImg'&&G.list.length)open()});
LB.onclick=e=>{const b=e.target.closest('[data-d]');if(b)setMain(G.i+ +b.dataset.d);else if(e.target===LB||e.target.closest('.c'))LB.classList.remove('on')};
// 3. TRUNG TÂM THÔNG BÁO (chuông)
const N=[['🚚','Miễn phí vận chuyển','Đơn từ 500.000đ được freeship toàn quốc'],['⚡','Flash sale bắt đầu','Giảm đến 40% cho điện thoại & laptop']];let unread=N.length;
const bell=Object.assign(document.createElement('button'),{className:'cart-btn pk-btn',title:'Thông báo',innerHTML:'🔔<em id="pkBn">'+unread+'</em>'});
$('.header-actions').insertBefore(bell,$('#pkXu')||$('#openWish'));
function push(i,t,d){N.unshift([i,t,d,1]);unread++;$('#pkBn').textContent=unread;toast(i+' '+t)}
bell.onclick=()=>{$('#pkB').innerHTML='<h3>🔔 Thông báo</h3><p>Cập nhật đơn hàng, giá và khuyến mãi.</p>'+N.map((n,k)=>`<div class="pk-n${k<unread?' new':''}"><span>${n[0]}</span><div><b>${n[1]}</b><small>${n[2]}</small></div></div>`).join('');
  $('#pkM').classList.add('on');unread=0;$('#pkBn').textContent=0};
setTimeout(()=>push('🎁','Quà chào mừng','Điểm danh hôm nay để nhận xu miễn phí'),20000);
// 4. PHÍM TẮT
addEventListener('keydown',e=>{const t=e.target.tagName,ty=/INPUT|TEXTAREA|SELECT/.test(t);
  if((e.key==='/'&&!ty)||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){e.preventDefault();$('#si').focus();$('#si').select()}
  if(LB.classList.contains('on')){if(e.key==='Escape')LB.classList.remove('on');if(e.key==='ArrowRight')setMain(G.i+1);if(e.key==='ArrowLeft')setMain(G.i-1)}});
$('#si').placeholder='Tìm sản phẩm, thương hiệu...  (nhấn / để tìm nhanh)';
scan();
})();


// Script block 5
(function(){
const $=id=>document.getElementById(id),Q=s=>document.querySelector(s),QA=s=>[...document.querySelectorAll(s)];
const vnd=n=>n.toLocaleString('vi-VN')+'đ';
const nrm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').toLowerCase();
const sr=seed=>{let s=seed>>>0;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}};
const pct=p=>p.badge&&p.badge[0]==='-'?parseInt(p.badge.slice(1)):0;

/* ---------- 1. Trang khuyến mãi: chỉ hiện sản phẩm đang giảm giá ---------- */
const pg=Q('#page-promotions .product-grid');
if(pg)pg.innerHTML=products.filter(p=>pct(p)).sort((a,b)=>pct(b)-pct(a)).slice(0,60).map(card).join('');

/* ---------- 2. Trang tìm kiếm đầy đủ (bỏ dấu tiếng Việt, lọc, sắp xếp) ---------- */
const sp=document.createElement('div');sp.className='page-view';sp.id='page-search';
sp.innerHTML='<button class="back-btn" data-route="home">← Quay lại</button><h1 class="page-title" id="sTitle">Kết quả tìm kiếm</h1><div class="toolbar"><select id="sSort"><option value="">Sắp xếp: Phù hợp nhất</option><option value="asc">Giá thấp → cao</option><option value="desc">Giá cao → thấp</option><option value="hot">Bán chạy nhất</option><option value="sale">Giảm giá nhiều</option></select><select id="sBr"></select><select id="sPr"><option value="">Mọi mức giá</option><option value="0-5">Dưới 5 triệu</option><option value="5-15">5 – 15 triệu</option><option value="15-30">15 – 30 triệu</option><option value="30-999">Trên 30 triệu</option></select><span class="cnt" id="sCnt"></span></div><div class="product-grid" id="sGrid"></div><button class="more-btn" id="sMore">Xem thêm sản phẩm</button>';
Q('#main').appendChild(sp);
let SB=[],SL=[],SN=24;
function sRender(){
  $('sGrid').innerHTML=SL.length?SL.slice(0,SN).map(card).join(''):'<p style="grid-column:1/-1;text-align:center;padding:50px;color:var(--mut)">Không tìm thấy sản phẩm phù hợp. Hãy thử từ khóa khác hoặc bỏ bớt bộ lọc.</p>';
  $('sMore').style.display=SL.length>SN?'block':'none';$('sCnt').textContent=SL.length+' sản phẩm';
}
function sFilter(){
  const br=$('sBr').value,pr=$('sPr').value,so=$('sSort').value;let l=SB.filter(p=>!br||p.brand===br);
  if(pr){const[lo,hi]=pr.split('-').map(Number);l=l.filter(p=>p.priceVal>=lo*1e6&&p.priceVal<hi*1e6)}
  if(so==='asc')l.sort((a,b)=>a.priceVal-b.priceVal);if(so==='desc')l.sort((a,b)=>b.priceVal-a.priceVal);
  if(so==='hot')l.sort((a,b)=>pMeta(b).v-pMeta(a).v);if(so==='sale')l.sort((a,b)=>pct(b)-pct(a));
  SL=l;SN=24;sRender();
}
function runSearch(q){
  q=q.trim();if(!q)return;
  if(!products[0]._s)products.forEach(p=>p._s=nrm(p.name+' '+p.brand+' '+cats[p.cat][1]));
  const t=nrm(q).split(/\s+/).filter(Boolean);
  SB=q==='*'?products.slice():products.filter(p=>t.every(w=>p._s.includes(w)));
  const bs=[...new Set(SB.map(p=>p.brand))].sort();
  $('sBr').innerHTML='<option value="">Tất cả thương hiệu</option>'+bs.map(b=>`<option>${b}</option>`).join('');
  $('sPr').value='';$('sSort').value='';$('sTitle').textContent=(q==='*'?'Tất cả sản phẩm':'Kết quả cho “'+q+'”');
  sFilter();navigate('search');$('sd').classList.remove('active');
}
['sSort','sBr','sPr'].forEach(i=>$(i).addEventListener('change',sFilter));
$('sMore').onclick=()=>{SN+=24;sRender()};
$('si').addEventListener('keydown',e=>{if(e.key==='Enter')runSearch($('si').value)});
window.TM={runSearch,qzOpen};
Q('.search-bar button').addEventListener('click',()=>runSearch($('si').value));

/* ---------- 3. Tư vấn chọn máy (guided selling) ---------- */
const qz=document.createElement('div');qz.className='overlay';qz.id='qzM';
qz.innerHTML='<div class="modal qv-modal" style="max-width:680px;flex-direction:column;padding:30px;max-height:92vh;overflow:auto"><button class="close-modal" id="qzX" aria-label="Đóng">✕</button><div id="qzB"></div></div>';
document.body.appendChild(qz);
const QS=[
 {t:'Bạn đang tìm sản phẩm gì?',o:Object.keys(cats).map(k=>[k,cats[k][0]+' '+cats[k][1]])},
 {t:'Ngân sách của bạn?',o:[['0-5','Dưới 5 triệu'],['5-15','5 – 15 triệu'],['15-30','15 – 30 triệu'],['30-999','Trên 30 triệu']]},
 {t:'Bạn ưu tiên điều gì nhất?',o:[['best','🏆 Nhiều người chọn'],['sale','💸 Giảm giá sâu'],['pro','💎 Cao cấp nhất trong tầm giá']]}
];
const KEYS=['cat','bud','pri'];let ZS=0,ZA={};
function qzDraw(){
  const B=$('qzB');
  if(ZS<QS.length){const q=QS[ZS];
    B.innerHTML=`<div class="qz-p"><i style="width:${ZS/QS.length*100}%"></i></div><small style="color:var(--mut);font-weight:700">Câu ${ZS+1}/${QS.length}</small><h3 style="font-size:1.4rem;font-weight:800;margin:6px 0 18px">${q.t}</h3><div class="qz-g">${q.o.map(o=>`<button class="qz-o" data-v="${o[0]}">${o[1]}</button>`).join('')}</div>${ZS?'<button class="au-ghost" id="qzBack">← Quay lại</button>':''}`;return}
  const[lo,hi]=ZA.bud.split('-').map(Number);
  let l=products.filter(p=>p.cat===ZA.cat&&p.priceVal>=lo*1e6&&p.priceVal<hi*1e6);
  if(ZA.pri==='best')l.sort((a,b)=>pMeta(b).v-pMeta(a).v);else if(ZA.pri==='sale')l.sort((a,b)=>pct(b)-pct(a));else l.sort((a,b)=>b.priceVal-a.priceVal);
  l=l.slice(0,4);
  B.innerHTML=`<div class="qz-p"><i style="width:100%"></i></div><h3 style="font-size:1.4rem;font-weight:800">${l.length?'🎉 Gợi ý dành cho bạn':'😅 Chưa có sản phẩm khớp'}</h3><p style="color:var(--mut);font-size:.9rem;margin-top:4px">${l.length?'Chọn theo nhu cầu và ngân sách bạn vừa nhập.':'Thử nâng ngân sách hoặc đổi danh mục nhé.'}</p><div class="qz-r">${l.map(p=>flCard(p,false)).join('')}</div><button class="au-btn" id="qzAgain" style="max-width:240px">Làm lại</button>`;
}
function qzOpen(){ZS=0;ZA={};qzDraw();qz.classList.add('active')}
qz.addEventListener('click',e=>{
  if(e.target===qz||e.target.closest('#qzX')){qz.classList.remove('active');return}
  const o=e.target.closest('.qz-o');if(o){ZA[KEYS[ZS]]=o.dataset.v;ZS++;qzDraw();return}
  if(e.target.closest('#qzBack')){ZS--;qzDraw();return}
  if(e.target.closest('#qzAgain')){qzOpen();return}
  if(e.target.closest('.fl-card'))qz.classList.remove('active');
});
const nl=Q('.nav-links');
nl.insertAdjacentHTML('beforeend','<li><a class="qz" id="qzLink">🧭 Tư vấn chọn máy</a></li>');
$('qzLink').onclick=qzOpen;

/* ---------- 4. TechMart Reels (video ngắn kiểu TikTok Shop, dạng ảnh động) ---------- */
const RL=products.filter(p=>p.hot).filter((_,i)=>i%7===0).slice(0,8);
const fsec=Q('section.flash');
if(fsec)fsec.insertAdjacentHTML('beforebegin',`<section class="reelS"><h2 class="h2">🎬 TechMart Reels</h2><div class="reels">${RL.map((p,i)=>`<div class="reel-t" data-r="${i}"><i>● HOT</i><img src="${getProductImage(p,300)}" alt="" loading="lazy"><span>${p.name}<br>${p.price}</span></div>`).join('')}</div></section>`);
const RM=document.createElement('div');RM.id='reelM';document.body.appendChild(RM);
function reelOpen(i){
  RM.innerHTML=`<button class="reel-x" aria-label="Đóng">✕</button><div class="reel-f">${RL.map(p=>`<div class="reel-s"><img class="bg" src="${getProductImage(p,800)}" alt=""><div class="rl-a"><button data-a="like" data-id="${p.id}" class="${wish.has(p.id)?'on':''}">${wish.has(p.id)?'♥':'♡'}<small>Thích</small></button><button data-a="cart" data-id="${p.id}">🛒<small>Giỏ</small></button><button data-a="share" data-id="${p.id}">↗<small>Chia sẻ</small></button></div><div class="inf"><small>${p.brand}</small><h3>${p.name}</h3><div class="rl-p">${p.price}${oldPrice(p)}</div><button class="btn s" data-a="view" data-id="${p.id}">Xem chi tiết →</button></div></div>`).join('')}</div>`;
  RM.classList.add('on');document.body.style.overflow='hidden';
  const f=RM.querySelector('.reel-f');f.scrollTop=i*f.clientHeight;
}
function reelClose(){RM.classList.remove('on');document.body.style.overflow=''}
document.addEventListener('click',e=>{const t=e.target.closest('.reel-t');if(t)reelOpen(+t.dataset.r)});
RM.addEventListener('click',e=>{
  if(e.target.closest('.reel-x')){reelClose();return}
  const b=e.target.closest('[data-a]');if(!b)return;const id=+b.dataset.id,a=b.dataset.a;
  if(a==='like'){wish.has(id)?wish.delete(id):wish.add(id);const on=wish.has(id);b.classList.toggle('on',on);b.firstChild.textContent=on?'♥':'♡';$('wishCount').textContent=wish.size;saveState();if(on)toast('♥ Đã thêm vào yêu thích')}
  if(a==='cart')addToCart(id);
  if(a==='share'){const u=location.href.split('#')[0];(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>toast('🔗 Đã sao chép liên kết'),()=>prompt('Sao chép link:',u))}
  if(a==='view'){reelClose();openProduct(id)}
});

/* ---------- 5. Trang sản phẩm: lịch sử giá, tóm tắt đánh giá, thu cũ đổi mới, chia sẻ ---------- */
/* LƯU Ý: lịch sử giá bên dưới là dữ liệu mô phỏng cho bản demo. Khi chạy thật hãy thay bằng dữ liệu giá thực từ backend. */
function priceBox(p){
  const r=sr(p.id*31+7),d=pct(p),base=p.priceVal,N=30,hiL=base*(1+(d?d/100*.9:.03)),v=[];
  for(let i=0;i<N;i++){const lvl=(d&&i<N-8)?hiL:base*(1+.015*(i%3));v.push(Math.round(lvl*(1+(r()-.5)*.03)/1000)*1000)}
  v[N-1]=base;const mn=Math.min(...v),mx=Math.max(...v),W=300,H=64;
  const pts=v.map((x,i)=>(i/(N-1)*W).toFixed(1)+','+(H-6-(x-mn)/Math.max(1,mx-mn)*(H-12)).toFixed(1)).join(' ');
  return `<div class="ph"><div class="ph-h"><b>📈 Lịch sử giá 30 ngày</b>${base<=mn?'<span class="ph-b">✔ Giá tốt nhất 30 ngày</span>':''}</div><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><polyline points="0,${H} ${pts} ${W},${H}" fill="rgba(99,102,241,.12)" stroke="none"/><polyline points="${pts}" fill="none" stroke="var(--p)" stroke-width="2" stroke-linejoin="round"/></svg><div class="ph-f"><span>Thấp nhất: <b>${vnd(mn)}</b></span><span>Cao nhất: <b>${vnd(mx)}</b></span></div></div>`;
}
const TOP=[[/giao nhanh|giao hàng/,'🚚 Giao nhanh'],[/chính hãng/,'✅ Chính hãng'],[/đóng gói/,'📦 Đóng gói cẩn thận'],[/bảo hành/,'🛡️ Bảo hành rõ ràng'],[/giá/,'💰 Giá hợp lý'],[/móp|trầy|lỗi/,'⚠️ Có ý kiến về hộp / lỗi nhỏ']];
function revBox(){
  const R=REV,n=R.length;if(!n)return'';
  const bars=[5,4,3,2,1].map(k=>{const c=R.filter(r=>r[0]===k).length;return`<div class="rb"><span>${k}★</span><i><u style="width:${c/n*100}%"></u></i><span>${c}</span></div>`}).join('');
  const chips=TOP.map(t=>[t[1],R.filter(r=>t[0].test(String(r[3]).toLowerCase())).length]).filter(x=>x[1]).map(x=>`<span>${x[0]} (${x[1]})</span>`).join('');
  return`<div class="rs-sum"><div>${bars}</div><div><b>💡 Khách hàng nhắc đến nhiều</b><div class="hl">${chips||'<span>Chưa đủ dữ liệu</span>'}</div></div></div>`;
}
function tiBox(){return`<div class="ti"><b>♻️ Thu cũ đổi mới – ước tính trợ giá</b><div class="pk-row"><select id="tiC"><option value="1">Như mới</option><option value=".8">Tốt, trầy nhẹ</option><option value=".55">Trầy xước nhiều</option><option value=".25">Hỏng / lỗi</option></select><select id="tiA"><option value="1">Dưới 1 năm</option><option value=".8">1 – 2 năm</option><option value=".6">2 – 3 năm</option><option value=".4">Trên 3 năm</option></select><b id="tiR" style="color:var(--acc)"></b><button id="tiB">Áp dụng</button></div><small style="color:var(--mut)">Giá thu ước tính, giá cuối xác nhận khi kiểm tra máy tại cửa hàng.</small></div>`}
function tiInit(p){
  const c=$('tiC');if(!c)return;
  const f=()=>Math.round(p.priceVal*TI[p.cat]*c.value*$('tiA').value/10000)*10000,u=()=>{$('tiR').textContent='≈ '+vnd(f())};
  c.onchange=$('tiA').onchange=u;u();
  $('tiB').onclick=()=>{const v=f();if(v<=0)return;coupon={t:'f',v,code:'THUCU'};updateCart();toast('♻️ Đã trừ '+vnd(v)+' (thu cũ) vào giỏ hàng');toggleCart(true)};
}
const _op=openProduct;
openProduct=function(id){
  _op(id);const p=products[+id];if(!p)return;const pp=$('page-product');
  const pb=pp.querySelector('.pbox');if(pb&&!pp.querySelector('.ph'))pb.insertAdjacentHTML('afterend',priceBox(p));
  const lv=pp.querySelector('.live');if(lv&&TI[p.cat])lv.insertAdjacentHTML('afterend',tiBox());
  const rs=pp.querySelector('.rsum');if(rs)rs.insertAdjacentHTML('afterend',revBox());
  tiInit(p);
};
$('page-product').addEventListener('click',e=>{
  const b=e.target.closest('.share button:not([data-fav])');if(!b)return;
  const i=QA('#page-product .share button:not([data-fav])').indexOf(b),u=location.href.split('#')[0],t=curP?curP.name:'TechMart';
  if(i===0&&navigator.share){navigator.share({title:t,url:u}).catch(()=>{});return}
  if(i===1){window.open('https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(u),'_blank','noopener');return}
  (navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>toast('🔗 Đã sao chép liên kết'),()=>prompt('Sao chép link:',u));
});

/* ---------- 6. Thanh toán nâng cấp: phương thức giao, mã giảm giá, bảng chi phí, kiểm tra form ---------- */
const SHIP={std:{n:'Tiêu chuẩn',d:'2–4 ngày',fee:30000},fast:{n:'Hỏa tốc 2 giờ',d:'Nội thành',fee:60000}};let shipK='std';
const cl=Q('#page-checkout .checkout-left');
cl.insertAdjacentHTML('beforeend',`<div class="checkout-section"><h3>3. Phương thức vận chuyển</h3><div class="payment-method ck-s">${Object.keys(SHIP).map((k,i)=>`<label class="payment-option${i?'':' selected'}"><input type="radio" name="ship" value="${k}"${i?'':' checked'}><div><div style="font-weight:700">${SHIP[k].n}</div><div class="p-desc">${SHIP[k].d} · ${vnd(SHIP[k].fee)}${k==='std'?' (miễn phí đơn từ 500.000đ)':''}</div></div></label>`).join('')}</div></div>`);
const tot=Q('#page-checkout .order-summary-total');
tot.insertAdjacentHTML('beforebegin','<div class="cpn ck-cp"><input id="ckCp" placeholder="Nhập mã giảm giá"><button id="ckCpB">Áp dụng</button></div><div id="ckBreak"></div>');
function breakdown(){
  const sub=checkoutItems.reduce((a,c)=>a+c.priceVal*c.qty,0),d=Math.min(discAmt(sub),sub);
  const fee=checkoutItems.length?(shipK==='std'&&sub-d>=500000?0:SHIP[shipK].fee):0,total=sub-d+fee;
  $('ckBreak').innerHTML=`<div><span>Tạm tính</span><span>${vnd(sub)}</span></div>${d?`<div class="g"><span>Giảm giá${coupon?' ('+coupon.code+')':''}</span><span>-${vnd(d)}</span></div>`:''}<div><span>Vận chuyển (${SHIP[shipK].n})</span><span>${fee?vnd(fee):'Miễn phí'}</span></div>`;
  $('checkoutTotal').textContent=vnd(total);
}
const _rci=renderCheckoutItems;renderCheckoutItems=function(){_rci();breakdown()};
$('page-checkout').addEventListener('change',e=>{
  const r=e.target.closest('input[type=radio]');if(!r)return;
  r.closest('.payment-method').querySelectorAll('.payment-option').forEach(o=>o.classList.toggle('selected',o.contains(r)));
  if(r.name==='ship'){shipK=r.value;breakdown()}
});
$('ckCpB').onclick=()=>{$('cpnIn').value=$('ckCp').value;applyCoupon();breakdown()};
const _po=window.placeOrder;
window.placeOrder=function(){
  const q=s=>Q('#page-checkout '+s),nm=q('input[type="text"]'),ph=q('input[type="tel"]'),ad=q('textarea');
  if(!checkoutItems.length){toast('Giỏ hàng đang trống');return}
  if(nm.value.trim().length<2){toast('Vui lòng nhập họ tên người nhận');nm.focus();return}
  if(!/^(0|\+84)\d{9,10}$/.test(ph.value.replace(/[\s.-]/g,''))){toast('Số điện thoại chưa hợp lệ');ph.focus();return}
  if(ad.value.trim().length<10){toast('Vui lòng nhập địa chỉ nhận hàng đầy đủ');ad.focus();return}
  _po();
};

/* ---------- 7. Giỏ hàng: "Thường mua cùng" ---------- */
const _uc3=updateCart;
updateCart=function(){
  _uc3();const el=$('cartItems');if(!cart.length)return;
  const have=new Set(cart.map(c=>c.id)),pool=products.filter(p=>(p.cat==='audio'||p.cat==='component')&&p.priceVal<1500000&&!have.has(p.id));
  if(!pool.length)return;const h=stringToHash(cart.map(c=>c.id).join(','));
  const rec=[0,1,2].map(i=>pool[(h+i*37)%pool.length]).filter((p,i,a)=>a.indexOf(p)===i);
  el.insertAdjacentHTML('beforeend',`<div class="cr"><h4>🧩 Thường mua cùng</h4>${rec.map(p=>`<div class="cr-i"><img src="${getProductImage(p,80)}" alt=""><div><b>${p.name}</b><span>${p.price}</span></div><button aria-label="Thêm" onclick="addToCart(${p.id},event)">+</button></div>`).join('')}</div>`);
};
updateCart();

/* ---------- 8. Gợi ý cá nhân hóa theo sản phẩm đã xem ---------- */
const fy=document.createElement('section');fy.id='forYou';fy.innerHTML='<h2 class="h2">🎯 Dành riêng cho bạn</h2><div class="flash-row rec-row" id="fyRow"></div>';
$('recentSec').before(fy);
function drawFY(){
  const cs=[...new Set(recent.map(id=>products[id].cat))];
  const base=cs.length?products.filter(p=>cs.includes(p.cat)&&!recent.includes(p.id)):products.filter(p=>p.best);
  $('fyRow').innerHTML=base.sort((a,b)=>pMeta(b).v-pMeta(a).v).slice(0,12).map(p=>flCard(p,false)).join('');
  fy.querySelector('h2').textContent=cs.length?'🎯 Gợi ý dựa trên sản phẩm bạn đã xem':'🎯 Dành riêng cho bạn';
}
const _rr=renderRecent;renderRecent=function(){_rr();drawFY()};drawFY();

/* ---------- 9. Trợ lý AI: gợi ý nhanh, FAQ, thêm vào giỏ ngay trong chat ---------- */
const FAQ=[[/đổi trả|hoàn tiền|trả hàng/,'🔄 TechMart đổi trả trong 30 ngày nếu lỗi nhà sản xuất, miễn phí vận chuyển hai chiều. Sản phẩm cần còn đủ phụ kiện và hóa đơn.'],[/bảo hành/,'🛡️ Bảo hành chính hãng: điện thoại 12 tháng, laptop 24 tháng, linh kiện 12–36 tháng tùy hãng.'],[/trả góp/,'💳 Trả góp 0% qua thẻ tín dụng hoặc công ty tài chính, trả trước từ 30%, duyệt trong 5 phút. Bạn có thể xem ước tính ngay trên trang sản phẩm.'],[/giao hàng|vận chuyển|ship|freeship/,'🚚 Miễn phí vận chuyển đơn từ 500.000đ. Giao tiêu chuẩn 2–4 ngày, hỏa tốc 2 giờ nội thành.'],[/mã giảm|voucher|khuyến mãi|coupon/,'🎟️ Bạn có thể thử mã TECH50, GIAM10, TECHMART trong giỏ hàng, hoặc quay Vòng quay may mắn 🎁 để nhận thêm mã.'],[/tra cứu|đơn hàng|theo dõi đơn/,'📦 Vào mục “Tra cứu đơn hàng” trên thanh đầu trang và nhập mã đơn (dạng TM123456).']];
const _sam=window.sendAiMessage;
window.sendAiMessage=function(){
  const t=aiInput.value.trim();if(!t)return;
  const f=FAQ.find(x=>x[0].test(normalizeText(t)));if(!f)return _sam();
  aiMessages.insertAdjacentHTML('beforeend',`<div class="ai-msg user">${esc(t)}</div>`);aiInput.value='';aiMessages.scrollTop=aiMessages.scrollHeight;
  setTimeout(()=>{aiMessages.insertAdjacentHTML('beforeend',`<div class="ai-msg bot">${f[1]}</div>`);aiMessages.scrollTop=aiMessages.scrollHeight},500);
};
const chipsBox=document.createElement('div');chipsBox.className='ai-chips';
chipsBox.innerHTML=['📱 Điện thoại dưới 15 triệu','🎮 Laptop gaming','🎧 Tai nghe chống ồn','💳 Trả góp','🔄 Đổi trả','📦 Tra cứu đơn'].map(t=>`<button type="button">${t}</button>`).join('');
Q('.ai-input-area').before(chipsBox);
chipsBox.onclick=e=>{const b=e.target.closest('button');if(!b)return;aiInput.value=b.textContent.replace(/^\S+\s/,'');sendAiMessage()};
new MutationObserver(()=>{
  aiMessages.querySelectorAll('div[onclick^="openProduct("]:not([data-x])').forEach(d=>{
    d.dataset.x=1;const id=d.getAttribute('onclick').match(/\d+/)[0];
    d.insertAdjacentHTML('beforeend',`<button class="ai-add" aria-label="Thêm vào giỏ" onclick="event.stopPropagation();addToCart(${id},event)">🛒</button>`);
  });
}).observe(aiMessages,{childList:true,subtree:true});

/* ---------- 10. Tiện ích: phím Esc, nhãn trợ năng ---------- */
addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  QA('.overlay.active').forEach(o=>o.classList.remove('active'));
  if(RM.classList.contains('on'))reelClose();
});
const aria=()=>QA('button[title]:not([aria-label])').forEach(b=>b.setAttribute('aria-label',b.title));
aria();setTimeout(aria,1500);
})();


// Script block 6
(function(){
const $=id=>document.getElementById(id),Q=s=>document.querySelector(s),QA=s=>[...document.querySelectorAll(s)];
const vnd=n=>n.toLocaleString('vi-VN')+'đ';
const nrm=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').toLowerCase();
const pct=p=>p.badge&&p.badge[0]==='-'?parseInt(p.badge.slice(1)):0;
const z2=n=>String(n).padStart(2,'0');
const lsGet=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d}catch(e){return d}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};

/* ---------- 1. Trang chủ: Deal trong ngày + Mua theo nhu cầu / ngân sách ---------- */
const fsec=Q('section.flash');
if(fsec){
  const day=Math.floor(Date.now()/864e5),dl=products.filter(p=>pct(p)>=20),d=dl[day%dl.length];
  const old=Math.round(d.priceVal/(1-pct(d)/100)/1000)*1000;
  fsec.insertAdjacentHTML('beforebegin',`<section class="dod rv-in"><img src="${getProductImage(d,400)}" alt="${esc(d.name)}"><div><span class="dod-t">🌟 DEAL TRONG NGÀY</span><h3>${esc(d.name)}</h3><div class="dod-p">${d.price}<s>${vnd(old)}</s><span class="tag">${d.badge}</span></div><div class="dod-cd">Kết thúc sau <b id="dodH">00</b>:<b id="dodM">00</b>:<b id="dodS">00</b></div><div class="fl-bar"><i style="width:${60+d.id%35}%"></i><span>Đã bán ${pMeta(d).s}</span></div><div class="qv-btns"><button class="btn s" onclick="startCheckout(${d.id},event)">Mua ngay</button><button class="btn o" onclick="addToCart(${d.id},event)">🛒 Thêm vào giỏ</button><button class="btn o" data-product="${d.id}">Chi tiết</button></div></div></section>`);
  const NEED=[['🎮','Gaming','gaming'],['🎨','Sáng tạo nội dung','creator'],['📡','Không dây','wireless'],['🖥️','Màn hình 4K','4k'],['✨','Màn hình OLED','oled'],['🔇','Chống ồn ANC','anc']];
  const BUD=[['Dưới 5 triệu','0-5'],['5 – 15 triệu','5-15'],['15 – 30 triệu','15-30'],['Trên 30 triệu','30-999']];
  fsec.insertAdjacentHTML('beforebegin',`<section class="needS"><h2 class="h2">🎯 Mua sắm theo nhu cầu</h2><div class="need">${NEED.map(n=>`<button data-q="${n[2]}"><i>${n[0]}</i>${n[1]}</button>`).join('')}</div><div class="bud"><b>💰 Hoặc theo ngân sách:</b>${BUD.map(b=>`<button data-b="${b[1]}">${b[0]}</button>`).join('')}</div></section>`);
  Q('.needS').addEventListener('click',e=>{
    const q=e.target.closest('[data-q]'),b=e.target.closest('[data-b]');
    if(q)TM.runSearch(q.dataset.q);
    if(b){TM.runSearch('*');$('sPr').value=b.dataset.b;$('sPr').dispatchEvent(new Event('change'))}
  });
}

/* ---------- 2. Một bộ đếm giây dùng chung (deal ngày + hạn đặt hàng) ---------- */
setInterval(()=>{
  const n=new Date();
  if($('dodH')){const e=new Date(n);e.setHours(24,0,0,0);const s=Math.max(0,Math.floor((e-n)/1000));$('dodH').textContent=z2(Math.floor(s/3600));$('dodM').textContent=z2(Math.floor(s%3600/60));$('dodS').textContent=z2(s%60)}
  if($('cutT')){const t=new Date(n);t.setHours(17,0,0,0);if(n>=t)t.setDate(t.getDate()+1);const s=Math.floor((t-n)/1000);$('cutT').textContent=z2(Math.floor(s/3600))+':'+z2(Math.floor(s%3600/60))+':'+z2(s%60)}
},1000);

/* ---------- 3. Trang sản phẩm: huy hiệu bán chạy, hạn đặt hàng, nhận tại cửa hàng, thanh tab, hỏi đáp ---------- */
/* LƯU Ý: tình trạng tồn kho theo cửa hàng bên dưới là dữ liệu mô phỏng cho demo; khi chạy thật hãy nối với API kho. */
const _op4=openProduct;
openProduct=function(id){
  _op4(id);const p=products[+id];if(!p)return;const pp=$('page-product');
  const rank=1+products.filter(x=>x.cat===p.cat&&pMeta(x).v>pMeta(p).v).length,pt=pp.querySelector('.pt');
  if(pt&&rank<=20)pt.insertAdjacentHTML('beforebegin',`<div class="bsl">🏆 Top ${rank} bán chạy · ${cats[p.cat][1]}</div>`);
  const dv=pp.querySelector('.deliv');
  if(dv)dv.insertAdjacentHTML('afterend','<div class="cut">⏱️ Đặt trong <b id="cutT">--:--:--</b> để được xử lý và giao nhanh nhất</div>');
  const lv=pp.querySelector('.live');
  if(lv){
    const S=[['TechMart Quận 7','Nhận sau 1 giờ'],['TechMart Hà Nội','Nhận sau 2 giờ']];
    const st=i=>{const k=(p.id+i*2)%4;return k===0?['no','Hết hàng – có thể đặt chuyển kho']:k===1?['lo','Còn ít · '+S[i][1]]:['ok','Còn hàng · '+S[i][1]]};
    lv.insertAdjacentHTML('afterend',`<div class="pick"><b class="t">🏬 Nhận tại cửa hàng</b>${S.map((s,i)=>{const x=st(i);return`<div class="r"><span>${s[0]}</span><span class="${x[0]}">${x[1]}</span></div>`}).join('')}</div>`);
  }
  const shop=pp.querySelector('.shop');
  if(shop&&!pp.querySelector('.ptabs'))shop.insertAdjacentHTML('beforebegin','<div class="ptabs"><button data-t="desc">📝 Mô tả</button><button data-t="spec">⚙️ Thông số</button><button data-t="qa">💬 Hỏi đáp</button><button data-t="rev">⭐ Đánh giá</button></div>');
  const lastQa=QA('#page-product .qa').pop();
  if(lastQa)lastQa.insertAdjacentHTML('afterend','<form class="qa-f" id="qaF"><input id="qaI" placeholder="Đặt câu hỏi cho cửa hàng về sản phẩm này..." maxlength="200"><button>Gửi</button></form>');
};
$('page-product').addEventListener('click',e=>{
  const b=e.target.closest('.ptabs button');if(!b)return;const pp=$('page-product');let el=null;
  if(b.dataset.t==='desc')el=pp.querySelector('.pg');
  if(b.dataset.t==='spec'){const t=pp.querySelector('.spec-t');el=t&&t.closest('.box')}
  if(b.dataset.t==='qa')el=[...pp.querySelectorAll('h3.hd')].find(h=>h.textContent.includes('Hỏi đáp'));
  if(b.dataset.t==='rev'){const r=$('revList');el=r&&r.closest('.box')}
  if(el)el.scrollIntoView({behavior:'smooth',block:'start'});
});
$('page-product').addEventListener('submit',e=>{
  if(e.target.id!=='qaF')return;e.preventDefault();
  const i=$('qaI'),t=i.value.trim();if(t.length<5){toast('Vui lòng nhập câu hỏi dài hơn');return}
  e.target.insertAdjacentHTML('beforebegin',`<div class="qa"><b>${esc(t)}</b><span>Cảm ơn bạn! TechMart sẽ trả lời trong vòng 24 giờ.</span></div>`);
  i.value='';toast('✅ Đã gửi câu hỏi');
});

/* ---------- 4. Giỏ hàng: lưu để mua sau + thang quà tặng ---------- */
let later=lsGet('tm_later',[]);
const RW=[[500000,'🚚 Freeship'],[5000000,'🎁 Tặng chuột không dây'],[15000000,'🎁 Tặng balo cao cấp']];
const _uc4=updateCart;
updateCart=function(){
  _uc4();const el=$('cartItems');
  QA('#cartItems .ci').forEach(ci=>{const x=ci.querySelector('[data-cr]');if(x&&!ci.querySelector('.ci-l'))x.insertAdjacentHTML('beforebegin',`<button class="ci-l" data-cl="${x.dataset.cr}" data-cv="${x.dataset.cv}">Để sau</button>`)});
  const total=cart.reduce((a,c)=>a+cartItemUnitPrice(c)*c.qty,0),sh=Q('#cartDrawer .ship');
  if(sh){let r=$('rwd');if(!r){sh.insertAdjacentHTML('beforeend','<div id="rwd"></div>');r=$('rwd')}
    r.innerHTML=RW.map(t=>`<span class="${total>=t[0]?'on':''}">${total>=t[0]?'✓ ':''}${t[1]} từ ${t[0]>=1e6?t[0]/1e6+'tr':t[0]/1e3+'k'}</span>`).join('')}
  if(later.length)el.insertAdjacentHTML('beforeend',`<div class="cr"><h4>🕒 Đã lưu để mua sau (${later.length})</h4>${later.filter(i=>products[i]).map(i=>{const p=products[i];return`<div class="cr-i"><img src="${getProductImage(p,80)}" alt=""><div><b>${p.name}</b><span>${p.price}</span></div><button aria-label="Chuyển vào giỏ" data-lb="${p.id}">🛒</button></div>`}).join('')}</div>`);
};
$('cartItems').addEventListener('click',e=>{
  const l=e.target.closest('[data-cl]'),b=e.target.closest('[data-lb]');
  if(l){const id=+l.dataset.cl,variant=Number(l.dataset.cv)||0;cart=cart.filter(c=>c.id!==id||(Number(c.variantIndex)||0)!==variant);later=[id,...later.filter(x=>x!==id)];lsSet('tm_later',later);updateCart();toast('🕒 Đã lưu để mua sau')}
  if(b){const id=+b.dataset.lb;later=later.filter(x=>x!==id);lsSet('tm_later',later);addToCart(id)}
});
updateCart();

/* ---------- 5. Thanh toán: gói quà, hóa đơn VAT, lưu địa chỉ ---------- */
const GIFT=20000;
Q('#page-checkout .checkout-left').insertAdjacentHTML('beforeend',`<div class="checkout-section"><h3>4. Tùy chọn thêm</h3><label class="chk" style="margin-bottom:14px"><input type="checkbox" id="ckGift"><span>🎁 Gói quà tặng kèm thiệp chúc mừng (+${vnd(GIFT)})</span></label><label class="chk" style="margin-bottom:14px"><input type="checkbox" id="ckVat"><span>🧾 Xuất hóa đơn VAT cho công ty</span></label><div id="ckVatF" style="display:none"><div class="form-group"><label>Tên công ty</label><input id="ckCo" type="text" placeholder="Công ty TNHH ..."></div><div class="form-group"><label>Mã số thuế (10 hoặc 13 số)</label><input id="ckMst" type="text" inputmode="numeric" placeholder="0312345678"></div></div><label class="chk"><input type="checkbox" id="ckSave" checked><span>💾 Lưu thông tin giao hàng cho lần mua sau</span></label></div>`);
const ct=$('checkoutTotal');
const obs=new MutationObserver(()=>{
  const g=$('ckGift');if(!g||!g.checked)return;
  ct.textContent=vnd(+ct.textContent.replace(/\D/g,'')+GIFT);
  $('ckBreak').insertAdjacentHTML('beforeend',`<div><span>Gói quà</span><span>${vnd(GIFT)}</span></div>`);
  obs.takeRecords();
});
obs.observe(ct,{childList:true,characterData:true,subtree:true});
$('ckGift').addEventListener('change',()=>renderCheckoutItems());
$('ckVat').addEventListener('change',e=>{$('ckVatF').style.display=e.target.checked?'block':'none'});
const CK={n:'#page-checkout input[type="text"]',p:'#page-checkout input[type="tel"]',a:'#page-checkout textarea'};
const sv=lsGet('tm_addr',null);
if(sv){if(!Q(CK.n).value)Q(CK.n).value=sv.n||'';if(!Q(CK.p).value)Q(CK.p).value=sv.p||'';if(!Q(CK.a).value)Q(CK.a).value=sv.a||''}
const _po4=window.placeOrder;
window.placeOrder=function(){
  if(!checkoutItems.length){return _po4()}
  if($('ckVat').checked){
    if($('ckCo').value.trim().length<3){toast('Vui lòng nhập tên công ty xuất hóa đơn');$('ckCo').focus();return}
    if(!/^(\d{10}|\d{13})$/.test($('ckMst').value.replace(/[\s-]/g,''))){toast('Mã số thuế cần 10 hoặc 13 chữ số');$('ckMst').focus();return}
  }
  const v={n:Q(CK.n).value.trim(),p:Q(CK.p).value.trim(),a:Q(CK.a).value.trim()};
  _po4();
  if(!checkoutItems.length&&$('ckSave').checked)lsSet('tm_addr',v);
};

/* ---------- 6. Tìm kiếm gợi ý không dấu + "Xem tất cả kết quả" ---------- */
$('sr').insertAdjacentHTML('afterend','<a class="sug-all" id="sAll" style="display:none">Xem tất cả kết quả →</a>');
let t4;
$('si').addEventListener('input',e=>{
  clearTimeout(t4);
  t4=setTimeout(()=>{
    const raw=e.target.value.trim(),k=nrm(raw);if(!k){$('sAll').style.display='none';return}
    const t=k.split(/\s+/),r=products.filter(p=>{if(!p._n)p._n=nrm(p.name+' '+p.brand);return t.every(w=>p._n.includes(w))}).slice(0,8);
    $('s1').style.display=$('s2').style.display='none';$('s3').style.display='block';
    $('sr').innerHTML=r.map(sug).join('');$('s4').style.display=r.length?'none':'block';
    $('sAll').style.display=r.length?'block':'none';
  },380);
});
$('sAll').onclick=()=>TM.runSearch($('si').value);

/* ---------- 7. Tài khoản: tiến độ hạng thành viên + yêu cầu đổi trả ---------- */
const RTK='tm_returns';
const rtM=document.createElement('div');rtM.className='overlay';rtM.id='rtM';
rtM.innerHTML='<div class="modal qv-modal" style="max-width:520px;flex-direction:column;padding:30px"><button class="close-modal" id="rtX" aria-label="Đóng">✕</button><h3 style="font-size:1.4rem;font-weight:800">🔄 Yêu cầu đổi trả</h3><p style="color:var(--mut);margin:4px 0 16px;font-size:.9rem">Đơn <b id="rtC"></b> – đổi trả miễn phí trong 30 ngày nếu lỗi nhà sản xuất.</p><div class="form-group"><label>Lý do</label><select id="rtR" style="width:100%;padding:12px;border:2px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink);font:inherit"><option>Sản phẩm bị lỗi</option><option>Giao sai sản phẩm</option><option>Sản phẩm không đúng mô tả</option><option>Đổi ý (còn nguyên seal)</option></select></div><div class="form-group"><label>Mô tả thêm</label><textarea id="rtN" rows="3" placeholder="Mô tả tình trạng sản phẩm..."></textarea></div><button class="submit" id="rtS">Gửi yêu cầu</button></div>';
document.body.appendChild(rtM);
let rtCode='';
const _ra=renderAccount;
renderAccount=function(){
  _ra();const body=$('accBody');if(!body)return;
  const od=getOrders(),pts=Math.floor(od.reduce((a,o)=>a+o.val,0)/10000);
  const T=[['🥉 Thành viên',0],['🥈 Bạc',1000],['🥇 Vàng',5000]],ni=pts>=5000?-1:pts>=1000?2:1;
  const pr=ni<0?100:Math.min(100,(pts-T[ni-1][1])/(T[ni][1]-T[ni-1][1])*100);
  body.insertAdjacentHTML('afterbegin',`<div class="loy"><b>🏅 Hạng thành viên</b><div class="bar"><i style="width:${pr}%"></i></div><small style="color:var(--mut)">${ni<0?'Bạn đang ở hạng cao nhất – '+T[2][0]:`Còn ${(T[ni][1]-pts).toLocaleString('vi-VN')} điểm để lên ${T[ni][0]}`}</small></div>`);
  QA('#accBody .ord').forEach(o=>{const c=o.querySelector('b');if(c&&!o.querySelector('.rt-b'))o.insertAdjacentHTML('beforeend',`<button class="rt-b" data-rt="${c.textContent}">Đổi trả</button>`)});
  const rt=lsGet(RTK,[]);
  if(rt.length)body.insertAdjacentHTML('beforeend',`<div class="box" style="margin-top:24px"><h3 class="hd">🔄 Yêu cầu đổi trả</h3>${rt.map(r=>`<div class="rt-i"><b>${esc(r.code)}</b><span>${esc(r.date)}</span><span style="flex:1">${esc(r.reason)}</span><b style="color:var(--ok)">${esc(r.status)}</b></div>`).join('')}</div>`);
};
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-rt]');
  if(b){rtCode=b.dataset.rt;$('rtC').textContent=rtCode;$('rtN').value='';rtM.classList.add('active')}
  if(e.target===rtM||e.target.closest('#rtX'))rtM.classList.remove('active');
});
$('rtS').onclick=()=>{
  const rt=lsGet(RTK,[]);
  if(rt.some(r=>r.code===rtCode)){toast('Đơn này đã có yêu cầu đổi trả');rtM.classList.remove('active');return}
  rt.unshift({code:rtCode,reason:$('rtR').value+($('rtN').value.trim()?': '+$('rtN').value.trim().slice(0,120):''),date:new Date().toLocaleDateString('vi-VN'),status:'Đang xử lý'});
  lsSet(RTK,rt);rtM.classList.remove('active');toast('✅ Đã gửi yêu cầu đổi trả');renderAccount();
};

/* ---------- 9. Trang cửa hàng: trạng thái mở cửa theo giờ thực + chỉ đường ---------- */
function stores(){
  const n=new Date(),m=n.getHours()*60+n.getMinutes(),open=m>=480&&m<1290;
  QA('#page-stores .cc').forEach(c=>{
    const ps=c.querySelectorAll('p');if(ps.length<2)return;
    const addr=ps[0].textContent;
    ps[1].style.color=open?'var(--ok)':'#d97706';
    ps[1].textContent=open?'● Đang mở cửa · đóng lúc 21:30':'● Đã đóng cửa · mở lại lúc 08:00';
    if(!c.querySelector('.stores-extra'))c.insertAdjacentHTML('beforeend',`<div class="stores-extra">🕗 Giờ mở cửa: 08:00 – 21:30 mỗi ngày<br><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addr)}" target="_blank" rel="noopener">🧭 Chỉ đường</a></div>`);
  });
}
stores();setInterval(stores,60000);
const aria=()=>QA('button[title]:not([aria-label])').forEach(b=>b.setAttribute('aria-label',b.title));
aria();
})();



// Script block 8
/* ===== BẮT BUỘC ĐĂNG NHẬP: chưa đăng nhập thì bấm vào bất cứ đâu cũng mở cửa sổ đăng nhập ===== */
(function(){
  const SAFE='#ov, #splash, #cookie, #toast';
  const show=()=>{ov.classList.add('active');try{auGo('pLogin')}catch(e){}};
  const block=e=>{
    if(isLoggedIn||e.target.closest(SAFE))return false;
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();show();return true;
  };
  ['click','mousedown','touchstart','auxclick'].forEach(t=>document.addEventListener(t,e=>{
    if(t==='click'||t==='auxclick'){block(e)}
    else if(!isLoggedIn&&!e.target.closest(SAFE)&&e.target.closest('input,textarea,select'))block(e);
  },true));
  document.addEventListener('focusin',e=>{
    if(!isLoggedIn&&!e.target.closest(SAFE)&&e.target.matches('input,textarea,select,button')){e.target.blur();show()}
  },true);
  document.addEventListener('keydown',e=>{
    if(isLoggedIn||e.target.closest(SAFE))return;
    if(e.key==='Escape')return;
    if(e.key==='/'||e.key==='Enter'||e.key===' '||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){e.preventDefault();e.stopImmediatePropagation();show()}
  },true);
  addEventListener('load',()=>setTimeout(()=>{if(!isLoggedIn)show()},0));
  setTimeout(()=>{if(!isLoggedIn&&!ov.classList.contains('active')&&document.readyState==='complete')show()},2500);
})();


// Script block 9
(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
/* 1. Tiến trình cuộn + nút lên đầu */
var pg=$('#luxProg'),tp=$('#luxTop'),rg=$('#luxRing');
addEventListener('scroll',function(){var h=document.documentElement,m=h.scrollHeight-innerHeight,r=m>0?scrollY/m:0;pg.style.width=r*100+'%';rg.style.strokeDashoffset=132*(1-r);tp.classList.toggle('on',scrollY>600)},{passive:true});
tp.onclick=function(){scrollTo({top:0,behavior:'smooth'})};
/* 2. Phím tắt tìm kiếm: "/" hoặc Ctrl+K */
var si=$('#si');
if(si){var sb=$('.search-bar');var k=document.createElement('kbd');k.textContent='/';sb.insertBefore(k,sb.querySelector('button'));
addEventListener('keydown',function(e){var t=e.target.tagName;if((e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(t))||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){e.preventDefault();si.focus()}})}
/* 3. Bỏ emoji ở tiêu đề để giao diện sang hơn */
var EM=/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{FE0F}]\s*/gu;
function clean(){$$('.h2,.sec-h h2,.flash-h h2,.eyebrow,.dod-t,.search-title,.ft h4,.ref h3,.news h3').forEach(function(el){var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){if(EM.test(n.nodeValue)){EM.lastIndex=0;n.nodeValue=n.nodeValue.replace(EM,'')}EM.lastIndex=0}})}
clean();[400,1500,3500].forEach(function(t){setTimeout(clean,t)});
var mt;new MutationObserver(function(){clearTimeout(mt);mt=setTimeout(clean,250)}).observe(document.body,{childList:true,subtree:true});
/* 4. Biểu tượng thanh toán ở chân trang */
var fb=$('.ft-bottom');if(fb){var d=document.createElement('div');d.className='ft-pay';d.innerHTML=['VISA','Mastercard','MoMo','ZaloPay','VNPay','COD','Trả góp 0%'].map(function(x){return'<span>'+x+'</span>'}).join('');fb.parentNode.insertBefore(d,fb)}
/* 5. Trang chi tiết: giao hàng dự kiến, tồn kho, người đang xem, zoom ảnh, thanh mua cố định */
var pp=$('#page-product'),st=$('#luxStick');
function enhance(){
if(!pp||!$('#mainImg',pp)||$('.lux-info',pp))return;
var p;try{p=curP}catch(e){}if(!p)return;
var left=3+(p.id*7)%14,view=8+(p.id*13)%41;
var info=document.createElement('div');info.className='lux-info';
info.innerHTML='<div><i>◔</i><span>'+(left<=8?'<span class="lux-low">Chỉ còn '+left+' sản phẩm</span>':'Còn hàng tại kho')+' · <b>'+view+'</b> người đang xem</span></div><div><i>✓</i><span>Chính hãng 100% · đổi trả 30 ngày · bảo hành toàn quốc</span></div>';
var tgt=$('.add-cart,.btn.s',pp);var host=tgt?tgt.closest('div'):null;
if(host&&host.parentNode)host.parentNode.insertBefore(info,host);else $('.pd > div:nth-child(2)',pp)&&$('.pd > div:nth-child(2)',pp).appendChild(info);
$('#luxSN').innerHTML=p.name.slice(0,48)+'<b>'+p.price+'</b>';
$('#luxSA').onclick=function(e){addToCart(p.id,e,+($('#qty')&&$('#qty').textContent)||1)};
$('#luxSB').onclick=function(e){startCheckout(p.id,e)};
}
if(pp){new MutationObserver(function(){enhance()}).observe(pp,{childList:true});
new MutationObserver(function(){st.classList.toggle('on',pp.classList.contains('active'))}).observe(pp,{attributes:true,attributeFilter:['class']})}
/* 6. Thẻ deal nổi bật nghiêng 3D theo chuột */
var hc=$('.hero-card:not(.hero-video-card)');if(hc&&matchMedia('(hover:hover)').matches){hc.addEventListener('mousemove',function(e){var r=hc.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;hc.style.transform='perspective(900px) rotateY('+x*14+'deg) rotateX('+-y*14+'deg) translateZ(0)'});hc.addEventListener('mouseleave',function(){hc.style.transition='transform .5s';hc.style.transform='none';setTimeout(function(){hc.style.transition=''},500)})}
})();


// Script block 10
(function(){
var $=function(s){return document.querySelector(s)},rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* 1. Hero: hạt phát sáng tương tác chuột, sao băng, gợn sóng, parallax */
var hm=$('.hero-main');
if(hm){var sp=document.createElement('div');sp.className='hero-spot';hm.prepend(sp);
if(!rm){var cv=document.createElement('canvas');cv.id='heroCv';hm.prepend(cv);var c=cv.getContext('2d'),W,H,D=Math.min(devicePixelRatio||1,2),P=[],ST=[],RP=[],vis=true,M={x:-999,y:-999,on:0},HUE=[238,330,160,45],SPR=HUE.map(function(h){var o=document.createElement('canvas');o.width=o.height=48;var g=o.getContext('2d'),r=g.createRadialGradient(24,24,0,24,24,24);r.addColorStop(0,'hsla('+h+',95%,70%,1)');r.addColorStop(.25,'hsla('+h+',95%,62%,.55)');r.addColorStop(1,'hsla('+h+',95%,60%,0)');g.fillStyle=r;g.fillRect(0,0,48,48);return o});
function mk(){return{x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.6,vy:(Math.random()-.5)*.6,r:1+Math.random()*2.2,h:Math.random()*4|0,t:Math.random()*6.3}}
function rs(){W=hm.offsetWidth;H=hm.offsetHeight;cv.width=W*D;cv.height=H*D;c.setTransform(D,0,0,D,0,0);var n=Math.min(70,W*H/9000|0);while(P.length<n)P.push(mk());P.length=n}rs();addEventListener('resize',rs);
new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(hm);
hm.addEventListener('pointermove',function(e){var r=hm.getBoundingClientRect();M.x=e.clientX-r.left;M.y=e.clientY-r.top;M.on=1;hm.style.setProperty('--hx',M.x+'px');hm.style.setProperty('--hy',M.y+'px');var px=M.x/W-.5,py=M.y/H-.5;hm.querySelectorAll('.float').forEach(function(f,i){f.style.translate=(-px*(24+i*16))+'px '+(-py*(24+i*16))+'px'})});
hm.addEventListener('pointerleave',function(){M.on=0;M.x=M.y=-999;hm.querySelectorAll('.float').forEach(function(f){f.style.translate='0 0'})});
hm.addEventListener('pointerdown',function(e){var r=hm.getBoundingClientRect();RP.push({x:e.clientX-r.left,y:e.clientY-r.top,r:0})});
var T=0;(function L(){requestAnimationFrame(L);if(!vis||document.hidden)return;T++;c.clearRect(0,0,W,H);c.globalCompositeOperation='lighter';
if(T%260===0&&Math.random()<.8)ST.push({x:Math.random()*W*.8,y:Math.random()*H*.4,vx:6+Math.random()*4,vy:3+Math.random()*3,l:1});
ST=ST.filter(function(s){s.x+=s.vx;s.y+=s.vy;s.l-=.016;var g=c.createLinearGradient(s.x,s.y,s.x-s.vx*9,s.y-s.vy*9);g.addColorStop(0,'rgba(255,255,255,'+s.l+')');g.addColorStop(1,'rgba(99,102,241,0)');c.strokeStyle=g;c.lineWidth=2;c.beginPath();c.moveTo(s.x,s.y);c.lineTo(s.x-s.vx*9,s.y-s.vy*9);c.stroke();return s.l>0});
P.forEach(function(a,i){var dx=a.x-M.x,dy=a.y-M.y,d=Math.hypot(dx,dy);if(M.on&&d<170){var f=(1-d/170)*.9;a.vx+=dx/d*f*.09;a.vy+=dy/d*f*.09}
RP.forEach(function(q){var ex=a.x-q.x,ey=a.y-q.y,ed=Math.hypot(ex,ey);if(Math.abs(ed-q.r)<24){a.vx+=ex/ed*.7;a.vy+=ey/ed*.7}});
a.vx*=.985;a.vy*=.985;if(Math.abs(a.vx)+Math.abs(a.vy)<.15){a.vx+=(Math.random()-.5)*.05;a.vy+=(Math.random()-.5)*.05}
a.x+=a.vx;a.y+=a.vy;a.t+=.03;if(a.x<-10)a.x=W+10;if(a.x>W+10)a.x=-10;if(a.y<-10)a.y=H+10;if(a.y>H+10)a.y=-10;
var z=a.r*(5+Math.sin(a.t)*1.6);c.drawImage(SPR[a.h],a.x-z,a.y-z,z*2,z*2);
for(var j=i+1;j<P.length;j++){var b=P[j],e=Math.hypot(a.x-b.x,a.y-b.y);if(e<120){var g=c.createLinearGradient(a.x,a.y,b.x,b.y);g.addColorStop(0,'hsla('+HUE[a.h]+',90%,65%,'+.4*(1-e/120)+')');g.addColorStop(1,'hsla('+HUE[b.h]+',90%,65%,'+.4*(1-e/120)+')');c.strokeStyle=g;c.lineWidth=1;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()}}
if(M.on&&d<190){c.strokeStyle='rgba(255,255,255,'+.5*(1-d/190)+')';c.lineWidth=1;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(M.x,M.y);c.stroke()}});
RP=RP.filter(function(q){q.r+=5;c.strokeStyle='rgba(244,63,94,'+Math.max(0,.6-q.r/260)+')';c.lineWidth=2;c.beginPath();c.arc(q.x,q.y,q.r,0,6.3);c.stroke();return q.r<260});c.globalCompositeOperation='source-over'})()}}
/* 2. Ánh sáng theo chuột trên thẻ */
document.addEventListener('mousemove',function(e){var t=e.target.closest&&e.target.closest('.product-card,.cc,.tcard');if(t){var r=t.getBoundingClientRect();t.style.setProperty('--mx',e.clientX-r.left+'px');t.style.setProperty('--my',e.clientY-r.top+'px')}},{passive:true});
/* 3. Tìm kiếm bằng giọng nói (vi-VN) */
var SR=window.SpeechRecognition||window.webkitSpeechRecognition,sb=$('.search-bar button'),si=$('#si');
if(SR&&sb&&si){var m=document.createElement('button');m.id='micB';m.type='button';m.title='Tìm bằng giọng nói';m.textContent='🎤';sb.before(m);
m.onclick=function(){var r=new SR();r.lang='vi-VN';r.onstart=function(){m.classList.add('on');toast('🎤 Đang nghe… hãy nói tên sản phẩm')};r.onend=function(){m.classList.remove('on')};
r.onresult=function(e){si.value=e.results[0][0].transcript;si.dispatchEvent(new Event('input',{bubbles:true}));si.focus()};r.onerror=function(){toast('Không nhận được giọng nói, thử lại nhé')};try{r.start()}catch(x){}}}
/* 4. Về đầu trang + vòng tiến độ cuộn */
var tb=document.createElement('button');tb.id='topB';tb.setAttribute('aria-label','Về đầu trang');tb.innerHTML='<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" stroke="var(--line)"/><circle id="topC" cx="24" cy="24" r="21" stroke="var(--p)" stroke-dasharray="132" stroke-dashoffset="132" stroke-linecap="round"/></svg>↑';
document.body.appendChild(tb);tb.onclick=function(){scrollTo({top:0,behavior:'smooth'})};
addEventListener('scroll',function(){var h=document.documentElement,p=scrollY/Math.max(1,h.scrollHeight-innerHeight);$('#topC').style.strokeDashoffset=132*(1-p);tb.classList.toggle('show',scrollY>500)},{passive:true});
/* 5. TechMart Live – kiểu Shopee Live / TikTok Shop */
function live(){var fs=$('section.flash');if(!fs||$('.live')||!(typeof products!=='undefined'?products:null)||!products.length)return;
var pick=products.filter(function(p){return p.hot}),i=0,v=1200+Math.floor(Math.random()*900),el=document.createElement('section');el.className='live';
function draw(){var p=pick[i%pick.length],l=Math.floor(8+Math.random()*30);el.innerHTML='<img src="'+getProductImage(p,300)+'" alt=""><div class="lv-i"><span class="lv-tag">LIVE</span> <small>👁 <b id="lvV">'+v.toLocaleString('vi-VN')+'</b> đang xem</small><b class="t">'+p.name+'</b><div>Giá live: <b>'+p.price+'</b> · Còn '+l+' suất</div></div><button class="lv-b" onclick="openProduct('+p.id+')">Chốt đơn →</button>'}
fs.before(el);draw();
setInterval(function(){v+=Math.floor(Math.random()*30)-8;var n=$('#lvV');if(n)n.textContent=v.toLocaleString('vi-VN');if(!rm){var h=document.createElement('span');h.className='heart';h.textContent=['❤️','🔥','👏','😍'][Math.random()*4|0];h.style.right=(20+Math.random()*120)+'px';el.appendChild(h);setTimeout(function(){h.remove()},2400)}},1100);
setInterval(function(){i++;draw()},12000)}
setTimeout(live,900);
})();


// Script block 11
(function(){var $=function(s){return document.querySelector(s)},V=function(n){return Math.round(n).toLocaleString('vi-VN')+'đ'};
function sp(a,w,h){var mn=Math.min.apply(0,a),mx=Math.max.apply(0,a),r=mx-mn||1,P=a.map(function(v,i){return[i/(a.length-1)*w,h-4-(v-mn)/r*(h-8)]}),d='M'+P[0][0].toFixed(1)+' '+P[0][1].toFixed(1);for(var i=0;i<P.length-1;i++){var A=P[i-1]||P[i],B=P[i],C=P[i+1],E=P[i+2]||C;d+='C'+(B[0]+(C[0]-A[0])/6).toFixed(1)+' '+(B[1]+(C[1]-A[1])/6).toFixed(1)+' '+(C[0]-(E[0]-B[0])/6).toFixed(1)+' '+(C[1]-(E[1]-B[1])/6).toFixed(1)+' '+C[0].toFixed(1)+' '+C[1].toFixed(1)}return d}
/* 1. Bảng biến động thị trường (cập nhật liên tục) */
var IT=[['VGA RTX 4090',52990000],['iPhone 15 Pro Max',29990000],['RAM DDR5 32GB',3290000],['MacBook Air M3',27990000]];
IT.forEach(function(t){t.s=[];var v=t[1]*.97;for(var i=0;i<48;i++){v*=1+(Math.random()-.48)*.008;t.s.push(v)}});
var ah=$('.all-products-header');
if(ah){var m=document.createElement('section');m.className='mk';m.innerHTML='<div class="sec-h" style="margin:0 0 22px"><h2>📊 Biến động giá thị trường</h2><p><span class="mk-live">LIVE</span> · cập nhật mỗi 2 giây</p></div><div class="mk-g">'+IT.map(function(t,i){return'<div class="mk-c"><small>'+t[0]+'</small><b class="mk-p" id="mp'+i+'"></b><span class="mk-d" id="md'+i+'"></span><svg viewBox="0 0 120 56" preserveAspectRatio="none"><defs><linearGradient id="mg'+i+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".3"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><path id="ma'+i+'" fill="url(#mg'+i+')"/><path class="l" id="ml'+i+'"/></svg></div>'}).join('')+'</div>';ah.before(m);
function up(){IT.forEach(function(t,i){t.s.push(t.s.shift()&&t.s[t.s.length-1]*(1+(Math.random()-.495)*.006));var l=t.s[47],d=(l/t.s[0]-1)*100,u=d>=0,c=u?'#10b981':'#f43f5e',p=sp(t.s,120,56),e=$('#mp'+i);if(e.textContent!==V(l)){e.textContent=V(l);e.style.color=c;setTimeout(function(){e.style.color=''},400)}
var b=$('#md'+i);b.textContent=(u?'▲ +':'▼ ')+d.toFixed(2)+'%';b.className='mk-d '+(u?'up':'dn');$('#ml'+i).setAttribute('d',p);$('#ml'+i).style.stroke=c;$('#ma'+i).setAttribute('d',p+'L120 56L0 56Z');$('#ma'+i).parentNode.parentNode.style.color=c})}
up();setInterval(function(){if(!document.hidden)up()},2000)}
/* 2. Biểu đồ biến động giá 30 ngày trên trang sản phẩm */
function chart(id){var p=(typeof products!=='undefined'?products:null)&&products.filter(function(x){return x.id==id})[0],pp=$('#page-product');if(!p||!pp||$('.pch'))return;
var sd=id*9301+49297,R=function(){sd=(sd*9301+49297)%233280;return sd/233280},a=[p.priceVal];for(var i=1;i<30;i++)a.unshift(a[0]*(1+(R()-.46)*.045*(i%7==0?2:1)));
var W=700,H=230,P=30,mn=Math.min.apply(0,a),mx=Math.max.apply(0,a),r=mx-mn||1,X=function(i){return P+i/29*(W-2*P)},Y=function(v){return 20+(1-(v-mn)/r)*(H-50)},
d=a.map(function(v,i){return(i?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)}).join(''),avg=a.reduce(function(s,v){return s+v},0)/30,diff=(1-p.priceVal/avg)*100,
dt=function(i){var x=new Date(Date.now()-(29-i)*864e5);return x.getDate()+'/'+(x.getMonth()+1)};
var h='<div class="pch"><h3><span>📈 Biến động giá 30 ngày</span><span class="mk-d '+(diff>=0?'up':'dn')+'">'+(diff>=0?'✔ Thấp hơn TB '+diff.toFixed(1)+'% – nên mua':'⏳ Cao hơn TB '+(-diff).toFixed(1)+'%')+'</span></h3><div class="pch-w"><svg viewBox="0 0 '+W+' '+H+'"><defs><linearGradient id="pa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6366f1" stop-opacity=".35"/><stop offset="1" stop-color="#6366f1" stop-opacity="0"/></linearGradient></defs>'+[0,1,2,3].map(function(k){return'<line x1="'+P+'" x2="'+(W-P)+'" y1="'+(20+k*(H-50)/3)+'" y2="'+(20+k*(H-50)/3)+'" stroke="var(--line)" stroke-dasharray="4 6"/>'}).join('')+'<path d="'+d+'L'+X(29)+' '+(H-30)+'L'+P+' '+(H-30)+'Z" fill="url(#pa)"/><path class="ln" id="pln" d="'+d+'"/><line id="pcx" y1="14" y2="'+(H-30)+'" stroke="var(--p)" stroke-dasharray="3 4" opacity="0"/><circle id="pcd" r="6" fill="#fff" stroke="var(--p)" stroke-width="3" opacity="0"/>'+[0,10,20,29].map(function(i){return'<text x="'+X(i)+'" y="'+(H-8)+'" text-anchor="middle" font-size="12" fill="var(--mut)" font-family="Space Grotesk">'+dt(i)+'</text>'}).join('')+'</svg><div class="pch-t" id="pct"></div></div><div class="pch-s"><div><span>Thấp nhất</span><b style="color:#059669">'+V(mn)+'</b></div><div><span>Trung bình</span><b>'+V(avg)+'</b></div><div><span>Cao nhất</span><b style="color:#e11d48">'+V(mx)+'</b></div></div></div>';
var s=pp.querySelector('.sim');s?s.insertAdjacentHTML('beforebegin',h):pp.insertAdjacentHTML('beforeend',h);
var ln=$('#pln');ln.style.setProperty('--len',ln.getTotalLength()+2);var w=$('.pch-w'),sv=w.querySelector('svg');
w.addEventListener('pointermove',function(e){var b=sv.getBoundingClientRect(),i=Math.max(0,Math.min(29,Math.round(((e.clientX-b.left)/b.width*W-P)/(W-2*P)*29))),x=X(i),y=Y(a[i]);var c=$('#pcx');c.setAttribute('x1',x);c.setAttribute('x2',x);c.setAttribute('opacity',1);var o=$('#pcd');o.setAttribute('cx',x);o.setAttribute('cy',y);o.setAttribute('opacity',1);var t=$('#pct');t.style.left=x/W*b.width+'px';t.style.top=y/H*b.height+'px';t.style.opacity=1;t.textContent=dt(i)+' · '+V(a[i])});
w.addEventListener('pointerleave',function(){['#pcx','#pcd'].forEach(function(q){$(q).setAttribute('opacity',0)});$('#pct').style.opacity=0})}
var _o=window.openProduct;if(_o)window.openProduct=function(id){var r=_o.apply(this,arguments);setTimeout(function(){chart(id)},80);return r};
/* 3. Command palette ⌘K / Ctrl+K (kiểu Shopify / Notion) */
var R=[['🏠 Trang chủ','home'],['📱 Điện thoại','phone'],['💻 Laptop','laptop'],['🖥️ Linh kiện PC','component'],['🎧 Âm thanh','audio'],['🖵 Màn hình','monitor'],['⚡ Khuyến mãi Flash Sale','promotions'],['📦 Tra cứu đơn hàng','track'],['🏬 Cửa hàng','stores'],['🛟 Hỗ trợ','support']],
cm=document.createElement('div');cm.id='cmdk';cm.innerHTML='<div><input placeholder="Gõ để tìm trang hoặc sản phẩm…  (Esc để đóng)" autocomplete="off"><div id="cmL"></div></div>';document.body.appendChild(cm);
var ci=cm.querySelector('input'),L=$('#cmL'),sel=0;
function list(){var q=ci.value.toLowerCase().trim(),it=R.filter(function(r){return!q||r[0].toLowerCase().indexOf(q)>-1}).map(function(r){return{t:r[0],k:'Đi tới',f:function(){navigate(r[1])}}});
if(q&&(typeof products!=='undefined'?products:null))products.filter(function(p){return p.name.toLowerCase().indexOf(q)>-1}).slice(0,7).forEach(function(p){it.push({t:'🛍️ '+p.name,k:p.price,f:function(){openProduct(p.id)}})});
L.innerHTML=it.map(function(x,i){return'<a class="'+(i==sel?'sel':'')+'" data-i="'+i+'">'+x.t+'<small>'+x.k+'</small></a>'}).join('')||'<a>Không có kết quả</a>';L._it=it}
function open(){cm.classList.add('on');ci.value='';sel=0;list();ci.focus()}function close(){cm.classList.remove('on')}
ci.oninput=function(){sel=0;list()};cm.onclick=function(e){if(e.target===cm)close();var a=e.target.closest('a[data-i]');if(a){close();L._it[a.dataset.i].f()}};
document.addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()=='k'){e.preventDefault();cm.classList.contains('on')?close():open()}else if(cm.classList.contains('on')){if(e.key=='Escape')close();else if(e.key=='ArrowDown'||e.key=='ArrowUp'){e.preventDefault();sel=(sel+(e.key=='ArrowDown'?1:-1)+L._it.length)%L._it.length;list()}else if(e.key=='Enter'&&L._it[sel]){close();L._it[sel].f()}}});
var sb=$('.search-bar button');if(sb){var k=document.createElement('kbd');k.className='kb';k.textContent='Ctrl K';k.style.cursor='pointer';k.onclick=open;sb.before(k)}
})();


// Script block 12
(function(){var $=function(s){return document.querySelector(s)},V=function(n){return Math.round(n).toLocaleString('vi-VN')+'đ'},rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function spl(P){var d='M'+P[0][0].toFixed(1)+' '+P[0][1].toFixed(1);for(var i=0;i<P.length-1;i++){var a=P[i-1]||P[i],b=P[i],c=P[i+1],e=P[i+2]||c;d+='C'+(b[0]+(c[0]-a[0])/6).toFixed(1)+' '+(b[1]+(c[1]-a[1])/6).toFixed(1)+' '+(c[0]-(e[0]-b[0])/6).toFixed(1)+' '+(c[1]-(e[1]-b[1])/6).toFixed(1)+' '+c[0].toFixed(1)+' '+c[1].toFixed(1)}return d}
/* 1. Biểu đồ giá mới: đường cong mượt, 7/30/90 ngày, khối lượng, TB, đỉnh/đáy */
function mk(id,base){var sd=id*9301+49297,R=function(){sd=(sd*9301+49297)%233280;return sd/233280},a=[base],v=[],i;for(i=1;i<90;i++)a.unshift(a[0]*(1+(R()-.46)*.04*(i%9==0?2.2:1)));for(i=0;i<90;i++)v.push(.2+R()*.8);return{a:a,v:v}}
function chart2(id){var p=(typeof products!=='undefined'?products:null)&&products.filter(function(x){return x.id==id})[0],pp=$('#page-product');if(!p||!pp)return;var o=pp.querySelector('.pch');o&&o.remove();if($('.c2'))return;
var S=mk(id,p.priceVal),N=30,W=720,H=280,PL=64,PR=18,PT=22,PB=36;
var h='<div class="c2"><div class="c2-h"><div><small>Biến động giá</small><b class="c2-big" id="c2p"></b><span class="mk-d" id="c2d"></span></div><div class="c2-tabs"><button data-n="7">7N</button><button data-n="30" class="on">30N</button><button data-n="90">90N</button></div></div><div class="c2-w" id="c2w"></div><div class="c2-act"><button id="c2al">🔔 Báo khi giảm giá</button><button id="c2sh">🔗 Chia sẻ biểu đồ</button><span id="c2tip" style="color:var(--mut);font-size:.85rem"></span></div>';
var cnt=[0,0,0,0,0].map(function(_,k){return Math.round(Math.pow(.42,4-k)*100*(1+(id%5)*.04))}),tot=cnt.reduce(function(a,b){return a+b},0),avg=cnt.reduce(function(s,c,k){return s+c*(k+1)},0)/tot;
h+='<h3 style="margin:28px 0 6px;font-weight:800">⭐ Đánh giá từ khách hàng</h3><div class="rv2"><div class="sc"><b>'+avg.toFixed(1)+'</b><div>'+'★'.repeat(Math.round(avg))+'☆'.repeat(5-Math.round(avg))+'</div><small>'+(tot*7+id)+' đánh giá · '+Math.round(avg/5*100-3)+'% giới thiệu</small></div><div>'+[4,3,2,1,0].map(function(k){return'<div class="rb"><span>'+(k+1)+' ★</span><i><s data-w="'+(cnt[k]/tot*100).toFixed(1)+'"></s></i><span>'+(cnt[k]/tot*100).toFixed(0)+'%</span></div>'}).join('')+'</div></div></div>';
var s=pp.querySelector('.sim');s?s.insertAdjacentHTML('beforebegin',h):pp.insertAdjacentHTML('beforeend',h);
setTimeout(function(){document.querySelectorAll('.rb s').forEach(function(e){e.style.width=e.dataset.w+'%'})},120);
var w=$('#c2w'),st={};
function draw(n){N=n;var a=S.a.slice(-n),vv=S.v.slice(-n),mn=Math.min.apply(0,a),mx=Math.max.apply(0,a),pd=(mx-mn)*.15||1,lo=mn-pd,hi=mx+pd,X=function(i){return PL+i/(n-1)*(W-PL-PR)},Y=function(x){return PT+(1-(x-lo)/(hi-lo))*(H-PT-PB-34)},
dt=function(i){var x=new Date(Date.now()-(n-1-i)*864e5);return x.getDate()+'/'+(x.getMonth()+1)},av=a.reduce(function(s,x){return s+x},0)/n,P=a.map(function(x,i){return[X(i),Y(x)]}),d=spl(P),im=a.indexOf(mn),ix=a.indexOf(mx),ch=(a[n-1]/a[0]-1)*100;
st={a:a,X:X,Y:Y,dt:dt,n:n};
$('#c2p').textContent=V(a[n-1]);var cd=$('#c2d');cd.textContent=(ch>=0?'▲ +':'▼ ')+ch.toFixed(1)+'% / '+n+' ngày';cd.className='mk-d '+(ch>=0?'dn':'up');
$('#c2tip').textContent=a[n-1]<=av?'✔ Giá đang thấp hơn trung bình '+((1-a[n-1]/av)*100).toFixed(1)+'% – thời điểm tốt để mua':'⏳ Giá cao hơn trung bình '+((a[n-1]/av-1)*100).toFixed(1)+'% – có thể chờ giảm';
var g='';[0,1,2,3].forEach(function(k){var y=PT+k*(H-PT-PB-34)/3,v=hi-k*(hi-lo)/3;g+='<line class="gl" x1="'+PL+'" x2="'+(W-PR)+'" y1="'+y+'" y2="'+y+'"/><text x="'+(PL-10)+'" y="'+(y+4)+'" text-anchor="end">'+(v/1e6>=1?(v/1e6).toFixed(2)+'tr':Math.round(v/1e3)+'k')+'</text>'});
var bw=Math.max(2,(W-PL-PR)/n*.6);vv.forEach(function(x,i){g+='<rect class="vb" x="'+(X(i)-bw/2)+'" y="'+(H-PB-x*28)+'" width="'+bw+'" height="'+x*28+'" rx="2"/>'});
for(var k=0;k<5;k++){var i=Math.round(k*(n-1)/4);g+='<text x="'+X(i)+'" y="'+(H-8)+'" text-anchor="middle">'+dt(i)+'</text>'}
w.innerHTML='<svg viewBox="0 0 '+W+' '+H+'"><defs><linearGradient id="c2a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6366f1" stop-opacity=".38"/><stop offset=".7" stop-color="#f43f5e" stop-opacity=".06"/><stop offset="1" stop-color="#f43f5e" stop-opacity="0"/></linearGradient><linearGradient id="c2l" x1="0" x2="1"><stop offset="0" stop-color="#6366f1"/><stop offset=".6" stop-color="#a855f7"/><stop offset="1" stop-color="#f43f5e"/></linearGradient><filter id="c2g"><feGaussianBlur stdDeviation="4"/></filter></defs>'+g+'<path d="'+d+'L'+X(n-1)+' '+(H-PB-34)+'L'+PL+' '+(H-PB-34)+'Z" fill="url(#c2a)"/><line class="av" x1="'+PL+'" x2="'+(W-PR)+'" y1="'+Y(av)+'" y2="'+Y(av)+'"/><text x="'+(W-PR)+'" y="'+(Y(av)-6)+'" text-anchor="end">TB '+V(av)+'</text><path d="'+d+'" stroke="url(#c2l)" opacity=".45" filter="url(#c2g)" fill="none" stroke-width="6"/><path class="c2ln" id="c2ln" d="'+d+'" stroke="url(#c2l)"/>'+
[[im,'#10b981','Thấp nhất'],[ix,'#f43f5e','Cao nhất']].map(function(m){return'<circle cx="'+X(m[0])+'" cy="'+Y(a[m[0]])+'" r="5" fill="#fff" stroke="'+m[1]+'" stroke-width="3"/><text x="'+Math.min(W-70,Math.max(70,X(m[0])))+'" y="'+(Y(a[m[0]])+(m[2]=='Cao nhất'?-12:20))+'" text-anchor="middle" style="fill:'+m[1]+'">'+m[2]+' '+V(a[m[0]])+'</text>'}).join('')+'<line id="c2x" y1="'+PT+'" y2="'+(H-PB)+'" stroke="var(--p)" stroke-dasharray="3 4" opacity="0"/><circle id="c2o" r="7" fill="#fff" stroke="var(--p)" stroke-width="3.5" opacity="0"/></svg><div class="c2-t" id="c2t"></div>';
var l=$('#c2ln');l.style.setProperty('--len',l.getTotalLength()+2)}
draw(30);
w.addEventListener('pointermove',function(e){var sv=w.querySelector('svg'),b=sv.getBoundingClientRect(),n=st.n,i=Math.max(0,Math.min(n-1,Math.round(((e.clientX-b.left)/b.width*W-PL)/(W-PL-PR)*(n-1)))),x=st.X(i),y=st.Y(st.a[i]),c=$('#c2x'),o=$('#c2o'),t=$('#c2t'),df=i?(st.a[i]/st.a[i-1]-1)*100:0;
c.setAttribute('x1',x);c.setAttribute('x2',x);c.setAttribute('opacity',1);o.setAttribute('cx',x);o.setAttribute('cy',y);o.setAttribute('opacity',1);t.style.left=x/W*b.width+'px';t.style.top=y/H*b.height+'px';t.style.opacity=1;t.innerHTML='<i>'+st.dt(i)+'</i>'+V(st.a[i])+' <span style="color:'+(df>0?'#fb7185':'#34d399')+'">'+(df>0?'▲':'▼')+Math.abs(df).toFixed(1)+'%</span>'});
w.addEventListener('pointerleave',function(){['#c2x','#c2o'].forEach(function(q){var e=$(q);e&&e.setAttribute('opacity',0)});$('#c2t').style.opacity=0});
document.querySelectorAll('.c2-tabs button').forEach(function(b){b.onclick=function(){document.querySelectorAll('.c2-tabs button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');draw(+b.dataset.n)}});
/* 2. Theo dõi giá (kiểu Amazon / CamelCamelCamel) */
var K='tm_alerts',al={};try{al=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}var bt=$('#c2al');
function sync(){bt.classList.toggle('on',!!al[id]);bt.textContent=al[id]?'✅ Đang theo dõi ≤ '+V(al[id]):'🔔 Báo khi giảm giá'}sync();
bt.onclick=function(){if(al[id])delete al[id];else{al[id]=Math.round(p.priceVal*.95/1e3)*1e3;toast('🔔 Sẽ báo khi giá ≤ '+V(al[id]))}try{localStorage.setItem(K,JSON.stringify(al))}catch(e){}sync()};
$('#c2sh').onclick=function(){var t=p.name+' – '+p.price+' (TechMart)';navigator.clipboard?navigator.clipboard.writeText(t).then(function(){toast('📋 Đã sao chép thông tin')}):toast(t)}}
var _o=window.openProduct;if(_o)window.openProduct=function(id){var r=_o.apply(this,arguments);setTimeout(function(){chart2(id)},260);return r};
/* 3. Biểu đồ tròn cơ cấu doanh số */
var mkS=$('.mk');if(mkS){var D=[['Điện thoại',34,'#6366f1'],['Laptop',26,'#f43f5e'],['Linh kiện PC',17,'#10b981'],['Âm thanh',11,'#f59e0b'],['Màn hình',12,'#a855f7']],C=2*Math.PI*72,off=0,d=document.createElement('section');d.className='c2';d.style.margin='28px 0';
d.innerHTML='<div class="sec-h" style="margin:0 0 18px"><h2>🍩 Cơ cấu doanh số theo danh mục</h2><p>Tháng này · cập nhật theo thời gian thực</p></div><div class="dn2"><div class="ctr"><svg viewBox="0 0 200 200">'+D.map(function(x,i){var s='<circle data-i="'+i+'" cx="100" cy="100" r="72" stroke="'+x[2]+'" stroke-dasharray="0 '+C+'" stroke-dashoffset="'+(-off)+'" data-d="'+(x[1]/100*C-3)+' '+C+'"/>';off+=x[1]/100*C;return s}).join('')+'</svg><div><b id="dnV">2,4 tỷ</b><small id="dnL">Tổng doanh thu</small></div></div><div class="lg">'+D.map(function(x,i){return'<div data-i="'+i+'"><i style="background:'+x[2]+'"></i>'+x[0]+'<b>'+x[1]+'%</b></div>'}).join('')+'</div></div>';mkS.after(d);
new IntersectionObserver(function(e,ob){if(e[0].isIntersecting){d.querySelectorAll('circle').forEach(function(c){c.style.strokeDasharray=c.dataset.d});ob.disconnect()}}).observe(d);
d.addEventListener('mouseover',function(e){var t=e.target.closest('[data-i]');d.querySelectorAll('circle').forEach(function(c){c.style.opacity=t&&c.dataset.i!=t.dataset.i?.25:1;c.style.strokeWidth=t&&c.dataset.i==t.dataset.i?32:26});if(t){var x=D[t.dataset.i];$('#dnV').textContent=x[1]+'%';$('#dnL').textContent=x[0]}else{$('#dnV').textContent='2,4 tỷ';$('#dnL').textContent='Tổng doanh thu'}});d.addEventListener('mouseleave',function(){d.dispatchEvent(new Event('mouseover'))})}
/* 4. Stories kiểu Instagram / TikTok Shop */
/* 5. Hiệu ứng bay vào giỏ hàng (kiểu AliExpress / Amazon) */
var _a=window.addToCart;if(_a&&!rm)window.addToCart=function(id,e,q){try{var t=e&&e.target&&e.target.closest?e.target.closest('[class*=card],.qv-modal,#page-product'):null,im=t&&t.querySelector('img'),c=$('#openCart');if(im&&c){var r=im.getBoundingClientRect(),k=c.getBoundingClientRect(),f=document.createElement('img');f.src=im.src;f.className='fly';f.style.left=r.left+r.width/2-35+'px';f.style.top=r.top+r.height/2-35+'px';document.body.appendChild(f);f.animate([{transform:'scale(1)',opacity:1},{transform:'translate('+(k.left-r.left-r.width/2+20)+'px,'+(k.top-r.top-r.height/2+20)+'px) scale(.15) rotate(300deg)',opacity:.4}],{duration:750,easing:'cubic-bezier(.5,-0.3,.7,.5)'}).onfinish=function(){f.remove();c.animate([{transform:'scale(1)'},{transform:'scale(1.35)'},{transform:'scale(1)'}],300)}}}catch(x){}return _a.apply(this,arguments)}
})();


// Script block 13
(function(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;var $=function(s){return document.querySelector(s)},hv=matchMedia('(hover:hover)').matches;
/* 1. Hiện dần theo cuộn, so le (stagger) */
var SEL='.product-card,.cc,.tcard,.perk,.mk-c,.c2,.sec-h,.h2,.tb,.stats>div,.blogp>*,.flash-row>*,.rec-row>*,.live,.sty,.ref,.news';
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target;el.style.transitionDelay=(el._d||0)+'ms';el.classList.remove('fx-h');io.unobserve(el);setTimeout(function(){el.classList.remove('fx');el.style.transitionDelay=''},1000+(el._d||0))})},{threshold:.06,rootMargin:'0px 0px -30px 0px'});
function scan(){document.querySelectorAll(SEL).forEach(function(el){if(el._fx)return;el._fx=1;var r=el.getBoundingClientRect();if(r.top<innerHeight||r.bottom<0)return;el._d=(el.parentNode?Array.prototype.indexOf.call(el.parentNode.children,el)%6:0)*80;el.classList.add('fx','fx-h');io.observe(el)})}
var pend=0,mo=new MutationObserver(function(){if(pend)return;pend=1;requestAnimationFrame(function(){pend=0;scan()})});var mn=$('#main');mo.observe(mn||document.body,{childList:true,subtree:true});setTimeout(scan,500);
/* 2. Header thu gọn + nền aurora parallax */
var hd=$('.main-header'),au=$('#aur'),tk=0;addEventListener('scroll',function(){if(tk)return;tk=1;requestAnimationFrame(function(){tk=0;hd&&hd.classList.toggle('sm',scrollY>90);au&&(au.style.transform='translateY('+(-scrollY*.07)+'px)')})},{passive:true});
/* 3. Ripple + nam châm cho nút */
document.addEventListener('click',function(e){var b=e.target.closest('.hero-btn,.add-cart,.place-order-btn,.filter-btn,.lv-b,.search-bar button');if(b){b.classList.add('rp');var r=b.getBoundingClientRect(),s=Math.max(r.width,r.height)*2,p=document.createElement('span');p.className='rip';p.style.cssText='width:'+s+'px;height:'+s+'px;left:'+(e.clientX-r.left-s/2)+'px;top:'+(e.clientY-r.top-s/2)+'px';b.appendChild(p);setTimeout(function(){p.remove()},700)}
});
if(hv){var mg=null;document.addEventListener('pointermove',function(e){var t=e.target.closest&&e.target.closest('.hero-btn,.place-order-btn,.add-cart');if(mg&&mg!==t)mg.style.translate='0 0';mg=t;if(t){var r=t.getBoundingClientRect();t.style.translate=(e.clientX-r.left-r.width/2)*.18+'px '+(e.clientY-r.top-r.height/2)*.3+'px'}},{passive:true});
}
/* 5. Huy hiệu giỏ/yêu thích nảy lên */
['cartCount','wishCount'].forEach(function(id){var e=document.getElementById(id);e&&new MutationObserver(function(){e.animate([{transform:'scale(1)'},{transform:'scale(1.7) rotate(-12deg)'},{transform:'scale(1)'}],{duration:450,easing:'cubic-bezier(.3,1.6,.5,1)'})}).observe(e,{childList:true,characterData:true,subtree:true})});
})();


// Script block 14
(function(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;var $=function(s){return document.querySelector(s)},R=Math.random,b=$('#bgx'),h='';
for(var i=0;i<16;i++){var s=14+R()*46;h+='<span class="bb" style="width:'+s+'px;height:'+s+'px;left:'+R()*100+'%;animation-duration:'+(16+R()*22)+'s;animation-delay:-'+R()*30+'s"></span>'}
for(i=0;i<46;i++)h+='<span class="sr" style="left:'+R()*100+'%;top:'+R()*100+'%;animation-delay:-'+R()*3+'s;animation-duration:'+(2+R()*3)+'s"></span>';b.innerHTML=h;
var hm=$('.hero-main');if(hm){var d=document.createElement('div');d.className='hbeam';d.innerHTML='<i></i><i></i>';hm.prepend(d)}
var ft=$('.ft');if(ft){var P='<path d="M0 60q180-60 360 0t360 0t360 0t360 0t360 0t360 0t360 0t360 0V130H0Z"/>',w=document.createElement('div');w.className='ftfx';w.innerHTML='<svg viewBox="0 0 2880 130" preserveAspectRatio="none">'+P+'</svg><svg viewBox="0 0 2880 130" preserveAspectRatio="none" style="bottom:8px">'+P+'</svg>';ft.prepend(w);
for(i=0;i<26;i++){var t=document.createElement('i');t.className='fst';t.style.cssText='left:'+R()*100+'%;top:'+R()*70+'%;animation-delay:-'+R()*3+'s;animation-duration:'+(2+R()*3)+'s';ft.appendChild(t)}}
})();


// Script block 15
(function(){var $=function(s){return document.querySelector(s)},rm=matchMedia('(prefers-reduced-motion:reduce)').matches,hv=matchMedia('(hover:hover)').matches;
/* 1. Dải chữ động kiểu Awwwards, nghiêng theo tốc độ cuộn */
var at=$('.trio')||$('section.flash'),kn=null;
if(at){kn=document.createElement('div');kn.className='kin';var T=['⚡ FLASH SALE','CHÍNH HÃNG 100%','TRẢ GÓP 0%','GIAO NHANH 2H','ĐỔI TRẢ 30 NGÀY','BẢO HÀNH 24 THÁNG'],r=function(a){return a.concat(a).map(function(t){return'<span>'+t+'</span>'}).join('')};kn.innerHTML='<div>'+r(T)+'</div><div>'+r(T.slice().reverse())+'</div>';at.before(kn)}
/* 2. Hàng ngang: kéo chuột, mờ rìa (kiểu Netflix / Shopee) */
function mask(e){var l=e.scrollLeft>8,r=e.scrollLeft<e.scrollWidth-e.clientWidth-8,m='linear-gradient(90deg,'+(l?'transparent,#000 40px':'#000,#000 0')+','+(r?'#000 calc(100% - 50px),transparent':'#000,#000')+')';e.style.webkitMaskImage=e.style.maskImage=e.scrollWidth>e.clientWidth+8?m:'none'}
function row(e){if(e._dg)return;e._dg=1;var x0,s0,mv,dn;mask(e);e.addEventListener('scroll',function(){mask(e)},{passive:true});
e.addEventListener('pointerdown',function(k){if(k.pointerType!='mouse'||e.scrollWidth<=e.clientWidth)return;dn=1;mv=0;x0=k.clientX;s0=e.scrollLeft});
addEventListener('pointermove',function(k){if(!dn)return;var d=k.clientX-x0;if(Math.abs(d)>5){mv=1;e.classList.add('dg')}if(mv)e.scrollLeft=s0-d});
addEventListener('pointerup',function(){dn=0;e.classList.remove('dg')});e.addEventListener('click',function(k){if(mv){k.stopPropagation();k.preventDefault();mv=0}},true)}
function rows(){document.querySelectorAll('.flash-row,.rec-row,.rank-row').forEach(row)}rows();setTimeout(rows,900);new MutationObserver(function(){rows()}).observe($('#main')||document.body,{childList:true,subtree:true});
/* 3. Chấm điều hướng mục bên phải (kiểu Apple / Stripe) */
var S=[['🆕 Hàng mới về','section.newr'],['🛍️ Sản phẩm','.all-products-header'],['💬 Đánh giá','section.testiS'],['📰 Blog','section.blogS']].filter(function(x){return $(x[1])}),nv=document.createElement('div');nv.id='dnav';
nv.innerHTML=S.map(function(x,i){return'<button data-i="'+i+'" aria-label="'+x[0]+'"><span>'+x[0]+'</span></button>'}).join('');document.body.appendChild(nv);
nv.onclick=function(e){var b=e.target.closest('button');b&&$(S[b.dataset.i][1]).scrollIntoView({behavior:'smooth',block:'start'})};
var hp=$('#page-home');function nvu(){var on=hp&&hp.classList.contains('active');nv.classList.toggle('on',on);if(!on)return;var a=0;S.forEach(function(x,i){if($(x[1]).getBoundingClientRect().top<innerHeight*.45)a=i});nv.querySelectorAll('button').forEach(function(b,i){b.classList.toggle('on',i==a)})}
/* 4. Cuộn: cập nhật điều hướng và nghiêng dải chữ theo vận tốc */
var py=scrollY,sk=0,tk=0;addEventListener('scroll',function(){if(!tk){tk=1;requestAnimationFrame(function(){tk=0;nvu()})}},{passive:true});nvu();
if(kn&&!rm)(function L(){var v=scrollY-py;py=scrollY;sk+=(Math.max(-7,Math.min(7,v*.25))-sk)*.12;kn.style.setProperty('--sk',sk.toFixed(2)+'deg');requestAnimationFrame(L)})();
/* 5. Nghiêng 3D cho banner & danh mục */
if(hv&&!rm){addEventListener('pointermove',function(e){var t=e.target.closest&&e.target.closest('.tb,.cc');if(!t)return;var r=t.getBoundingClientRect();t.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*12+'deg');t.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*10+'deg')},{passive:true});
document.addEventListener('mouseout',function(e){var t=e.target.closest&&e.target.closest('.tb,.cc');if(t&&!t.contains(e.relatedTarget)){t.style.setProperty('--rx','0deg');t.style.setProperty('--ry','0deg')}})}
/* 6. Chuyển trang mượt bằng View Transitions */
var _n=window.navigate;if(_n&&document.startViewTransition&&!rm)window.navigate=function(){var a=arguments,t=this;try{document.startViewTransition(function(){_n.apply(t,a)})}catch(e){_n.apply(t,a)}}
})();


// Script block 16
(function(){var $=function(s){return document.querySelector(s)},rm=matchMedia('(prefers-reduced-motion:reduce)').matches,R=Math.random;if(!(typeof products!=='undefined'?products:null))return;
var by=function(c){return products.filter(function(p){return p.cat==c}).sort(function(a,b){return(b.hot||0)-(a.hot||0)})};
/* 1. Thẻ danh mục: xem nhanh 3 sản phẩm, số lượng, đơn hôm nay */
document.querySelectorAll('#homeCats .cc').forEach(function(c,i){var k=c.dataset.route||c.getAttribute('data-route');if(!k)return;var L=by(k);if(!L.length)return;var n=120+L.length%90+i*37;
var x=document.createElement('div');x.className='ccx';x.innerHTML='<div class="ccx-th">'+L.slice(0,3).map(function(p){return'<img src="'+getProductImage(p,100)+'" alt="" data-id="'+p.id+'" title="'+p.name.replace(/"/g,'')+'">'}).join('')+'</div><span class="ccx-n"><b>'+L.length+'</b> sản phẩm</span><span class="ccx-go">→</span>';
var h=document.createElement('span');h.className='ccx-hot';h.innerHTML='🔥 <b>'+n+'</b> đơn hôm nay';c.append(x,h);
x.onclick=function(e){var im=e.target.closest('img');if(im){e.stopPropagation();openProduct(+im.dataset.id)}};
(function t(){setTimeout(function(){n+=1+(R()*3|0);var b=h.querySelector('b');b.textContent=n;h.classList.remove('bump');void h.offsetWidth;rm||h.classList.add('bump');t()},3500+R()*5000)})()});
/* 3. Thanh "vừa chốt đơn" + chip điều hướng nhanh */
var kn=$('.kin'),N=['Minh Quân','Thu Hà','Văn Long','Ngọc Anh','Đức Huy','Mai Linh','Quốc Bảo','Thanh Tâm'],PL=['Q.7','Thủ Đức','Hà Nội','Đà Nẵng','Cần Thơ','Biên Hòa','Hải Phòng'];
if(kn){var hb=document.createElement('div');hb.className='hub';hb.innerHTML='<div class="hub-live"><i class="dt"></i><div class="hub-roll"></div></div><div class="hub-chips"><button data-go=".all-products-header">🛍️ Tất cả sản phẩm</button><button data-route="promotions">🎁 Khuyến mãi</button></div>';kn.after(hb);
var ro=hb.querySelector('.hub-roll');function show(){var p=products[R()*products.length|0];ro.innerHTML='<div><img src="'+getProductImage(p,100)+'" alt=""><span><b>'+N[R()*N.length|0]+'</b> ('+PL[R()*PL.length|0]+') vừa chốt đơn '+p.name+'</span><small>'+(1+(R()*9|0))+' phút trước</small></div>'}show();setInterval(show,3600);
hb.querySelector('.hub-chips').onclick=function(e){var b=e.target.closest('[data-go]');if(b){var t=$(b.dataset.go);t&&t.scrollIntoView({behavior:'smooth',block:'start'})}}}
})();


// Script block 17
(function(){
'use strict';
try{
var $=function(s,r){return (r||document).querySelector(s)};
var money=function(n){return n.toLocaleString('vi-VN')+'đ'};
var disc=function(p){return p.badge&&p.badge[0]==='-'?(parseInt(p.badge.slice(1))||0):0};
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};

/* Skip link */
var sk=document.createElement('a');sk.className='v24-skip';sk.href='#main';sk.textContent='Bỏ qua, đến nội dung chính';
document.body.insertBefore(sk,document.body.firstChild);

/* ---------- Trang danh mục: bộ lọc + sắp xếp ---------- */
var PR=[['Dưới 5 triệu',0,5e6],['5 – 15 triệu',5e6,15e6],['15 – 30 triệu',15e6,30e6],['Trên 30 triệu',30e6,Infinity]];
var SORTS=[['pop','Nổi bật'],['price-asc','Giá thấp đến cao'],['price-desc','Giá cao đến thấp'],['disc','Giảm giá nhiều nhất'],['rate','Đánh giá cao nhất'],['sold','Bán chạy nhất']];
var PAGE=24;

Object.keys(cats).forEach(function(k){
  var pg=document.getElementById('page-'+k); if(!pg) return;
  var grid=pg.querySelector('.product-grid'); if(!grid) return;
  var all=products.filter(function(p){return p.cat===k && !(k==='laptop' && p.brand==='iPhone')});
  if(!all.length) return;
  pg.classList.add('v24-cat');

  var bc={};all.forEach(function(p){bc[p.brand]=(bc[p.brand]||0)+1});
  var brands=Object.keys(bc).sort(function(a,b){return bc[b]-bc[a]});
  var S={brands:{},pr:-1,sale:false,sort:'pop',shown:PAGE};

  var title=pg.querySelector('.page-title');
  var name=cats[k][1];
  var bcrumb='<nav class="v24-bc" aria-label="Đường dẫn"><a data-route="home">Trang chủ</a><span aria-hidden="true">›</span><b>'+esc(name)+'</b></nav>';
  pg.insertAdjacentHTML('afterbegin',bcrumb);

  var shell=document.createElement('div');shell.className='v24-shell';
  shell.innerHTML=
   '<aside class="v24-side" aria-label="Bộ lọc">'+
     '<div class="v24-fg"><h3>Thương hiệu</h3>'+brands.map(function(b){return '<label class="v24-opt"><input type="checkbox" data-b="'+esc(b)+'"><img class="v24-brand-logo" src="'+esc(brandLogo(b))+'" alt="" loading="lazy" decoding="async"><span class="v24-brand-name">'+esc(b)+'</span><em>'+bc[b]+'</em></label>'}).join('')+'</div>'+
     '<div class="v24-fg"><h3>Mức giá</h3>'+PR.map(function(r,i){return '<label class="v24-opt"><input type="radio" name="pr-'+k+'" data-p="'+i+'">'+r[0]+'</label>'}).join('')+'</div>'+
     '<div class="v24-fg"><h3>Ưu đãi</h3><label class="v24-opt"><input type="checkbox" data-sale>Đang giảm giá</label></div>'+
     '<button type="button" class="v24-clear">Xóa tất cả bộ lọc</button>'+
   '</aside>'+
   '<section class="v24-res">'+
     '<div class="v24-tb"><button type="button" class="v24-ftog" aria-expanded="false">Bộ lọc</button><div class="v24-cnt" aria-live="polite"></div>'+
     '<label class="v24-sort">Sắp xếp<select>'+SORTS.map(function(s){return '<option value="'+s[0]+'">'+s[1]+'</option>'}).join('')+'</select></label></div>'+
     '<div class="v24-chips"></div>'+
     '<button type="button" class="v24-more"></button>'+
   '</section>';
  title.insertAdjacentElement('afterend',shell);
  var res=$('.v24-res',shell), more=$('.v24-more',shell);
  res.insertBefore(grid,more);

  var cnt=$('.v24-cnt',shell), chips=$('.v24-chips',shell);

  function filtered(){
    var l=all.filter(function(p){
      var bs=Object.keys(S.brands);
      if(bs.length&&!S.brands[p.brand]) return false;
      if(S.pr>=0&&!(p.priceVal>=PR[S.pr][1]&&p.priceVal<PR[S.pr][2])) return false;
      if(S.sale&&!disc(p)) return false;
      return true;
    });
    var s=S.sort;
    if(s==='price-asc') l.sort(function(a,b){return a.priceVal-b.priceVal});
    else if(s==='price-desc') l.sort(function(a,b){return b.priceVal-a.priceVal});
    else if(s==='disc') l.sort(function(a,b){return disc(b)-disc(a)});
    else if(s==='rate') l.sort(function(a,b){return parseFloat(pMeta(b).r)-parseFloat(pMeta(a).r)});
    else if(s==='sold') l.sort(function(a,b){return pMeta(b).v-pMeta(a).v});
    return l;
  }
  function render(){
    var l=filtered(), n=l.length;
    grid.innerHTML=n?l.slice(0,S.shown).map(card).join(''):'<div class="v24-empty"><b>Chưa có sản phẩm phù hợp</b>Thử bỏ bớt bộ lọc để xem thêm kết quả.</div>';
    cnt.innerHTML='Hiển thị <b>'+Math.min(S.shown,n)+'</b> / '+n+' sản phẩm';
    more.style.display=n>S.shown?'':'none';
    more.textContent='Xem thêm '+Math.min(PAGE,n-S.shown)+' sản phẩm';
    var c=[];
    Object.keys(S.brands).forEach(function(b){c.push('<span class="v24-chip">'+esc(b)+'<button type="button" data-rb="'+esc(b)+'" aria-label="Bỏ lọc '+esc(b)+'">✕</button></span>')});
    if(S.pr>=0) c.push('<span class="v24-chip">'+PR[S.pr][0]+'<button type="button" data-rp aria-label="Bỏ lọc giá">✕</button></span>');
    if(S.sale) c.push('<span class="v24-chip">Đang giảm giá<button type="button" data-rs aria-label="Bỏ lọc giảm giá">✕</button></span>');
    chips.innerHTML=c.join('');
  }
  function reset(){S.shown=PAGE;render()}
  function syncInputs(){
    shell.querySelectorAll('[data-b]').forEach(function(i){i.checked=!!S.brands[i.dataset.b]});
    shell.querySelectorAll('[data-p]').forEach(function(i){i.checked=(+i.dataset.p===S.pr)});
    var sl=$('[data-sale]',shell);sl.checked=S.sale;
  }

  shell.addEventListener('change',function(e){
    var t=e.target;
    if(t.dataset.b!==undefined){ if(t.checked) S.brands[t.dataset.b]=1; else delete S.brands[t.dataset.b]; }
    else if(t.dataset.p!==undefined){ S.pr=+t.dataset.p; }
    else if(t.hasAttribute('data-sale')){ S.sale=t.checked; }
    else if(t.tagName==='SELECT'){ S.sort=t.value; }
    reset();
  });
  shell.addEventListener('click',function(e){
    var b=e.target.closest('button'); if(!b) return;
    if(b.classList.contains('v24-more')){S.shown+=PAGE;render();return}
    if(b.classList.contains('v24-clear')){S.brands={};S.pr=-1;S.sale=false;syncInputs();reset();return}
    if(b.classList.contains('v24-ftog')){var o=shell.classList.toggle('open');b.setAttribute('aria-expanded',o);return}
    if(b.dataset.rb!==undefined){delete S.brands[b.dataset.rb]}
    else if(b.hasAttribute('data-rp')){S.pr=-1}
    else if(b.hasAttribute('data-rs')){S.sale=false}
    else return;
    syncInputs();reset();
  });
  render();
});

/* ---------- Trang chi tiết: breadcrumb + thanh mua hàng dính ---------- */
var pp=document.getElementById('page-product');
if(pp){
  var bar=document.createElement('div');bar.id='v24Buy';bar.setAttribute('role','region');bar.setAttribute('aria-label','Mua nhanh');
  bar.innerHTML='<img alt=""><div class="v24-bn"><b></b><span></span></div><button type="button" class="v24-add">🛒 Thêm vào giỏ</button><button type="button" class="v24-now">Mua ngay</button>';
  document.body.appendChild(bar);
  var io=null, lastId=null;

  bar.querySelector('.v24-add').onclick=function(e){ if(curP) addToCart(curP.id,e,+document.getElementById('qty').textContent||1) };
  bar.querySelector('.v24-now').onclick=function(){ if(curP) startCheckout(curP.id) };

  function sync(){
    var active=pp.classList.contains('active');
    if(!active||!curP){bar.classList.remove('show');return}
    if(!pp.querySelector(':scope > .v24-bc')){
      var cn=cats[curP.cat]?cats[curP.cat][1]:'';
      pp.insertAdjacentHTML('afterbegin','<nav class="v24-bc" aria-label="Đường dẫn"><a data-route="home">Trang chủ</a><span aria-hidden="true">›</span><a data-route="'+esc(curP.cat)+'">'+esc(cn)+'</a><span aria-hidden="true">›</span><a data-brand-link="'+esc(curP.brand)+'">'+esc(curP.brand)+'</a><span aria-hidden="true">›</span><b>'+esc(curP.name)+'</b></nav>');
    }
    if(lastId!==curP.id||!io){
      lastId=curP.id;
      bar.querySelector('img').src=getProductImage(curP,120);
      bar.querySelector('b').textContent=curP.name;
      bar.querySelector('.v24-bn span').textContent=curP.price;
    }
    var cta=pp.querySelector('.btn.s');
    if(io) io.disconnect();
    if(cta){
      io=new IntersectionObserver(function(en){
        var e=en[0];
        bar.classList.toggle('show',pp.classList.contains('active')&&!e.isIntersecting&&e.boundingClientRect.top<0);
      },{threshold:0});
      io.observe(cta);
    }
  }
  var t=null;
  new MutationObserver(function(){clearTimeout(t);t=setTimeout(sync,60)}).observe(pp,{childList:true,attributes:true,attributeFilter:['class']});
}
}catch(err){console.error('[v24]',err)}
})();


// Script block 18
(function(){'use strict';try{
/* 1. Ảnh: lazy + decode async, lỗi -> thay bằng khung icon */
function fixImg(i){if(i.tagName!=='IMG'||i.dataset.v25)return;i.dataset.v25='1';
 if(!i.hasAttribute('alt'))i.alt='';
 if(!i.loading&&!i.closest('.hero-grid'))i.loading='lazy';i.decoding='async';
 i.addEventListener('error',function(){if(i.dataset.failed)return;i.dataset.failed='1';
  var d=document.createElement('div');d.className='img-fallback';d.setAttribute('role','img');d.setAttribute('aria-label',i.alt||'Ảnh không tải được');d.textContent='📦';
  i.insertAdjacentElement('afterend',d)},{once:true})}
function scan(r){(r.querySelectorAll?r.querySelectorAll('img'):[]).forEach(fixImg)}
scan(document);
new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1){n.tagName==='IMG'?fixImg(n):scan(n)}})})}).observe(document.body,{childList:true,subtree:true});

/* 2. Nhãn truy cập cho nút chỉ có icon (kể cả nút render động) */
var L={'✕':'Đóng','↑':'Lên đầu trang','♡':'Yêu thích','♥':'Bỏ yêu thích','➤':'Gửi','‹':'Trước','›':'Sau','🌙':'Chuyển giao diện sáng/tối','☀️':'Chuyển giao diện sáng/tối','🛒':'Giỏ hàng','🎁':'Vòng quay may mắn'};
function label(r){(r.querySelectorAll?r.querySelectorAll('button:not([aria-label])'):[]).forEach(function(b){
 var k=(b.firstChild&&b.firstChild.nodeType===3?b.firstChild.nodeValue:b.textContent).trim().slice(0,2).trim();
 if(L[k]&&!b.title)b.setAttribute('aria-label',L[k]);else if(L[k]&&b.title)b.setAttribute('aria-label',b.title);
 if(!b.hasAttribute('type')&&!b.closest('form'))b.type='button'})}
label(document);
new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1)label(n)})})}).observe(document.body,{childList:true,subtree:true});

/* 3. Nút / liên kết dùng data-route cũng thao tác được bằng bàn phím */
document.addEventListener('keydown',function(e){
 if(e.key!=='Enter'&&e.key!==' ')return;var el=e.target.closest&&e.target.closest('[data-route]');
 if(el&&!/^(BUTTON|INPUT|TEXTAREA|SELECT)$/.test(el.tagName)){e.preventDefault();el.click()}});
document.querySelectorAll('[data-route]:not(button):not(input)').forEach(function(el){
 if(!el.hasAttribute('tabindex'))el.tabIndex=0;if(!el.getAttribute('role'))el.setAttribute('role','link')});

/* 4. Trạng thái mạng */
var ob=document.createElement('div');ob.id='offlineBar';ob.setAttribute('role','status');ob.textContent='📡 Mất kết nối mạng – một số tính năng có thể không hoạt động';document.body.appendChild(ob);
function net(){ob.classList.toggle('show',!navigator.onLine);if(navigator.onLine&&window.toast&&net.was===false)toast('✅ Đã kết nối lại');net.was=navigator.onLine}
addEventListener('online',net);addEventListener('offline',net);net();

/* 5. Esc đóng hộp thoại đang mở (modal, giỏ hàng, chatbot) */
document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;
 var o=document.querySelector('.overlay.active');if(o){var c=o.querySelector('.close-modal');if(c){c.click();return}}
 var ai=document.getElementById('aiChatBox');if(ai&&ai.classList.contains('active')){var x=document.getElementById('closeAi');x&&x.click()}});

/* 6. Tiêu đề tab theo trang đang xem */
var base=document.title;new MutationObserver(function(){var v=document.querySelector('.page-view.active .page-title');
 document.title=v&&v.textContent.trim()?v.textContent.trim().replace(/^[^\p{L}\p{N}]+/u,'')+' | TechMart':base}).observe(document.getElementById('main'),{attributes:true,subtree:true,attributeFilter:['class']});
}catch(err){console.warn('v25-polish',err)}})();

// ===== NEON ARENA: tilt 3D + reveal on scroll + nối nút spotlight =====
(function () {
  try {
    if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
      let cur = null;
      document.addEventListener('mousemove', function (e) {
        var el = e.target.closest ? e.target.closest('.tilt3d') : null;
        if (cur && cur !== el) { cur.classList.remove('on'); cur.style.transform = ''; cur = null; }
        if (!el) return;
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
        el.classList.add('on'); cur = el;
        el.style.transform = 'perspective(700px) rotateY(' + (px * 16).toFixed(2) + 'deg) rotateX(' + (-py * 14).toFixed(2) + 'deg) translateZ(8px)';
      }, { passive: true });
    }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { threshold: .15 });
    document.querySelectorAll('.reveal').forEach(function (el, i) { el.style.setProperty('--i', i % 6); io.observe(el); });
    var np = products.find(function (p) { return p.name === 'ASUS TUF Gaming F15 FX507'; });
    if (np) {
      var nb = document.getElementById('neoBuy'), na = document.getElementById('neoAdd');
      if (nb) nb.onclick = function (e) { openProduct(np.id, e); };
      if (na) na.onclick = function (e) { addToCart(np.id, e); };
    }
  } catch (err) { console.warn('NEON:', err); }
})();
