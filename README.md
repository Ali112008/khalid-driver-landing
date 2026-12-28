# خالد درايفر — Landing page

صفحة هبوط واحدة لبراند «خالد درايفر» (Khalid Driver)، عربي RTL افتراضيًا مع نسخة إنجليزية كاملة، ووضعين نهاري وليلي.

## الملفات

```
index.html            الصفحة (عربي في الماركب، والإنجليزي بيتبدّل من assets/app.js)
assets/styles.css     التنسيقات + توكنز الوضعين
assets/app.js         CONFIG + قاموس الإنجليزي + سويتش اللغة والوضع
assets/mark-*.png     علامة K (إنديجو للنهاري، كريمي لليلي)
assets/icon-*.png     أيقونات التطبيقين (من آب ستور)
assets/shot-*.png     سكرين شوتس التطبيقين (من آب ستور، متقصوصة على شاشة الموبايل)
```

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
