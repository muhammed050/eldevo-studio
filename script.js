/* ==========================================================================
   Muhammed Dakarli — Studio of One
   Bilingual content, navigation, form and small UI interactions
   ========================================================================== */

(() => {
  "use strict";

  const PHONE = "905374249922";
  const EMAIL = "dakarlem70@gmail.com";
  const root = document.documentElement;

  const translations = {
    "meta.title": {
      ar: "eldevo — مواقع وتطبيقات أندرويد بنطاق واضح",
      en: "eldevo — Websites & Android apps, clearly scoped"
    },
    "meta.description": {
      ar: "eldevo — استوديو محمد دكرلي، مطوّر ومصمم مستقل. مواقع سريعة، صفحات هبوط، متاجر صغيرة، وتطبيقات أندرويد عملية بنطاق واضح، تواصل مباشر، وسعر ثابت.",
      en: "eldevo — the independent studio of Muhammed Dakarli. Fast websites, landing pages, small stores, and practical Android apps with clear scope, direct communication, and fixed pricing."
    },
    "meta.ogDescription": {
      ar: "مواقع سريعة وتطبيقات أندرويد عملية — تواصل مباشر مع المطوّر، نطاق واضح، وسعر ثابت.",
      en: "Fast websites and practical Android apps — direct communication with the developer, clear scope, and fixed pricing."
    },
    "a11y.skip": { ar: "انتقل إلى المحتوى", en: "Skip to content" },
    "brand.home": {
      ar: "eldevo — الصفحة الرئيسية",
      en: "eldevo — Home"
    },
    "brand.name": { ar: "eldevo", en: "eldevo" },
    "person.name": { ar: "محمد دكرلي", en: "Muhammed Dakarli" },
    "brand.tagline": {
      ar: "استوديو تطوير مستقل",
      en: "Independent development studio"
    },
    "nav.aria": { ar: "التنقل الرئيسي", en: "Main navigation" },
    "nav.mobileAria": { ar: "قائمة الجوال", en: "Mobile navigation" },
    "nav.services": { ar: "الخدمات", en: "Services" },
    "nav.scope": { ar: "النطاق", en: "Scope" },
    "nav.work": { ar: "الأعمال", en: "Work" },
    "nav.process": { ar: "طريقة العمل", en: "Process" },
    "nav.faq": { ar: "أسئلة", en: "FAQ" },
    "nav.contact": { ar: "تواصل", en: "Contact" },
    "header.cta": { ar: "ابدأ مشروعك", en: "Start a project" },
    "menu.open": { ar: "فتح القائمة", en: "Open menu" },
    "menu.close": { ar: "إغلاق القائمة", en: "Close menu" },
    "lang.toggle": { ar: "ع / EN — التبديل إلى الإنجليزية", en: "ع / EN — Switch to Arabic" },

    "hero.availability": {
      ar: "متاح لمشروعين جديدين",
      en: "Available for 2 new projects"
    },
    "hero.studioBadge": {
      ar: "استوديو من شخص واحد",
      en: "Studio of one"
    },
    "hero.title": {
      ar: "موقع سريع أو تطبيق أندرويد عملي.",
      en: "A fast website or a practical Android app."
    },
    "hero.accent": {
      ar: "جاهز في أسابيع، لا شهور.",
      en: "Ready in weeks, not months."
    },
    "hero.lead": {
      ar: "أنا محمد دكرلي، مطوّر ومصمم مستقل. أصمم، أبرمج، وأطلق بنفسي — بتواصل مباشر معك، نطاق واضح، وسعر ثابت. لا وكالة، لا وسطاء، ولا سلسلة تسليمات تضيع الفكرة.",
      en: "I'm Muhammed Dakarli, an independent developer and designer. I design, build, and launch the work myself — with direct communication, a clear scope, and a fixed price. No agency, no middlemen, and no handoffs where the idea gets lost."
    },
    "hero.ctaPrimary": { ar: "اطلب مشروعك الآن", en: "Start your project" },
    "hero.ctaSecondary": { ar: "شاهد الأعمال", en: "View selected work" },
    "hero.trustAria": {
      ar: "مزايا العمل معي",
      en: "Benefits of working together"
    },
    "hero.trust1": {
      ar: "تواصل مباشر مع المطوّر",
      en: "Direct contact with the developer"
    },
    "hero.trust2": { ar: "نطاق وسعر ثابتان", en: "Fixed scope and price" },
    "hero.trust3": { ar: "التزام بموعد التسليم", en: "Committed delivery date" },
    "hero.reply": {
      ar: "أرد عادةً خلال 24 ساعة",
      en: "I usually reply within 24 hours"
    },
    "hero.proof1Value": { ar: "5–21 يومًا", en: "5–21 days" },
    "hero.proof1Label": {
      ar: "مدة تنفيذ نمطية",
      en: "Typical delivery window"
    },
    "hero.proof2Value": { ar: "مطوّر واحد", en: "One developer" },
    "hero.proof2Label": {
      ar: "مسؤول عن كل التفاصيل",
      en: "Accountable for every detail"
    },
    "hero.proof3Value": { ar: "24 ساعة", en: "24 hours" },
    "hero.proof3Label": {
      ar: "متوسط وقت الرد",
      en: "Average response time"
    },
    "capability.lead": { ar: "أبني", en: "I build" },
    "capability.1": { ar: "مواقع تعريفية", en: "Business websites" },
    "capability.2": { ar: "صفحات هبوط", en: "Landing pages" },
    "capability.3": { ar: "تطبيقات أندرويد", en: "Android apps" },
    "capability.4": { ar: "متاجر مصغّرة", en: "Small stores" },
    "capability.5": { ar: "لوحات إدارة", en: "Admin dashboards" },
    "capability.6": { ar: "أدلة وكتالوجات", en: "Directories & catalogs" },

    "studio.eyebrow": { ar: "لماذا مطوّر واحد؟", en: "Why one developer?" },
    "studio.titleA": { ar: "استوديو من شخص واحد.", en: "A studio of one." },
    "studio.titleB": { ar: "مسؤولية كاملة.", en: "Full accountability." },
    "studio.lead": {
      ar: "لا يوجد مندوب مبيعات يعيد صياغة فكرتك، ولا مدير حساب يبطئ القرارات. من أول رسالة إلى آخر سطر كود، أنت تتعامل مع الشخص نفسه — وهذا يعني فهمًا أعمق وتنفيذًا أسرع.",
      en: "There's no sales rep reframing your idea and no account manager slowing decisions down. From the first message to the last line of code, you work with the same person — which means deeper understanding and faster execution."
    },
    "studio.role": {
      ar: "مطوّر ومصمم مستقل",
      en: "Independent developer & designer"
    },
    "studio.available": { ar: "متاح الآن", en: "Available now" },
    "studio.quote": {
      ar: "تعامل مع من يكتب الكود فعليًا. أقل طبقات، قرارات أسرع، ونتيجة أقرب لما تخيّلته.",
      en: "Work with the person who actually writes the code. Fewer layers, faster decisions, and a result closer to what you imagined."
    },
    "studio.advantagesAria": {
      ar: "مزايا العمل المباشر",
      en: "Benefits of direct collaboration"
    },
    "adv.1.title": { ar: "تواصل مباشر", en: "Direct communication" },
    "adv.1.desc": {
      ar: "تتحدث معي أنا، لا مع وسيط. سؤال واحد تحصل على إجابة واضحة، وقرار أسرع.",
      en: "You talk to me, not an intermediary. One question gets a clear answer and a faster decision."
    },
    "adv.2.title": { ar: "تنفيذ بلا بطء", en: "Momentum, not meetings" },
    "adv.2.desc": {
      ar: "خطوات أقل بين الفكرة والكود. نطاق مركّز يعني تسليمًا أسرع دون طبقات إدارة.",
      en: "Fewer steps between the idea and the code. A focused scope means faster delivery without management layers."
    },
    "adv.3.title": {
      ar: "سعر ثابت ونطاق واضح",
      en: "Fixed price, clear scope"
    },
    "adv.3.desc": {
      ar: "نتفق على المخرجات والموعد والسعر قبل البدء. لا مفاجآت في الفاتورة أو توسّع صامت.",
      en: "We agree on deliverables, timeline, and price before work starts. No surprise invoices and no quiet scope creep."
    },
    "adv.4.title": {
      ar: "تركيز على مشروعك",
      en: "Real focus on your project"
    },
    "adv.4.desc": {
      ar: "أعمل على عدد محدود من المشاريع في وقت واحد. مشروعك ليس رقمًا في طابور.",
      en: "I take on a limited number of projects at once. Yours is not a number in a queue."
    },

    "packages.eyebrow": {
      ar: "الخدمات والباقات",
      en: "Services & packages"
    },
    "packages.title": {
      ar: "نطاق محدّد. سعر واضح. موعد حقيقي.",
      en: "Clear scope. Fixed price. A real deadline."
    },
    "packages.lead": {
      ar: "باقات مصممة لتُنهي التردد: مخرجات واضحة، مدة متوقعة، وسعر بداية معلن. نثبّت التفاصيل في محادثة قصيرة قبل البدء.",
      en: "Packages designed to remove the hesitation: clear deliverables, a realistic timeline, and a published starting price. We lock the details in a short call before work begins."
    },
    "packages.from": { ar: "يبدأ من", en: "From" },
    "packages.fitLabel": { ar: "مناسب لـ", en: "Best for" },
    "packages.scopeNote": {
      ar: "أركّز على المشاريع الواضحة والمحددة النطاق لضمان الجودة والالتزام بالوقت، ولا أستقبل الأنظمة المؤسسية الضخمة والمعقدة.",
      en: "I focus on clear, tightly scoped projects to protect quality and hit deadlines. I do not take on large, complex enterprise systems."
    },
    "packages.priceNote": {
      ar: "الأسعار بالدولار الأمريكي وتُثبّت نهائيًا بعد جلسة نطاق قصيرة.",
      en: "Prices are in USD and are confirmed after a short scoping session."
    },
    "packages.unsure": {
      ar: "لست متأكدًا من الباقة الأنسب؟",
      en: "Not sure which package fits?"
    },
    "packages.ask": {
      ar: "احجز استشارة قصيرة مجانية",
      en: "Book a free 15-minute call"
    },
    "pkg.cta": { ar: "ابدأ بهذه الباقة", en: "Start with this package" },
    "pkg.popular": { ar: "الأكثر طلبًا", en: "Most requested" },

    "pkg1.tag": { ar: "موقع / صفحة هبوط", en: "Website / Landing" },
    "pkg1.title": {
      ar: "موقع تعريفي أو صفحة هبوط احترافية",
      en: "Professional website or landing page"
    },
    "pkg1.desc": {
      ar: "حضور رقمي سريع وواضح، يحوّل الزائر إلى عميل.",
      en: "A fast, clear digital presence that turns visitors into customers."
    },
    "pkg1.time": { ar: "5–7 أيام", en: "5–7 days" },
    "pkg1.f1": {
      ar: "تصميم مخصص ومتجاوب بالكامل",
      en: "Custom, fully responsive design"
    },
    "pkg1.f2": {
      ar: "حتى 5 أقسام أو صفحة هبوط واحدة",
      en: "Up to 5 sections or a single landing page"
    },
    "pkg1.f3": {
      ar: "نموذج تواصل أو زر واتساب مباشر",
      en: "Contact form or direct WhatsApp button"
    },
    "pkg1.f4": {
      ar: "تحسين أساسي للسرعة ومحركات البحث",
      en: "Essential speed and SEO setup"
    },
    "pkg1.f5": {
      ar: "نشر وربط النطاق + تسليم الملفات",
      en: "Deployment, domain setup, and file handover"
    },
    "pkg1.fit": {
      ar: "المستقلين، المطاعم، العيادات، والمشاريع الجديدة.",
      en: "Freelancers, restaurants, clinics, and new ventures."
    },

    "pkg2.tag": { ar: "تطبيق أندرويد", en: "Android app" },
    "pkg2.title": {
      ar: "تطبيق أندرويد أولي (MVP) أو خدمي",
      en: "Android MVP or service app"
    },
    "pkg2.desc": {
      ar: "نسخة عملية تختبر الفكرة وتنطلق فعليًا — لا نموذجًا ورقيًا.",
      en: "A working product that tests the idea and actually ships — not a paper prototype."
    },
    "pkg2.time": { ar: "2–3 أسابيع", en: "2–3 weeks" },
    "pkg2.f1": {
      ar: "واجهة نظيفة حتى 8 شاشات أساسية",
      en: "Clean UI with up to 8 core screens"
    },
    "pkg2.f2": {
      ar: "تسجيل دخول، بيانات، وإشعارات حسب الحاجة",
      en: "Authentication, data, and notifications as needed"
    },
    "pkg2.f3": {
      ar: "ربط Firebase أو لوحة إدارة مبسطة",
      en: "Firebase or a lightweight admin panel"
    },
    "pkg2.f4": {
      ar: "اختبار على أجهزة حقيقية وتجهيز للنشر",
      en: "Real-device testing and store-ready setup"
    },
    "pkg2.f5": {
      ar: "رفع على Google Play أو تسليم ملف APK/AAB",
      en: "Google Play submission or APK/AAB handover"
    },
    "pkg2.fit": {
      ar: "تطبيقات الحجز، الخدمات، الكتالوجات، والأدلة.",
      en: "Booking, service, catalog, and directory apps."
    },

    "pkg3.tag": { ar: "متجر / أداة إدارة", en: "Store / Admin tool" },
    "pkg3.title": {
      ar: "متجر إلكتروني بسيط أو نظام إدارة مبسّط",
      en: "Simple online store or lightweight management system"
    },
    "pkg3.desc": {
      ar: "أداة مركّزة تدير العمل اليومي دون تعقيد الأنظمة الكبيرة.",
      en: "A focused tool for daily operations, without enterprise complexity."
    },
    "pkg3.time": { ar: "7–12 يوم عمل", en: "7–12 working days" },
    "pkg3.f1": {
      ar: "كتالوج حتى 20 منتجًا أو عنصرًا",
      en: "Catalog with up to 20 products or items"
    },
    "pkg3.f2": {
      ar: "سلة وطلب عبر واتساب أو دفع بسيط",
      en: "Cart and WhatsApp ordering or simple payment"
    },
    "pkg3.f3": {
      ar: "لوحة إدارة أساسية للمحتوى والطلبات",
      en: "Basic admin panel for content and orders"
    },
    "pkg3.f4": {
      ar: "تجربة جوال سريعة وسهلة",
      en: "A fast, easy mobile experience"
    },
    "pkg3.f5": {
      ar: "تدريب قصير ودليل استخدام",
      en: "Short walkthrough and usage guide"
    },
    "pkg3.fit": {
      ar: "المتاجر الصغيرة، الكتالوجات، وحجوزات الخدمات البسيطة.",
      en: "Small stores, catalogs, and simple service bookings."
    },

    "fit.eyebrow": { ar: "فلترة سريعة", en: "Quick fit check" },
    "fit.title": { ar: "نطاق واضح = جودة أعلى.", en: "Clear scope = better work." },
    "fit.lead": {
      ar: "أفضّل أن أقول «لا» مبكرًا من أن أعد بشيء لا يناسب طريقتي في العمل.",
      en: "I'd rather say no early than promise something that doesn't fit how I work."
    },
    "fit.yesTitle": {
      ar: "هذه المشاريع أنسب لي",
      en: "These projects fit me best"
    },
    "fit.yes1": {
      ar: "مواقع تعريفية وصفحات هبوط سريعة",
      en: "Fast business websites and landing pages"
    },
    "fit.yes2": {
      ar: "متاجر صغيرة بمنتجات محدودة",
      en: "Small stores with a limited catalog"
    },
    "fit.yes3": {
      ar: "تطبيقات أندرويد MVP أو خدمية (حجز، طلب، كتالوج، دليل)",
      en: "Android MVPs or service apps (booking, ordering, catalogs, directories)"
    },
    "fit.yes4": {
      ar: "لوحات إدارة مبسطة لمشروع واحد",
      en: "Lightweight admin panels for a single business"
    },
    "fit.noTitle": {
      ar: "لن أكون الخيار الأفضل لـ",
      en: "I won't be the best fit for"
    },
    "fit.no1": {
      ar: "أنظمة مؤسسية ضخمة أو ERP مخصص",
      en: "Large enterprise systems or custom ERPs"
    },
    "fit.no2": {
      ar: "منصات متعددة الفرق والسنوات",
      en: "Multi-team, multi-year platforms"
    },
    "fit.no3": {
      ar: "مشاريع مفتوحة بلا نطاق أو ميزانية",
      en: "Open-ended projects without scope or budget"
    },
    "fit.no4": {
      ar: "تطبيقات تحتاج فريقًا طبيًا أو بنية معقدة",
      en: "Apps that need a medical team or complex infrastructure"
    },
    "fit.footer": {
      ar: "إن كان مشروعك خارج هذا الإطار، سأخبرك بصراحة وأوجهك للخيار الأنسب.",
      en: "If your project sits outside this frame, I'll tell you honestly and point you toward a better fit."
    },
    "fit.cta": { ar: "تحدث معي عن نطاقك", en: "Talk through your scope" },

    "work.eyebrow": { ar: "أعمال مختارة", en: "Selected work" },
    "work.title": {
      ar: "نماذج صغيرة النطاق. أثر واضح.",
      en: "Small scope. Clear impact."
    },
    "work.lead": {
      ar: "أربعة نماذج توضّح طريقة التفكير: مشكلة واضحة، حل مركّز، ونتيجة قابلة للقياس — بدون ادعاءات مؤسسية ضخمة.",
      en: "Four examples that show the thinking: a clear problem, a focused solution, and a measurable result — without inflated enterprise claims."
    },
    "work.problem": { ar: "المشكلة", en: "Problem" },
    "work.solution": { ar: "الحل", en: "Solution" },
    "work.similar": { ar: "أريد شيئًا مشابهًا", en: "I want something similar" },
    "work.note": {
      ar: "أسماء المشاريع ونماذج الواجهات المعروضة توضيحية لأسلوب التنفيذ.",
      en: "Project names and interface mockups are illustrative of the approach."
    },
    "case1.tag": { ar: "تطبيق أندرويد", en: "Android App" },
    "case1.title": {
      ar: "نبض — حجز مواعيد للعيادات الصغيرة",
      en: "Nabd — Appointment booking for small clinics"
    },
    "case1.problem": {
      ar: "مواعيد موزعة بين واتساب والمكالمات، وتأكيدات يدوية تستهلك وقت الاستقبال.",
      en: "Appointments scattered across WhatsApp and phone calls, with manual confirmations eating reception time."
    },
    "case1.solution": {
      ar: "تطبيق بسيط لاختيار الخدمة والوقت، مع لوحة إدارة وإشعارات تأكيد.",
      en: "A simple app for choosing a service and time, with an admin panel and confirmation notifications."
    },
    "case1.outcome": {
      ar: "MVP جاهز للاختبار في 17 يومًا",
      en: "Test-ready MVP in 17 days"
    },
    "case2.tag": { ar: "متجر بسيط", en: "Small Store" },
    "case2.title": {
      ar: "صدف — متجر منتجات مختارة",
      en: "Sadaf — Curated goods store"
    },
    "case2.problem": {
      ar: "كتالوج إنستغرام جميل، لكن الطلبات تضيع بين الرسائل المباشرة.",
      en: "A beautiful Instagram catalog, but orders get lost in DMs."
    },
    "case2.solution": {
      ar: "متجر خفيف يعرض المنتجات ويجمع الطلب ويرسله عبر واتساب.",
      en: "A lightweight store that presents products, collects the order, and sends it via WhatsApp."
    },
    "case2.outcome": {
      ar: "تصفح أسرع وطلب مباشر في 8 أيام",
      en: "Faster browsing and direct checkout in 8 days"
    },
    "case3.tag": { ar: "تطبيق ويب", en: "Web App" },
    "case3.title": {
      ar: "دليل — دليل خدمات محلية",
      en: "Dalil — Local services directory"
    },
    "case3.problem": {
      ar: "البحث عن مزوّد خدمة موثوق يتم عبر مجموعات عشوائية ومعلومات ناقصة.",
      en: "Finding a trusted local provider happens through random groups and incomplete information."
    },
    "case3.solution": {
      ar: "دليل قابل للبحث مع تصنيفات، بطاقات مزوّدين، وإدارة بسيطة للمحتوى.",
      en: "A searchable directory with categories, provider cards, and simple content management."
    },
    "case3.outcome": {
      ar: "نسخة أولى قابلة للاستخدام في 12 يومًا",
      en: "Usable first version in 12 days"
    },
    "case4.tag": { ar: "صفحة هبوط", en: "Landing Page" },
    "case4.title": {
      ar: "مدار — صفحة هبوط لمنتج رقمي",
      en: "Madar — Landing page for a digital product"
    },
    "case4.problem": {
      ar: "منتج جديد يحتاج شرحًا مقنعًا وصفحة تجمع الاهتمام قبل الإطلاق.",
      en: "A new product needs a convincing story and a page that captures interest before launch."
    },
    "case4.solution": {
      ar: "صفحة سريعة بقصة واضحة، إثباتات، ونموذج قائمة انتظار.",
      en: "A fast page with a clear story, proof points, and a waitlist form."
    },
    "case4.outcome": {
      ar: "تحميل خفيف وجاهزية للنشر في 6 أيام",
      en: "Lightweight load and launch-ready in 6 days"
    },

    "process.eyebrow": { ar: "طريقة العمل", en: "How we work" },
    "process.title": {
      ar: "ثلاث خطوات. صفر ارتباك.",
      en: "Three steps. Zero confusion."
    },
    "process.lead": {
      ar: "من أول رسالة إلى الإطلاق، تعرف بالضبط أين نحن وما الخطوة التالية.",
      en: "From the first message to launch, you know exactly where we are and what happens next."
    },
    "process.s1.title": { ar: "نحدد النطاق والسعر", en: "Scope and price locked" },
    "process.s1.desc": {
      ar: "مكالمة قصيرة أو محادثة واتساب: الهدف، الميزات، الميزانية، والموعد. تصلك خطة مكتوبة وسعر ثابت قبل بدء العمل.",
      en: "A short call or WhatsApp chat: the goal, features, budget, and deadline. You get a written plan and a fixed price before work starts."
    },
    "process.s1.meta": {
      ar: "المخرجات: نطاق + سعر + موعد",
      en: "Output: scope + price + timeline"
    },
    "process.s2.title": { ar: "نصمم ونبني معًا", en: "Design and build together" },
    "process.s2.desc": {
      ar: "أشاركك معاينات وتحديثات مباشرة أثناء البناء. ملاحظاتك تدخل في الوقت المناسب، بدون طبقات إدارة.",
      en: "I share previews and updates directly as I build. Your feedback lands at the right time, without management layers."
    },
    "process.s2.meta": {
      ar: "الإيقاع: تحديثات كل 2–3 أيام",
      en: "Rhythm: updates every 2–3 days"
    },
    "process.s3.title": { ar: "نسلّم ونطلق", en: "Handover and launch" },
    "process.s3.desc": {
      ar: "اختبار، رفع على الاستضافة أو Google Play، تدريب قصير، ثم دعم إطلاق لمدة 7 أيام.",
      en: "Testing, deployment to hosting or Google Play, a short walkthrough, then 7 days of launch support."
    },
    "process.s3.meta": {
      ar: "التسليم: ملفات + نشر + دعم",
      en: "Handover: files + deployment + support"
    },
    "process.note": {
      ar: "الاستشارة الأولى مجانية · 15 دقيقة",
      en: "First consultation free · 15 minutes"
    },
    "process.cta": { ar: "ابدأ بالخطوة الأولى", en: "Take the first step" },

    "contact.eyebrow": { ar: "تواصل مباشر", en: "Direct contact" },
    "contact.title": {
      ar: "فكرة واضحة؟ لنحوّلها إلى شيء يعمل.",
      en: "Have a clear idea? Let's make it work."
    },
    "contact.lead": {
      ar: "أخبرني بالقليل عن مشروعك. سأرد خلال 24 ساعة بخطوة تالية واضحة — لا بعرض عام أو مكالمة مبيعات.",
      en: "Tell me a little about your project. I'll reply within 24 hours with a clear next step — not a generic deck or a sales call."
    },
    "contact.waLabel": { ar: "واتساب · الأسرع", en: "WhatsApp · Fastest" },
    "contact.mailLabel": { ar: "البريد الإلكتروني", en: "Email" },
    "contact.available": {
      ar: "متاح لمشروعين جديدين",
      en: "Available for 2 new projects"
    },
    "contact.location": {
      ar: "عن بُعد · مرن مع فروق التوقيت",
      en: "Remote · flexible across time zones"
    },
    "contact.directNote": {
      ar: "رسالتك تصل إليّ مباشرة. لا يقرأها فريق مبيعات.",
      en: "Your message comes straight to me. No sales team reads it."
    },
    "contact.call": { ar: "اتصال هاتفي", en: "Call by phone" },
    "contact.copyPhone": {
      ar: "نسخ رقم واتساب",
      en: "Copy WhatsApp number"
    },
    "contact.sendMail": { ar: "إرسال بريد", en: "Send an email" },
    "contact.copyEmail": {
      ar: "نسخ البريد الإلكتروني",
      en: "Copy email address"
    },
    "contact.waAria": {
      ar: "راسلني على واتساب",
      en: "Message me on WhatsApp"
    },

    "form.title": { ar: "اطلب مشروعك", en: "Start your project" },
    "form.subtitle": {
      ar: "أربعة حقول فقط. تستغرق أقل من دقيقة.",
      en: "Just four fields. Takes less than a minute."
    },
    "form.name": { ar: "الاسم", en: "Name" },
    "form.namePlaceholder": {
      ar: "اسمك أو اسم شركتك",
      en: "Your name or company"
    },
    "form.type": { ar: "نوع المشروع", en: "Project type" },
    "form.typePlaceholder": {
      ar: "اختر نوع المشروع",
      en: "Choose a project type"
    },
    "form.typeWeb": { ar: "موقع تعريفي", en: "Business website" },
    "form.typeAndroid": { ar: "تطبيق أندرويد", en: "Android app" },
    "form.typeStore": { ar: "متجر بسيط", en: "Small store" },
    "form.typeConsult": { ar: "استشارة سريعة", en: "Quick consultation" },
    "form.budget": { ar: "الميزانية التقديرية", en: "Estimated budget" },
    "form.budgetPlaceholder": {
      ar: "اختر نطاق الميزانية",
      en: "Choose a budget range"
    },
    "form.budget1": { ar: "أقل من 500$", en: "Less than $500" },
    "form.budget2": { ar: "500$ – 1,000$", en: "$500 – $1,000" },
    "form.budget3": { ar: "1,000$ – 2,500$", en: "$1,000 – $2,500" },
    "form.budget4": { ar: "أكثر من 2,500$", en: "More than $2,500" },
    "form.brief": {
      ar: "وصف مختصر للفكرة والهدف",
      en: "A short brief"
    },
    "form.briefPlaceholder": {
      ar: "ما الذي تريد بناءه؟ ما المشكلة التي يحلها؟ وما الموعد المستهدف؟",
      en: "What do you want to build? What problem does it solve? What's your target date?"
    },
    "form.sendWhatsapp": {
      ar: "إرسال عبر واتساب",
      en: "Send via WhatsApp"
    },
    "form.sendEmail": {
      ar: "إرسال عبر البريد",
      en: "Send via email"
    },
    "form.privacy": {
      ar: "بياناتك تُستخدم فقط للرد على طلبك.",
      en: "Your details are only used to reply to your inquiry."
    },
    "form.required": {
      ar: "هذا الحقل مطلوب.",
      en: "This field is required."
    },
    "form.invalid": {
      ar: "يرجى إكمال هذا الحقل للمتابعة.",
      en: "Please complete this field to continue."
    },

    "success.title": { ar: "طلبك جاهز.", en: "Your inquiry is ready." },
    "success.body": {
      ar: "فتحنا واتساب في نافذة جديدة مع ملخص طلبك. إن لم تُفتح، استخدم الزر أدناه.",
      en: "We opened WhatsApp in a new tab with your inquiry summary. If it didn't open, use the button below."
    },
    "success.bodyEmail": {
      ar: "فتحنا تطبيق البريد مع ملخص طلبك. إن لم يُفتح، استخدم الزر أدناه.",
      en: "We opened your email app with the inquiry summary. If it didn't open, use the button below."
    },
    "success.summaryLabel": { ar: "ملخص الطلب", en: "Inquiry summary" },
    "success.openWhatsapp": { ar: "فتح واتساب", en: "Open WhatsApp" },
    "success.openEmail": { ar: "فتح البريد", en: "Open email" },
    "success.copySummary": { ar: "نسخ الملخص", en: "Copy summary" },
    "success.edit": { ar: "تعديل الطلب", en: "Edit inquiry" },
    "toast.copied": { ar: "تم النسخ", en: "Copied" },
    "toast.copyFailed": {
      ar: "تعذّر النسخ. حدد النص وانسخه يدويًا.",
      en: "Couldn't copy. Select the text and copy it manually."
    },

    "summary.subject": { ar: "طلب مشروع جديد", en: "New project inquiry" },
    "summary.header": {
      ar: "طلب مشروع جديد — eldevo",
      en: "New project inquiry — eldevo"
    },
    "summary.name": { ar: "الاسم", en: "Name" },
    "summary.type": { ar: "نوع المشروع", en: "Project type" },
    "summary.budget": { ar: "الميزانية التقديرية", en: "Estimated budget" },
    "summary.brief": { ar: "وصف المشروع", en: "Project brief" },
    "summary.footer": {
      ar: "أُرسل من موقع eldevo",
      en: "Sent from the eldevo website"
    },

    "footer.navAria": { ar: "روابط التذييل", en: "Footer links" },
    "footer.tagline": {
      ar: "مواقع وتطبيقات أندرويد عملية، بنطاق واضح وتواصل مباشر.",
      en: "Practical websites and Android apps with clear scope and direct communication."
    },
    "footer.copyright": {
      ar: "eldevo. جميع الحقوق محفوظة.",
      en: "eldevo. All rights reserved."
    },
    "footer.built": {
      ar: "صُمم وبُني بواسطتي — بالطبع.",
      en: "Designed & built by me — of course."
    },
    "footer.top": { ar: "العودة إلى الأعلى", en: "Back to top" },

    "faq.eyebrow": { ar: "أسئلة قبل البدء", en: "Before we start" },
    "faq.title": { ar: "تفاصيل صغيرة. وضوح كبير.", en: "Small details. Real clarity." },
    "faq.lead": {
      ar: "إجابات مختصرة عن المدة، الدفع، الملكية، والعمل عن بُعد.",
      en: "Short answers on timelines, payment, ownership, and working remotely."
    },
    "faq.cta": { ar: "اسألني مباشرة", en: "Ask me directly" },
    "faq.q1": { ar: "كم يستغرق تنفيذ المشروع؟", en: "How long does a project take?" },
    "faq.a1": {
      ar: "صفحة الهبوط أو الموقع التعريفي: 5–7 أيام. المتجر المبسّط أو أداة الإدارة: 7–12 يوم عمل. تطبيق أندرويد MVP: 2–3 أسابيع. تُثبّت المدة في عرض النطاق قبل البدء.",
      en: "A landing page or business website takes 5–7 days. A simple store or admin tool takes 7–12 working days. An Android MVP takes 2–3 weeks. The date is locked in the scope document before work starts."
    },
    "faq.q2": { ar: "كيف يتم الدفع؟", en: "How does payment work?" },
    "faq.a2": {
      ar: "50% عند تأكيد النطاق وبدء العمل، و50% عند التسليم. للمشاريع الأكبر يمكن تقسيم الدفعات على مراحل واضحة.",
      en: "50% when the scope is confirmed and work begins, and 50% on delivery. Larger projects can be split into clear milestones."
    },
    "faq.q3": {
      ar: "هل أملك الكود والملفات بعد التسليم؟",
      en: "Do I own the code and files after delivery?"
    },
    "faq.a3": {
      ar: "نعم. تحصل على الكود المصدري، ملفات التصميم، بيانات الوصول، ودعم إطلاق لمدة 7 أيام بعد النشر.",
      en: "Yes. You receive the source code, design files, access credentials, and 7 days of launch support after deployment."
    },
    "faq.q4": {
      ar: "هل تعمل مع عملاء خارج تركيا؟",
      en: "Do you work with clients outside Turkey?"
    },
    "faq.a4": {
      ar: "أعمل عن بُعد مع عملاء في أي مكان. التواصل عبر واتساب أو البريد الإلكتروني، والتسليم رقمي بالكامل.",
      en: "I work remotely with clients anywhere. Communication happens over WhatsApp or email, and delivery is fully digital."
    }
  };

  const projectTypeKeys = {
    web: "form.typeWeb",
    android: "form.typeAndroid",
    store: "form.typeStore",
    consult: "form.typeConsult"
  };

  const budgetKeys = {
    lt500: "form.budget1",
    "500-1000": "form.budget2",
    "1000-2500": "form.budget3",
    gt2500: "form.budget4"
  };

  let lang = "ar";
  let lastChannel = "whatsapp";

  const t = (key) => {
    const entry = translations[key];
    if (!entry) return key;
    return entry[lang] || entry.ar || key;
  };

  try {
    const saved = localStorage.getItem("md-lang");
    if (saved === "ar" || saved === "en") lang = saved;
  } catch (error) {
    /* Storage can be unavailable in private contexts. */
  }

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  function setMetaContent(selector, value) {
    const node = document.querySelector(selector);
    if (node) node.setAttribute("content", value);
  }

  function translateDocument() {
    $$("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      const value = t(key);
      if (value) node.textContent = value;
    });

    $$("[data-i18n-aria-label]").forEach((node) => {
      const key = node.getAttribute("data-i18n-aria-label");
      const value = t(key);
      if (value) node.setAttribute("aria-label", value);
    });

    $$("[data-i18n-placeholder]").forEach((node) => {
      const key = node.getAttribute("data-i18n-placeholder");
      const value = t(key);
      if (value) node.setAttribute("placeholder", value);
    });

    document.title = t("meta.title");
    setMetaContent('meta[name="description"]', t("meta.description"));
    setMetaContent('meta[property="og:title"]', t("meta.title"));
    setMetaContent('meta[property="og:description"]', t("meta.ogDescription"));
    setMetaContent('meta[property="og:locale"]', lang === "ar" ? "ar_AR" : "en_US");
    setMetaContent('meta[name="twitter:title"]', t("meta.title"));
    setMetaContent('meta[name="twitter:description"]', t("meta.ogDescription"));

    const langToggle = $("[data-lang-toggle]");
    if (langToggle) {
      langToggle.setAttribute("aria-label", t("lang.toggle"));
      langToggle.setAttribute("title", t("lang.toggle"));
    }

    const menuToggle = $("[data-menu-toggle]");
    if (menuToggle) {
      const open = $("[data-header]")?.classList.contains("is-open");
      menuToggle.setAttribute("aria-label", t(open ? "menu.close" : "menu.open"));
    }
  }

  function updateSuccessState() {
    const successPanel = $("#form-success");
    if (!successPanel || successPanel.hidden) return;
    renderSummary();
  }

  function applyLanguage(nextLanguage, persist = true) {
    lang = nextLanguage === "en" ? "en" : "ar";
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    root.setAttribute("data-lang", lang);

    translateDocument();
    updateSuccessState();

    if (persist) {
      try {
        localStorage.setItem("md-lang", lang);
      } catch (error) {
        /* Ignore unavailable storage. */
      }
    }
  }

  /* -----------------------------------------------------------------------
     Header navigation
     ----------------------------------------------------------------------- */

  const header = $("[data-header]");
  const menuToggle = $("[data-menu-toggle]");
  const mobileNav = $("#mobile-nav");

  function setMenu(open) {
    if (!header || !menuToggle) return;
    header.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", t(open ? "menu.close" : "menu.open"));
    if (mobileNav) {
      mobileNav.setAttribute("aria-hidden", String(!open));
      if ("inert" in mobileNav) mobileNav.inert = !open;
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      setMenu(!header.classList.contains("is-open"));
    });
  }

  $$("#mobile-nav a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header?.classList.contains("is-open")) {
      setMenu(false);
      menuToggle?.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 960) setMenu(false);
  });

  const setHeaderState = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 10);
  };
  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });

  const langToggle = $("[data-lang-toggle]");
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      applyLanguage(lang === "ar" ? "en" : "ar");
    });
  }

  /* -----------------------------------------------------------------------
     Reveal on scroll
     ----------------------------------------------------------------------- */

  const revealItems = $$(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!("IntersectionObserver" in window) || reduceMotion) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -35px" }
    );
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  /* -----------------------------------------------------------------------
     Project prefill
     ----------------------------------------------------------------------- */

  const inquiryForm = $("#inquiry-form");
  const projectSelect = $("#projectType");
  const successPanel = $("#form-success");
  const summaryText = $("#summary-text");
  const successWhatsapp = $("#success-whatsapp");
  const successEmail = $("#success-email");
  const successBody = successPanel ? $("p[data-i18n='success.body']", successPanel) : null;

  function showFormAgain() {
    if (!inquiryForm || !successPanel) return;
    successPanel.hidden = true;
    inquiryForm.hidden = false;
    const nameInput = $("#name");
    if (nameInput) nameInput.focus({ preventScroll: true });
  }

  $$("[data-project]").forEach((link) => {
    link.addEventListener("click", () => {
      const value = link.getAttribute("data-project");
      if (!projectSelect || !projectTypeKeys[value]) return;
      projectSelect.value = value;
      clearFieldError("projectType");
      if (successPanel && !successPanel.hidden) showFormAgain();
    });
  });

  /* -----------------------------------------------------------------------
     Form validation and message assembly
     ----------------------------------------------------------------------- */

  const fields = {
    name: $("#name"),
    projectType: $("#projectType"),
    budget: $("#budget"),
    brief: $("#brief")
  };

  function fieldContainer(name) {
    return $(`[data-field="${name}"]`);
  }

  function setFieldError(name, message) {
    const field = fieldContainer(name);
    if (!field) return;
    field.classList.add("invalid");
    const input = fields[name];
    if (input) input.setAttribute("aria-invalid", "true");
    const error = $(`#${name}-error`);
    if (error) error.textContent = message;
  }

  function clearFieldError(name) {
    const field = fieldContainer(name);
    if (!field) return;
    field.classList.remove("invalid");
    const input = fields[name];
    if (input) input.removeAttribute("aria-invalid");
    const error = $(`#${name}-error`);
    if (error) error.textContent = "";
  }

  function validateForm() {
    let valid = true;
    let firstInvalid = null;

    Object.entries(fields).forEach(([name, input]) => {
      if (!input) return;
      const isEmpty = !String(input.value || "").trim();
      if (isEmpty) {
        valid = false;
        setFieldError(name, t("form.required"));
        if (!firstInvalid) firstInvalid = input;
      } else {
        clearFieldError(name);
      }
    });

    if (firstInvalid) firstInvalid.focus();
    return valid;
  }

  Object.entries(fields).forEach(([name, input]) => {
    if (!input) return;
    input.addEventListener("input", () => clearFieldError(name));
    input.addEventListener("change", () => clearFieldError(name));
  });

  const brief = $("#brief");
  const briefCount = $("#brief-count");
  if (brief && briefCount) {
    const updateCount = () => {
      briefCount.textContent = String(brief.value.length);
    };
    brief.addEventListener("input", updateCount);
    updateCount();
  }

  function getFormData() {
    const typeValue = projectSelect?.value || "";
    const budgetValue = $("#budget")?.value || "";
    return {
      name: fields.name?.value.trim() || "",
      typeValue,
      typeLabel: projectTypeKeys[typeValue] ? t(projectTypeKeys[typeValue]) : "",
      budgetValue,
      budgetLabel: budgetKeys[budgetValue] ? t(budgetKeys[budgetValue]) : "",
      brief: fields.brief?.value.trim() || ""
    };
  }

  function buildSummary() {
    const data = getFormData();
    const summary = [
      t("summary.header"),
      "",
      `${t("summary.name")}: ${data.name}`,
      `${t("summary.type")}: ${data.typeLabel}`,
      `${t("summary.budget")}: ${data.budgetLabel}`,
      "",
      `${t("summary.brief")}:`,
      data.brief,
      "",
      t("summary.footer")
    ].join("\n");

    const subject = `${t("summary.subject")} — ${data.name}`;
    const whatsappUrl = `https://wa.me/${PHONE}?text=${encodeURIComponent(summary)}`;
    const emailUrl = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary)}`;

    return { summary, subject, whatsappUrl, emailUrl };
  }

  function renderSummary() {
    if (!summaryText || !successWhatsapp || !successEmail) return;
    const { summary, whatsappUrl, emailUrl } = buildSummary();
    summaryText.textContent = summary;
    successWhatsapp.href = whatsappUrl;
    successEmail.href = emailUrl;
    if (successBody) {
      successBody.textContent = t(lastChannel === "email" ? "success.bodyEmail" : "success.body");
    }
  }

  function showSuccess(channel) {
    if (!inquiryForm || !successPanel) return;
    lastChannel = channel;
    renderSummary();
    inquiryForm.hidden = true;
    successPanel.hidden = false;
    successPanel.focus({ preventScroll: true });
    successPanel.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
  }

  if (inquiryForm) {
    inquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const submitter = event.submitter;
      const channel = submitter?.getAttribute("data-channel") === "email" ? "email" : "whatsapp";

      if (!validateForm()) return;

      const { whatsappUrl, emailUrl } = buildSummary();
      showSuccess(channel);

      if (channel === "whatsapp") {
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      } else {
        window.location.href = emailUrl;
      }
    });
  }

  $("#edit-inquiry")?.addEventListener("click", showFormAgain);

  /* -----------------------------------------------------------------------
     Clipboard helpers and toast
     ----------------------------------------------------------------------- */

  const toast = $("#toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (error) {
      /* Fall through to the legacy method. */
    }

    try {
      const temp = document.createElement("textarea");
      temp.value = text;
      temp.setAttribute("readonly", "");
      temp.style.position = "fixed";
      temp.style.insetInlineStart = "-9999px";
      temp.style.top = "0";
      document.body.appendChild(temp);
      temp.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(temp);
      return copied;
    } catch (error) {
      return false;
    }
  }

  $$("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const copied = await copyText(button.getAttribute("data-copy") || "");
      showToast(copied ? t("toast.copied") : t("toast.copyFailed"));
    });
  });

  $("#copy-summary")?.addEventListener("click", async () => {
    if (!summaryText) return;
    const copied = await copyText(summaryText.textContent || "");
    showToast(copied ? t("toast.copied") : t("toast.copyFailed"));
  });

  /* -----------------------------------------------------------------------
     Footer year
     ----------------------------------------------------------------------- */

  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* -----------------------------------------------------------------------
     Initialize
     ----------------------------------------------------------------------- */

  applyLanguage(lang, false);
  setMenu(false);
  window.setTimeout(() => setHeaderState(), 0);
})();
