/**
 * Bilingual i18n Module (EN / AR)
 * Auto-detects browser language on first visit, persists user choice, and flips RTL/LTR.
 */
(function (app) {
  const LANG_KEY = 'ahmad-portfolio-lang';

  const STRINGS = {
    en: {
      brandName: 'Ahmad Ashraf',
      navHome: 'Home',
      navApps: 'Apps',
      navExperience: 'Experience',
      navSkills: 'Skills',
      navContact: 'Contact',
      cvShort: 'CV',
      availabilityBadge: 'Available for On-site, Hybrid & Remote roles • Cairo, Egypt',
      heroTitlePrefix: 'Building polished ',
      heroTitleHighlight: 'Flutter apps',
      heroTitleSuffix: ' that scale.',
      heroSummary:
        'Software Engineer with 4+ years of experience shipping 10+ production apps across Google Play, App Store, and Huawei—combining Clean Architecture, Riverpod/BLoC, offline-first SQLite, Firebase, Supabase, payment gateways, and AI tools (Claude Code, Codex, n8n & LLM APIs).',
      heroCtaApps: 'Explore 8 Featured Apps',
      heroCtaCv: 'Download CV',
      floatAppsTitle: '10+ Apps',
      floatAppsSub: 'Play & App Store',
      floatYearsTitle: '4+ Years',
      floatYearsSub: 'Flutter & AI Tools',
      eyebrowWork: 'Featured Work',
      titleWork: 'Prominent Mobile Applications',
      subWork:
        'Personal products, freelance builds, and company-shipped platforms. Click any screenshot to zoom or open a full case study.',
      filterAll: 'All (8)',
      filterPersonal: 'Personal (5)',
      filterCompany: 'Company (2)',
      filterFreelance: 'Freelance (1)',
      eyebrowCareer: 'Career Journey',
      titleCareer: 'Work Experience',
      subCareer: 'Delivering production mobile software across startups, agencies, and freelance clients.',
      eyebrowSkills: 'Capabilities',
      titleSkills: 'Technical Stack & AI Tooling',
      subSkills:
        'Architecture, state management, offline persistence, native channels, CI/CD, and AI-assisted development.',
      eyebrowCreds: 'Credentials',
      titleCreds: 'Education & Certificates',
      eyebrowContact: 'Get In Touch',
      titleContact: "Let's Build Something Great",
      subContact:
        'Open to On-site, Hybrid, and Remote Flutter roles, mobile architecture consulting, and freelance builds.',
      labelEmail: 'Email',
      labelPhone: 'Phone / WhatsApp',
      labelLocation: 'Location',
      locationValue: 'Cairo, Egypt',
      availabilityChip: 'On-site • Hybrid • Remote',
      formName: 'Your Name',
      formEmail: 'Your Email',
      formMsg: 'Message',
      formNamePh: 'Jane Doe',
      formEmailPh: 'jane@company.com',
      formMsgPh: 'Tell me about your app or role...',
      formSend: 'Send Message',
      footerText: '© 2026 Ahmad Ashraf • Built with modular HTML, CSS & Vanilla JS.',
      caseStudyBtn: 'Case Study',
      playBtn: 'Play',
      appStoreBtn: 'App Store',
      githubBtn: 'GitHub',
      pendingBadge: 'Mockup Pending — Add Screens Later',
      pendingSub: 'Interactive preview • Ready for app screenshots',
      modalOverview: 'Overview',
      modalFeatures: 'Key Features',
      modalTech: 'Tech Stack',
      modalMockupReminder: 'Mockup Reminder:',
      modalMockupReminderBody:
        'Screenshots for this app have not been added yet. Send them anytime to populate this gallery.',
      showingCount: (shown, total) => `Showing ${shown} of ${total} apps`,
      catPersonal: 'Personal',
      catCompany: 'Company',
      catFreelance: 'Freelance'
    },
    ar: {
      brandName: 'أحمد أشرف',
      navHome: 'الرئيسية',
      navApps: 'التطبيقات',
      navExperience: 'الخبرات',
      navSkills: 'المهارات',
      navContact: 'تواصل',
      cvShort: 'السيرة',
      availabilityBadge: 'متاح للعمل الحضوري والهجين وعن بُعد • القاهرة، مصر',
      heroTitlePrefix: 'أبني تطبيقات ',
      heroTitleHighlight: 'Flutter احترافية',
      heroTitleSuffix: ' قابلة للتوسع.',
      heroSummary:
        'مهندس برمجيات بخبرة تتجاوز 4 سنوات في تطوير ونشر أكثر من 10 تطبيقات إنتاجية على Google Play و App Store و Huawei—باستخدام Clean Architecture و Riverpod/BLoC و SQLite و Firebase و Supabase وبوابات الدفع وأدوات الذكاء الاصطناعي (Claude Code و Codex و n8n وواجهات LLM).',
      heroCtaApps: 'استكشف 8 تطبيقات بارزة',
      heroCtaCv: 'تحميل السيرة الذاتية',
      floatAppsTitle: '+10 تطبيقات',
      floatAppsSub: 'Play & App Store',
      floatYearsTitle: '+4 سنوات',
      floatYearsSub: 'Flutter والذكاء الاصطناعي',
      eyebrowWork: 'أبرز الأعمال',
      titleWork: 'تطبيقات الهواتف المميزة',
      subWork:
        'منتجات شخصية، مشاريع عمل حر، وتطبيقات شركات. اضغط على أي صورة للتكبير أو افتح دراسة الحالة الكاملة.',
      filterAll: 'الكل (8)',
      filterPersonal: 'شخصي (5)',
      filterCompany: 'شركات (2)',
      filterFreelance: 'عمل حر (1)',
      eyebrowCareer: 'المسيرة المهنية',
      titleCareer: 'الخبرات العملية',
      subCareer: 'تطوير تطبيقات إنتاجية عالية الجودة للشركات والعملاء المستقلين.',
      eyebrowSkills: 'الإمكانيات',
      titleSkills: 'المهارات التقنية وأدوات الذكاء الاصطناعي',
      subSkills:
        'هيكلة التطبيقات، إدارة الحالة، التخزين المحلي، القنوات الأصلية، CI/CD، والتطوير المعزز بالذكاء الاصطناعي.',
      eyebrowCreds: 'المؤهلات',
      titleCreds: 'التعليم والشهادات',
      eyebrowContact: 'تواصل معي',
      titleContact: 'لنصنع تطبيقاً رائعاً معاً',
      subContact:
        'متاح للعمل الحضوري أو الهجين أو عن بُعد في تطوير Flutter، الاستشارات التقنية، ومشاريع العمل الحر.',
      labelEmail: 'البريد الإلكتروني',
      labelPhone: 'الهاتف / واتساب',
      labelLocation: 'الموقع',
      locationValue: 'القاهرة، مصر',
      availabilityChip: 'حضوري • هجين • عن بُعد',
      formName: 'الاسم',
      formEmail: 'البريد الإلكتروني',
      formMsg: 'الرسالة',
      formNamePh: 'محمد أحمد',
      formEmailPh: 'name@company.com',
      formMsgPh: 'أخبرني عن مشروعك أو الوظيفة المتاحة...',
      formSend: 'إرسال الرسالة',
      footerText: '© 2026 أحمد أشرف • مبني باستخدام HTML و CSS و JavaScript.',
      caseStudyBtn: 'دراسة الحالة',
      playBtn: 'Google Play',
      appStoreBtn: 'App Store',
      githubBtn: 'GitHub',
      pendingBadge: 'بانتظار الصور — أضف اللقطات لاحقاً',
      pendingSub: 'معاينة تفاعلية • جاهزة لإضافة صور التطبيق',
      modalOverview: 'نظرة عامة',
      modalFeatures: 'المميزات الرئيسية',
      modalTech: 'التقنيات المستخدمة',
      modalMockupReminder: 'تذكير بالصور:',
      modalMockupReminderBody:
        'لم يتم إضافة لقطات شاشة لهذا التطبيق بعد. أرسلها في أي وقت لإضافتها هنا.',
      showingCount: (shown, total) => `عرض ${shown} من ${total} تطبيقات`,
      catPersonal: 'شخصي',
      catCompany: 'شركة',
      catFreelance: 'عمل حر'
    }
  };

  app.getLang = function () {
    return app.currentLang || 'en';
  };

  app.t = function (key) {
    const lang = app.getLang();
    return STRINGS[lang]?.[key] ?? STRINGS.en[key] ?? key;
  };

  app.pick = function (val) {
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      return val[app.getLang()] ?? val.en ?? '';
    }
    return val;
  };

  app.detectInitialLang = function () {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'ar' || saved === 'en') return saved;
    const browserLangs = navigator.languages?.length ? navigator.languages : [navigator.language || 'en'];
    const prefersAr = browserLangs.some((l) => String(l).toLowerCase().startsWith('ar'));
    return prefersAr ? 'ar' : 'en';
  };

  app.initI18n = function (onLangChange) {
    app.currentLang = app.detectInitialLang();
    applyLanguage(app.currentLang);

    const langBtn = document.getElementById('lang-toggle');
    langBtn?.addEventListener('click', () => {
      app.currentLang = app.currentLang === 'ar' ? 'en' : 'ar';
      localStorage.setItem(LANG_KEY, app.currentLang);
      applyLanguage(app.currentLang);
      onLangChange?.(app.currentLang);
    });
  };

  function applyLanguage(lang) {
    const isAr = lang === 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const text = STRINGS[lang]?.[key];
      if (typeof text === 'string') el.textContent = text;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const text = STRINGS[lang]?.[key];
      if (typeof text === 'string') el.setAttribute('placeholder', text);
    });

    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.textContent = isAr ? 'EN' : 'AR';
      langBtn.setAttribute('aria-label', isAr ? 'Switch to English' : 'التبديل إلى العربية');
    }
  }
})((window.PortfolioApp = window.PortfolioApp || {}));
