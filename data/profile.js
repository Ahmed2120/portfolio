/**
 * Bilingual Profile, Experience, Skills, Education & Certificates Data (EN / AR)
 * Source: Ahmad Ashraf CV
 */
window.PortfolioData = window.PortfolioData || {};
window.PortfolioData.PROFILE = {
  initials: 'AA',
  location: { en: 'Cairo, Egypt', ar: 'القاهرة، مصر' },
  phone: '+201028038124',
  email: 'ahmad.ashraf.flutter@gmail.com',
  cvUrl: 'assets/cv/Ahmad_Ashraf_CV.pdf',
  portraitUrl: 'assets/profile/ahmad2.png',
  githubUrl: 'https://github.com/Ahmed2120',

  roles: {
    en: [
      'Flutter Mobile Engineer',
      'AI-Augmented Developer (Claude Code & Codex)',
      'Cross-Platform & Clean Architecture Specialist',
      'n8n Automation & LLM API Builder'
    ],
    ar: [
      'مهندس تطبيقات Flutter',
      'مطور معزز بأدوات الذكاء الاصطناعي (Claude Code & Codex)',
      'متخصص Clean Architecture وتطبيقات الهواتف',
      'مطور أتمتة n8n وواجهات الذكاء الاصطناعي'
    ]
  },

  stats: [
    { value: 4, suffix: '+', label: { en: 'Years of Flutter Experience', ar: 'سنوات خبرة في Flutter' } },
    { value: 10, suffix: '+', label: { en: 'Published Store Applications', ar: 'تطبيقاً منشوراً على المتاجر' } },
    { value: 5000, suffix: '+', label: { en: 'Downloads on 100 Challenge', ar: 'تحميل لتطبيق 100 Challenge' } },
    { value: 100, suffix: '%', label: { en: 'Khamsat Client Satisfaction', ar: 'رضا العملاء على خمسات' } }
  ],

  experience: [
    {
      period: { en: 'Oct 2023 – Apr 2026', ar: 'أكتوبر 2023 – أبريل 2026' },
      company: { en: 'Tqnia IT', ar: 'Tqnia IT' },
      role: { en: 'Flutter Developer', ar: 'مطور Flutter' },
      points: {
        en: [
          'Developed and deployed 8+ production-ready mobile applications across Android and iOS.',
          'Implemented scalable state management using Provider, GetX, and the BLoC pattern.',
          'Integrated Firebase services including Authentication, Cloud Firestore, and FCM.',
          'Configured MyFatoorah and Paymob payment gateways for secure transaction flows.'
        ],
        ar: [
          'تطوير ونشر أكثر من 8 تطبيقات إنتاجية لأنظمة Android و iOS.',
          'إدارة الحالة بكفاءة باستخدام Provider و GetX ونمط BLoC.',
          'دمج خدمات Firebase بما في ذلك المصادقة و Cloud Firestore والإشعارات.',
          'ربط بوابات الدفع MyFatoorah و Paymob لمعالجة المعاملات المالية بأمان.'
        ]
      }
    },
    {
      period: { en: 'Mar 2022 – Oct 2023', ar: 'مارس 2022 – أكتوبر 2023' },
      company: { en: '6SigmaCode', ar: '6SigmaCode' },
      role: { en: 'Flutter Developer', ar: 'مطور Flutter' },
      points: {
        en: [
          'Architected enterprise asset tracking and warehouse inventory management applications.',
          'Implemented secure authentication systems with role-based access control (RBAC).',
          'Integrated RESTful APIs for real-time data synchronization and CRUD operations.'
        ],
        ar: [
          'تصميم وبناء تطبيقات تتبع الأصول وإدارة المخازن والمستودعات للشركات.',
          'تنفيذ أنظمة مصادقة آمنة مع صلاحيات متعددة المستويات (RBAC).',
          'دمج واجهات RESTful APIs للمزامنة اللحظية وإدارة البيانات.'
        ]
      }
    },
    {
      period: { en: 'Aug 2021 – Present', ar: 'أغسطس 2021 – حتى الآن' },
      company: { en: 'Khamsat (Freelance)', ar: 'خمسات (عمل حر)' },
      role: { en: 'Freelance Mobile Developer', ar: 'مطور تطبيقات مستقل' },
      points: {
        en: [
          'Built, maintained, and enhanced custom Flutter applications for diverse clients.',
          'Delivered production-grade mobile solutions with a 100% client satisfaction rate.'
        ],
        ar: [
          'بناء وصيانة وتطوير تطبيقات Flutter مخصصة لمختلف العملاء.',
          'تسليم حلول برمجية عالية الجودة بنسبة رضا عملاء 100%.'
        ]
      }
    },
    {
      period: { en: 'Feb 2022 – Mar 2022', ar: 'فبراير 2022 – مارس 2022' },
      company: { en: 'The Sparks Foundation', ar: 'The Sparks Foundation' },
      role: { en: 'Mobile Developer Intern', ar: 'متدرب تطوير تطبيقات الهواتف' },
      points: {
        en: [
          'Developed mobile application features using Provider state management.',
          'Implemented local SQLite database caching for reliable offline functionality.'
        ],
        ar: [
          'تطوير ميزات تطبيقات الهواتف باستخدام إدارة الحالة Provider.',
          'تنفيذ التخزين المحلي عبر SQLite لدعم العمل دون إنترنت.'
        ]
      }
    }
  ],

  skills: [
    {
      group: { en: 'AI Tools & Automation', ar: 'أدوات الذكاء الاصطناعي والأتمتة' },
      items: ['Claude Code', 'OpenAI Codex', 'Prompt Engineering', 'n8n Workflows', 'LLM / Voice / Vision APIs']
    },
    {
      group: { en: 'Mobile & Architecture', ar: 'تطوير الهواتف والهيكلة' },
      items: ['Flutter', 'Dart', 'Clean Architecture', 'MVVM', 'SOLID Principles', 'Flame Engine']
    },
    {
      group: { en: 'State & Reactive', ar: 'إدارة الحالة والبرمجة التفاعلية' },
      items: ['Riverpod', 'BLoC Pattern', 'Provider', 'GetX', 'Dart Streams', 'RxDart']
    },
    {
      group: { en: 'Backend & Local Storage', ar: 'قواعد البيانات والخوادم' },
      items: ['Firebase (Auth, Firestore, FCM)', 'Supabase', 'REST APIs', 'Drift / SQLite', 'Hive', 'SharedPreferences']
    },
    {
      group: { en: 'Integrations & Native', ar: 'التكاملات والربط الأصلي' },
      items: ['Google Maps', 'MyFatoorah', 'Paymob', 'Sofco', 'AdMob', 'Method Channels (Kotlin / Swift)']
    },
    {
      group: { en: 'DevOps & Performance', ar: 'النشر والأداء' },
      items: ['GitHub Actions', 'Codemagic', 'Fastlane', 'Shorebird', 'Flutter DevTools', 'Dart Isolates']
    }
  ],

  education: {
    school: { en: 'Minya University — Faculty of Science', ar: 'جامعة المنيا — كلية العلوم' },
    degree: { en: "Bachelor's in Computer Science", ar: 'بكالوريوس علوم الحاسب' },
    year: { en: 'August 2021', ar: 'أغسطس 2021' },
    grade: { en: 'Grade: Very Good', ar: 'التقدير: جيد جداً' }
  },

  certificates: [
    { title: 'Flutter Clean Architecture [Flutter 3]', issuer: 'Udemy', date: 'April 2023' },
    { title: 'The Complete Flutter & Dart Course (42h)', issuer: 'Abdullah Mansour', date: '2021' },
    { title: 'The Complete Flutter Development Guide', issuer: 'Udemy', date: 'Feb 2022' },
    { title: 'Full-Stack Developer Nanodegree', issuer: 'Udacity', date: 'December 2020' }
  ]
};
