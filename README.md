# خالد درايفر — Khalid Driver

صفحة هبوط واحدة (Landing page) لبراند **خالد درايفر** — عربي RTL، موبايل أولًا، HTML/CSS/JS بسيط بدون أي باكدجات أو build step.

## الملفات

```
index.html          الصفحة كاملة
assets/styles.css   الستايل
assets/app.js       سكربت صغير + إعدادات اللينكات الناقصة
```

## التشغيل محليًا

افتح `index.html` في المتصفح مباشرة، أو:

```bash
python3 -m http.server 8080
# ثم افتح http://localhost:8080
```

## الأماكن الجاهزة للتعديل (بدون إعادة بناء)

كلها في `CONFIG` أول ملف `assets/app.js`:

| المفتاح | إيه اللي يحصل لما تحط القيمة |
| --- | --- |
| `logoSrc` | الشعار يستبدل العلامة النصية "خالد درايفر" في الهيدر والفوتر |
| `playStoreClient` | يظهر زر Google Play في كارت تطبيق العميل |
| `playStoreCaptain` | يظهر زر Google Play في كارت تطبيق الكابتن |
| `xProfile` | يظهر حساب X في قسم السوشيال |

وكمان في `index.html` فيه كومنتات `PLACEHOLDER` في نفس الأماكن، وفيه سطر favicon جاهز (معلّق) فوق.

## اللينكات

- آب ستور العميل: https://apps.apple.com/kw/app/%D8%AE%D8%A7%D9%84%D8%AF-%D8%AF%D8%B1%D8%A7%D9%8A%D9%81%D8%B1/id6847029915?l=ar
- آب ستور الكابتن: https://apps.apple.com/kw/app/%D9%83%D8%A7%D8%A8%D8%AA%D9%86-%D8%AE%D8%A7%D9%84%D8%AF/id6847055761?l=ar
- تيك توك: https://www.tiktok.com/@drivers.kds
- سناب شات: https://snapchat.com/t/1FkdpH3W
- انستقرام: https://www.instagram.com/drivers.kds
- تلجرام العميل: https://t.me/khaled_driver
- تلجرام الكابتن: https://t.me/khaled_captain
- واتساب: https://wa.me/message/FOZZJJQ2XQPME1

## ملاحظات

- الأرقام واللينكات زي ما جت من العميل، والتليفون في الفوتر والهيرو شغال كـ `tel:+96566261112`.
- مفيش لوجو لحد ما يوصل؛ العلامة النصية "خالد درايفر" هي الهوية الحالية.
