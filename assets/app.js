/* ===== إعدادات جاهزة للتعديل =====
   كل اللي محتاج يتضاف بعدين بيتحط هنا، من غير ما تلمس باقي الكود.
   سيب القيمة فاضية "" والزر يفضل مخفي. أول ما تحط اللينك يظهر لوحده. */
var CONFIG = {
  logoSrc: "",            // مسار الشعار، مثال: "assets/logo.png"
  playStoreClient: "",    // لينك Google Play لتطبيق العميل
  playStoreCaptain: "",   // لينك Google Play لتطبيق الكابتن
  xProfile: ""            // لينك حساب X
};

(function () {
  // الشعار: يستبدل العلامة النصية في الهيدر والفوتر
  if (CONFIG.logoSrc) {
    var slots = document.querySelectorAll("[data-logo]");
    for (var i = 0; i < slots.length; i++) {
      var img = document.createElement("img");
      img.src = CONFIG.logoSrc;
      img.alt = "خالد درايفر";
      img.className = "brand-logo";
      slots[i].replaceWith(img);
    }
  }

  // الأزرار اللي بتظهر لما اللينك يتحدد
  var optional = [
    ["play-client", CONFIG.playStoreClient],
    ["play-captain", CONFIG.playStoreCaptain],
    ["x", CONFIG.xProfile]
  ];
  optional.forEach(function (pair) {
    var url = pair[1];
    if (!url) return;
    var nodes = document.querySelectorAll('[data-store="' + pair[0] + '"]');
    for (var j = 0; j < nodes.length; j++) {
      nodes[j].setAttribute("href", url);
      nodes[j].hidden = false;
    }
  });

  // سنة الحقوق
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
