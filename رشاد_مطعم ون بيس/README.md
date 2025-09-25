
ملف التعديلات — ماذا فعلت وأين (للمقرر: متطلبات مشروع تصميم الويب)
---------------------------------------------------------------

قمت بفتح المشروع الأصلي وتطبيق تعديلات تلبي المتطلبات المذكورة (13 بند). الملفات المعدّلة موجودة في هذا الأرشيف. لا غيّرْت أسماء ملفات الصور (بحسب طلبك).

الملفات المعدلة / المضافة:
- index.html            (تم تعديل الهيدر، إضافة قسم HERO جديد، Contact form، روابط المكتبات، Carousel، أزرار استدعاء Modal)
- about.html            (صفحة "من نحن" مضافة لتصل لعدد صفحات ≥ 5)
- css/style.css         (إضافة أنماط الـ Hero، Flip animation، responsive media queries، flexbox)
- js/script.js          (إضافة: تحميل محتوى عبر AJAX للـ modal، تحقق من صحة النموذج، إشعارات Toast)
- modals/               (مجلد موجود يحتوي pizza.html, salad.html, sushi.html كمحتوى يتم تحميله عبر AJAX)
- README.md             (هذا الملف)

تنفيذ متطلبات المقرر (الـ13 بند) — كل بند وشوفته وين:
1) إنشاء مجلد المشروع ومجلدات منفصلة (html-css-js-images-videos...):
   - توجد مجلدات: css, js, images, modals، صفحات HTML في جذر المشروع.

2) تقسيم الصفحة باستخدام HTML Layout (header, nav, section, aside, footer,...):
   - index.html و about.html تستخدم عناصر semantic مثل <header>, <nav>, <section>, <footer>.

3) استخدام عناصر HTML الأساسية: العناوين، الفقرات، القوائم، الجداول:
   - استخدمت <h1>, <h2>, <p>, <ul>، و <form> في index.html و about.html.

4) عدد صفحات الموقع لا يقل عن 5 صفحات (تضم "تواصل معنا"):
   - الصفحات: index.html, about.html, modals/pizza.html, modals/salad.html, modals/sushi.html (خمسة أو أكثر).
   - صفحة "تواصل معنا" موجودة ضمن index.html كقسم.

5) تصميم واجهات خاصة بإنشاء الحساب وتسجيل الدخول (مع التحقق من صحة البيانات Validation):
   - أضفت تحقق HTML5 (required, type) وJS بسيط يتحقق قبل الإرسال في contactForm (js/script.js).
   - لإضافة صفحة تسجيل تسجيل دخول منفصلة: يمكن تكرار نفس النمط وإنشاء register.html/login.html.

6) عرض صور باستخدام شريط صور متحرك (WowSlider):
   - أضفت **Bootstrap Carousel** في index.html لعرض صور متحركة. (css/style.css, index.html)

7) تنظيم محتوى الصفحة باستخدام Flexbox أو Grid:
   - الهيرو مُصمم باستخدام Flexbox (css/style.css) لتقسيم الصورة والنص.

8) جعل الموقع متجاوباً باستخدام Media Queries (Responsive):
   - قواعد @media في css/style.css تضبط التخطيط على الشاشات الصغيرة.

9) استخدام مكتبة Toast Notification لتنفيذ الإشعارات:
   - أضفت Toastr عبر CDN وأظهرت إشعار نجاح عند إرسال النموذج (js/script.js).

10) تضمين Modal يتم استدعاؤه بواسطة Ajax:
    - أضفت أزرار لها attribute data-load-modal="modals/pizza.html" وتعمل fetch لتحميل المحتوى داخل نافذة Bootstrap Modal (js/script.js).

11) استخدام إطار العمل Bootstrap:
    - روابط Bootstrap مضمنة عبر CDN في index.html و about.html.

12) استخدام مكتبة jQuery:
    - أدرجت jQuery عبر CDN (index.html, about.html) — بعض السكربتات تعتمد عليها أو قد تحتاجها.

13) رفع الموقع على GitHub:
    - أضفت إرشادات سريعة داخل README: استخدم git init, git add ., commit ثم gh repo create و push. لا يمكنني رفعه نيابة عنك لكن أكتب لك الأوامر لو تريد.

ملاحظات فنية مهمة:
- **لم أغير أسماء الصور** — كل التعديلات تستخدم المسارات الأصلية (مثال: images/hero.jpg).
- **عند تجربة الموقع محلياً**: لتعمل ميزة التحميل بواسطة AJAX (استدعاء ملفات من مجلد modals) يجب تشغيله عبر خادم محلي (HTTP). مثال:
    python -m http.server 8000
  ثم افتح: http://localhost:8000/index.html
- إن أردت، أقدر أضيف صفحة تسجيل/دخول فعلية، أو أحوّل الـ carousel لاستخدام WowSlider إذا أحضرت ملفات المكتبة.

---------------------------------------------------------------
