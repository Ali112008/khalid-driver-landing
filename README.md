# خالد درايفر — Landing page

صفحة هبوط لبراند «خالد درايفر» (Khalid Driver)، عربي RTL افتراضيًا مع نسخة إنجليزية كاملة، ووضعين نهاري وليلي.

## الملفات

```
index.html              الصفحة العربية (RTL) — النسخة اللي بتتفهرس عربي
en/index.html           النسخة الإنجليزية (LTR) — نفس التصميم بنصوص إنجليزية في الماركب
assets/styles.css       التنسيقات + توكنز الوضعين + @font-face للخطوط
assets/app.js           CONFIG + قاموس اللغتين كامل + سويتش اللغة والوضع
assets/fonts/*.woff2    Cairo + IBM Plex Sans Arabic (arabic/latin/latin-ext) — مستضافة محليًا
assets/*-96.webp        صور العرض الصغيرة (هيدر، أيقونات، فوتر)
assets/*-320.webp       علامة K بمقاس الهيرو
assets/shot-*.webp      سكرين شوتس التطبيقين
assets/og-image.png     صورة المشاركة 1200×630 (OG + تويتر)
assets/*.png            الأصول الأصلية قبل التحويل — مش مستخدمة في الصفحة، سايبينها كمصدر
robots.txt              مفتوح للفهرسة + لينك السمايبم
sitemap.xml             الصفحتين + بدائل hreflang
```

## SEO

- `canonical` لكل صفحة على نفسها، و`hreflang` للعربي والإنجليزي (`ar`, `ar-KW`, `en`, `en-KW`, `x-default`) على الصفحتين وفي السمايبم.
- Open Graph + Twitter card بصورة `assets/og-image.png` (1200×630).
- JSON-LD: `LocalBusiness` (التليفون، الكويت، الخدمات الأربعة، حسابات التواصل) + `WebSite` + تطبيقين `MobileApplication` بلينكات آب ستور.
- الإنجليزي صفحة ثابتة مش مولّدة بالجافاسكريبت، عشان محركات البحث تقراها.

## الصور

كل الصور WebP وبمقاس العرض الفعلي (ضعف المقاس لشاشات الريتينا)، `alt` بالعربي والإنجليزي بيتبدّل مع اللغة عبر `data-i18n-alt`، و`loading="lazy"` لكل اللي تحت أول شاشة. صورة الهيرو صغيرة (٤.٥ كيلو) وبتتحمّل مع أول رسم.

## تعديل النصوص

النص موجود في تلات أماكن: `index.html`، `en/index.html`، وقاموس `DICT` في `assets/app.js`. أي تعديل نصي لازم يتعمل في التلاتة، وإلا السويتش هيرجّع نص قديم.

## الأماكن الجاهزة (Placeholders)

كلها في أول `assets/app.js` داخل `CONFIG`:

| المتغيّر | إيه اللي يحصل لما يتملى |
| --- | --- |
| `logoSrc` | يستبدل علامة K في الهيدر والفوتر بالشعار الرسمي (`assets/logo.png` مثلًا) |
| `playStoreClient` | زرار Google Play لتطبيق العميل يتحول من «قريبًا» لرابط شغّال |
| `playStoreCaptain` | نفس الحاجة لتطبيق الكابتن |
| `xProfile` | يظهر لينك X في الفوتر |

مفيش داعي تلمس أي حاجة تانية — الصفحة بتقرأ القيم دي لوحدها.

## اللينكات الحالية

- آب ستور العميل: https://apps.apple.com/kw/app/id6847029915
- آب ستور الكابتن: https://apps.apple.com/kw/app/id6847055761
- تيك توك / سناب شات / انستقرام: `drivers.kds`
- تلجرام العميل: https://t.me/khaled_driver — تلجرام الكابتن: https://t.me/khaled_captain
- واتساب: https://wa.me/message/FOZZJJQ2XQPME1
- الهاتف: 66261112 (`tel:+96566261112`)

## التشغيل محليًا

```bash
python3 -m http.server 8000
# ثم افتح http://localhost:8000
```

مفيش أي باكدجات ولا خطوة بناء. الخطوط من Google Fonts (Cairo + IBM Plex Sans Arabic).
