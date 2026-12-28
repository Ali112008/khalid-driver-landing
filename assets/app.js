/* Khalid Driver — interactions: language + theme toggles, placeholders.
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

var EN = {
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
  "footerLinks.3": "Careers"
};
var META = {
  "ar": {
    "title": "خالد درايفر | توصيل في الكويت",
    "desc": "خالد درايفر: توصيل الأشخاص، وتوصيل الطلبات والأغراض، وونش وسحب المركبات، ومساعدة على الطريق في الكويت. حمّل تطبيق خالد درايفر أو كابتن خالد، أو اطلب عبر واتساب.",
    "og": "ar_KW"
  },
  "en": {
    "title": "Khaled Driver | Delivery in Kuwait",
    "desc": "Khaled Driver: rides for people, orders and parcels, vehicle towing, and help on the road in Kuwait. Download the Khaled Driver app or Khaled Captain, or order on WhatsApp.",
    "og": "en_KW"
  }
};

var AR = {};
document.querySelectorAll('[data-i18n]').forEach(function(el){ AR[el.dataset.i18n]=el.textContent; });

var langSwitchTimer = null;
var themeSwitchTimer = null;
var uiInitialized = false;

function applyLang(lang){
  var wasLang = document.documentElement.lang;
  var dict = lang==='en' ? EN : AR;
  document.querySelectorAll('[data-i18n]').forEach(function(el){
    var k = el.dataset.i18n;
    var v = dict[k] !== undefined ? dict[k] : AR[k];
    if(v !== undefined) el.textContent = v;
  });
  document.documentElement.lang = lang;
  document.documentElement.dir = lang==='en' ? 'ltr' : 'rtl';
  document.title = META[lang].title;
  var d = document.querySelector('meta[name="description"]');
  if(d) d.setAttribute('content', META[lang].desc);
  var og = document.querySelector('meta[property="og:locale"]');
  if(og) og.setAttribute('content', META[lang].og);
  var lb = document.getElementById('langBtn');
  if(lb){ lb.textContent = lang==='en' ? 'ع' : 'EN'; lb.setAttribute('aria-label', lang==='en' ? 'العربية' : 'English'); }
  if(uiInitialized && wasLang !== lang && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    var root = document.documentElement;
    window.clearTimeout(langSwitchTimer);
    root.classList.remove('language-switching');
    void root.offsetWidth;
    root.classList.add('language-switching');
    langSwitchTimer = window.setTimeout(function(){ root.classList.remove('language-switching'); }, 190);
  }
  try{ localStorage.setItem('kd-lang', lang); }catch(e){}
}

function applyTheme(theme){
  document.documentElement.setAttribute('data-theme', theme);
  var mark = document.getElementById('brandMark');
  if(mark) mark.src = CONFIG.logoSrc || (theme==='dark' ? 'assets/mark-cream.png' : 'assets/mark-indigo.png');
  var foot = document.getElementById('footMark');
  if(foot && CONFIG.logoSrc) foot.src = CONFIG.logoSrc;
  var mt = document.getElementById('metaTheme');
  if(mt) mt.setAttribute('content', theme==='dark' ? '#0B0D2E' : '#F6F1E7');
  var tb = document.getElementById('themeBtn');
  if(tb){
    var isEn = document.documentElement.lang === 'en';
    tb.setAttribute('aria-label', isEn ? (theme==='dark' ? 'Light mode' : 'Dark mode') : (theme==='dark' ? 'الوضع النهاري' : 'الوضع الليلي'));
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

var lang = 'ar', theme = 'light';
try{
  lang = localStorage.getItem('kd-lang') || 'ar';
  theme = localStorage.getItem('kd-theme') || 'light';
}catch(e){}

document.getElementById('langBtn').addEventListener('click', function(){ applyLang(document.documentElement.lang==='en' ? 'ar' : 'en'); });
document.getElementById('themeBtn').addEventListener('click', function(){
  var root = document.documentElement;
  root.classList.add('theme-switching');
  window.clearTimeout(themeSwitchTimer);
  applyTheme(root.getAttribute('data-theme')==='dark' ? 'light' : 'dark');
  themeSwitchTimer = window.setTimeout(function(){ root.classList.remove('theme-switching'); }, 220);
});

applyLang(lang);
applyTheme(theme);
applyPlaceholders();
uiInitialized = true;
