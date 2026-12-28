/* Khalid Driver — interactions: language + theme toggles, placeholders.
   Both languages live here as data, so the Arabic page (index.html) and the
   English page (en/index.html) render and switch exactly the same way.
   Placeholders live in CONFIG below: fill them and the page updates itself. */
'use strict';

var CONFIG = {
  // الشعار الرسمي (PNG/SVG في assets/). سيبها فاضية = علامة K الحالية من أيقونة التطبيق
  logoSrc: '',
  // لينك تطبيق أندرويد للعميل
  playStoreClient: '',
  // لينك تطبيق أندرويد للكابتن
  playStoreCaptain: '',
  // حساب X
  xProfile: ''
};

/* ---------- dictionaries ---------- */
var DICT = {
  ar: {
  "brand": "خالد درايفر",
  "nav.0": "الخدمات",
  "nav.1": "التطبيقات",
  "nav.2": "حساباتنا",
  "nav.3": "التوظيف",
  "orderNow": "اطلب الآن",
  "eyebrow": "خدمة توصيل في الكويت",
  "tagline": "مشوارك فرصة، وشراكتك نجاح.",
  "heroSub": "توصيل الأشخاص، والطلبات والأغراض، وسحب المركبات، ومساعدة على الطريق.",
  "ctaWhats": "اطلب عبر واتساب",
  "ctaApps": "تطبيقاتنا",
  "chipClient": "تطبيق العميل",
  "chipCaptain": "تطبيق الكابتن",
  "svcEyebrow": "خدماتنا",
  "svcH": "أربع خدمات تحت سقف واحد",
  "svcSub": "كل ما تحتاجه للتنقل والتوصيل في الكويت",
  "svc.0.t": "توصيل الأشخاص",
  "svc.0.dm": "مشاويرك اليومية بأمان وفي وقتها.",
  "svc.1.t": "توصيل الطلبات والأغراض",
  "svc.1.dm": "طلباتك وأغراضك توصل بأمان.",
  "svc.2.t": "ونش وسحب المركبات",
  "svc.2.dm": "سحب المركبة عند التعطل أو نقلها.",
  "svc.3.t": "مساعدة على الطريق",
  "svc.3.dm": "مساعدة على الطريق وقت الحاجة.",
  "appsEyebrow": "التطبيقات",
  "appsH": "حمّل التطبيق المناسب لك",
  "apps.0.t": "خالد درايفر",
  "apps.0.dm": "اطلب مشوارك أو أرسل غرضك من التطبيق.",
  "storeLabel": "App Store",
  "playSoon": "Google Play — قريبًا",
  "apps.1.t": "كابتن خالد",
  "apps.1.dm": "استقبل الطلبات واعمل في وقتك.",
  "socEyebrow": "حساباتنا",
  "socH": "تابعنا على منصات التواصل",
  "soc.0.name": "تيك توك",
  "soc.1.name": "سناب شات",
  "soc.2.name": "انستقرام",
  "soc.3.name": "تلجرام العميل",
  "soc.4.name": "تلجرام الكابتن",
  "hireEyebrow": "انضم للفريق",
  "hireTitle": "نفتح لك باب رزق وفرصة عمل",
  "hireDesc": "ندعو الشباب والبنات للانضمام إلى فريق خالد والعمل معنا بكل سهولة.",
  "hireChips.0": "رخصة قيادة سارية (ليسن)",
  "hireChips.1": "سيارة",
  "hireChips.2": "وقت عمل يناسبك",
  "hireDesc2": "اعمل في وقتك، وزِد دخلك، وكن شريك النجاح معنا.",
  "hireCta": "سجّل معنا",
  "contactLabel": "للتسجيل والاستفسار",
  "footerLinks.0": "الخدمات",
  "footerLinks.1": "التطبيقات",
  "footerLinks.2": "حساباتنا",
  "footerLinks.3": "التوظيف",
  "follow": "تابعنا",
  "copyright": "© 2026 خالد درايفر. جميع الحقوق محفوظة.",
  "navLabel": "أقسام الصفحة",
  "logoAlt": "شعار خالد درايفر",
  "shotClientAlt": "لقطة من تطبيق خالد درايفر للعملاء",
  "shotCaptainAlt": "لقطة من تطبيق كابتن خالد"
},
  en: {
  "brand": "Khaled Driver",
  "orderNow": "Order now",
  "nav.0": "Services",
  "nav.1": "Apps",
  "nav.2": "Social",
  "nav.3": "Careers",
  "eyebrow": "Delivery service in Kuwait",
  "tagline": "Every ride is an opportunity. Every partnership is a success.",
  "heroSub": "Rides for people, orders and parcels, vehicle towing, and help on the road.",
  "ctaWhats": "Order on WhatsApp",
  "ctaApps": "Our apps",
  "chipClient": "Customer app",
  "chipCaptain": "Captain app",
  "svcEyebrow": "Our services",
  "svcH": "Four services, one roof",
  "svcSub": "Everything you need to move around and get things delivered in Kuwait",
  "appsEyebrow": "The apps",
  "appsH": "Download the app that fits you",
  "storeLabel": "App Store",
  "playSoon": "Google Play — coming soon",
  "socEyebrow": "Find us",
  "socH": "Follow us on social",
  "hireEyebrow": "Join the team",
  "hireTitle": "A door to income and work",
  "hireDesc": "We invite young men and women to join Khaled’s team and start working with us, easily.",
  "hireDesc2": "Work when you want, earn more, and be part of the success.",
  "hireCta": "Sign up",
  "contactLabel": "To apply or ask",
  "follow": "Follow us",
  "copyright": "© 2026 Khaled Driver. All rights reserved.",
  "svc.0.t": "Rides for people",
  "svc.0.dm": "Safe, on-time rides every day.",
  "svc.1.t": "Orders and parcels",
  "svc.1.dm": "Your orders and parcels, delivered safely.",
  "svc.2.t": "Vehicle towing",
  "svc.2.dm": "Towing when your car breaks down.",
  "svc.3.t": "Roadside help",
  "svc.3.dm": "Help on the road when you need it.",
  "apps.0.t": "Khaled Driver",
  "apps.0.dm": "Book a ride or send a parcel in a few taps.",
  "apps.1.t": "Khaled Captain",
  "apps.1.dm": "Take orders and work the hours you choose.",
  "soc.0.name": "TikTok",
  "soc.1.name": "Snapchat",
  "soc.2.name": "Instagram",
  "soc.3.name": "Telegram client",
  "soc.4.name": "Telegram captain",
  "hireChips.0": "Valid driving license",
  "hireChips.1": "A car",
  "hireChips.2": "Hours that suit you",
  "footerLinks.0": "Services",
  "footerLinks.1": "Apps",
  "footerLinks.2": "Social",
  "footerLinks.3": "Careers",
  "navLabel": "Page sections",
  "logoAlt": "Khaled Driver logo",
  "shotClientAlt": "Screenshot of the Khaled Driver app for customers",
  "shotCaptainAlt": "Screenshot of the Khaled Captain app"
}
};

var META = {
  "ar": {
    "title": "خالد درايفر | توصيل مشاوير وطلبات وونش في الكويت",
    "desc": "خالد درايفر: توصيل الأشخاص، وتوصيل الطلبات والأغراض، وونش وسحب المركبات، ومساعدة على الطريق في الكويت. حمّل تطبيق خالد درايفر أو كابتن خالد، أو اطلب عبر واتساب.",
    "ogLocale": "ar_KW",
    "imgAlt": "خالد درايفر — توصيل في الكويت"
  },
  "en": {
    "title": "Khaled Driver | Rides, Delivery & Towing in Kuwait",
    "desc": "Khaled Driver: rides for people, orders and parcels, vehicle towing, and help on the road in Kuwait. Download the Khaled Driver app or Khaled Captain, or order on WhatsApp.",
    "ogLocale": "en_KW",
    "imgAlt": "Khaled Driver — delivery in Kuwait"
  }
};

/* ---------- page context ---------- */
var ROOT = document.documentElement;
var PAGE_LANG = ROOT.getAttribute('data-lang') === 'en' ? 'en' : 'ar';
var BASE = ROOT.getAttribute('data-base') || '';

function setMeta(sel, value){
  var el = document.querySelector(sel);
  if(el) el.setAttribute('content', value);
}

function updateUrl(lang){
  if(location.protocol !== 'http:' && location.protocol !== 'https:') return;
  try{
    var path = location.pathname;
    var onEn = /\/en(\/|$)/.test(path);
    var next;
    if(lang === 'en'){
      if(onEn) return;
      next = path.replace(/index\.html$/, '');
      if(next.slice(-1) !== '/') next += '/';
      next += 'en/';
    }else{
      if(!onEn) return;
      next = path.replace(/en\/?$/, '');
      if(next.slice(-1) !== '/') next += '/';
    }
    if(next !== path) history.replaceState(null, '', next + location.hash);
  }catch(e){}
}

function applyLang(lang){
  var dict = DICT[lang] || DICT.ar;
  var wasLang = ROOT.getAttribute('data-lang');
  document.querySelectorAll('[data-i18n]').forEach(function(el){
    var v = dict[el.getAttribute('data-i18n')];
    if(v !== undefined) el.textContent = v;
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(function(el){
    var v = dict[el.getAttribute('data-i18n-alt')];
    if(v !== undefined) el.setAttribute('alt', v);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(function(el){
    var v = dict[el.getAttribute('data-i18n-aria')];
    if(v !== undefined) el.setAttribute('aria-label', v);
  });
  ROOT.lang = lang;
  ROOT.dir = lang === 'en' ? 'ltr' : 'rtl';
  document.title = META[lang].title;
  setMeta('meta[name="description"]', META[lang].desc);
  setMeta('meta[property="og:title"]', META[lang].title);
  setMeta('meta[property="og:description"]', META[lang].desc);
  setMeta('meta[property="og:locale"]', META[lang].ogLocale);
  setMeta('meta[property="og:image:alt"]', META[lang].imgAlt);
  setMeta('meta[name="twitter:title"]', META[lang].title);
  setMeta('meta[name="twitter:description"]', META[lang].desc);
  setMeta('meta[name="twitter:image:alt"]', META[lang].imgAlt);
  var lb = document.getElementById('langBtn');
  if(lb){
    lb.textContent = lang === 'en' ? 'ع' : 'EN';
    lb.setAttribute('aria-label', lang === 'en' ? 'ع, التبديل للعربية' : 'EN, switch to English');
  }
  updateUrl(lang);
  if(uiInitialized && wasLang !== lang && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    window.clearTimeout(langSwitchTimer);
    ROOT.classList.remove('language-switching');
    void ROOT.offsetWidth;
    ROOT.classList.add('language-switching');
    langSwitchTimer = window.setTimeout(function(){ ROOT.classList.remove('language-switching'); }, 190);
  }
  try{ localStorage.setItem('kd-lang', lang); }catch(e){}
}

function applyTheme(theme){
  ROOT.setAttribute('data-theme', theme);
  var mark = document.getElementById('brandMark');
  if(mark) mark.src = CONFIG.logoSrc || BASE + (theme === 'dark' ? 'assets/mark-cream-96.webp' : 'assets/mark-indigo-96.webp');
  var foot = document.getElementById('footMark');
  if(foot && CONFIG.logoSrc) foot.src = CONFIG.logoSrc;
  var mt = document.getElementById('metaTheme');
  if(mt) mt.setAttribute('content', theme === 'dark' ? '#0B0D2E' : '#F6F1E7');
  var tb = document.getElementById('themeBtn');
  if(tb){
    var isEn = ROOT.lang === 'en';
    tb.setAttribute('aria-label', isEn ? (theme === 'dark' ? 'Light mode' : 'Dark mode') : (theme === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي'));
  }
  try{ localStorage.setItem('kd-theme', theme); }catch(e){}
}

function applyPlaceholders(){
  [['playClient', CONFIG.playStoreClient], ['playCaptain', CONFIG.playStoreCaptain]].forEach(function(pair){
    var el = document.getElementById(pair[0]);
    if(!el || !pair[1]) return;
    el.href = pair[1];
    el.classList.remove('is-soon');
    el.removeAttribute('aria-disabled');
    el.setAttribute('target','_blank');
    el.setAttribute('rel','noopener');
    var span = el.querySelector('span');
    if(span) span.removeAttribute('data-i18n');
    if(span) span.textContent = 'Google Play';
  });
  var x = document.getElementById('xLink');
  if(x && CONFIG.xProfile){ x.href = CONFIG.xProfile; x.hidden = false; }
}

var langSwitchTimer = null;
var themeSwitchTimer = null;
var uiInitialized = false;

var lang = PAGE_LANG, theme = 'light';
try{
  lang = localStorage.getItem('kd-lang') || PAGE_LANG;
  theme = localStorage.getItem('kd-theme') || 'light';
}catch(e){}

document.getElementById('langBtn').addEventListener('click', function(){ applyLang(ROOT.lang === 'en' ? 'ar' : 'en'); });
document.getElementById('themeBtn').addEventListener('click', function(){
  ROOT.classList.add('theme-switching');
  window.clearTimeout(themeSwitchTimer);
  applyTheme(ROOT.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  themeSwitchTimer = window.setTimeout(function(){ ROOT.classList.remove('theme-switching'); }, 220);
});

applyLang(lang);
applyTheme(theme);
applyPlaceholders();
uiInitialized = true;
