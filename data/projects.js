/**
 * Bilingual Featured Applications Portfolio Data (EN / AR)
 * Categories: 'personal' | 'company' | 'freelance'
 */
window.PortfolioData = window.PortfolioData || {};
window.PortfolioData.PROJECTS = [
  {
    id: '100-challenge',
    category: 'personal',
    title: { en: '100 Challenge – Habit Tracker', ar: '100 Challenge – متتبع العادات' },
    badge: { en: '5,000+ Downloads', ar: '+5,000 تحميل' },
    tagline: {
      en: 'Bilingual habit-building & personal growth platform with streaks, leaderboards, focus timer, and Mood Insights.',
      ar: 'تطبيق ثنائي اللغة لبناء العادات وتطوير الذات مع سلاسل الالتزام، لوحات الصدارة، مؤقت التركيز، وتحليلات المزاج.'
    },
    overview: {
      en: '100 Challenge helps users turn intentions into consistent daily action through customizable 5–365 day challenges (defaulting to 100 days), daily check-ins, long-term goals, to-do lists, and gamified progress tracking.',
      ar: 'يساعد تطبيق 100 Challenge المستخدمين على تحويل نواياهم إلى التزام يومي عبر تحديات مرنة من 5 إلى 365 يوماً، تسجيل يومي، أهداف طويلة المدى، مهام يومية، ونظام نقاط وتحفيز متكامل.'
    },
    features: {
      en: [
        'Custom & curated challenges (5–365 days) with focus timer check-ins & bonus points',
        'Points, trophy case badges, and local/country/regional/global leaderboards',
        'Long-term goals, daily to-do planner, and streak milestone celebrations',
        'Pro features: Yearly commitment heatmap, Mood Insights, 1-on-1 buddy challenges, extra themes & Google Drive backup',
        'Bilingual English & Arabic (RTL) with light/dark modes'
      ],
      ar: [
        'تحديات مخصصة ومقترحة (5–365 يوماً) مع مؤقت تركيز يسجل الإنجاز ويمنح نقاطاً إضافية',
        'نظام نقاط وأوسمة ولوحات صدارة محلية وإقليمية وعالمية',
        'أهداف طويلة المدى، قائمة مهام يومية، واحتفالات بالإنجازات',
        'مزايا Pro: خريطة الالتزام السنوية، تحليلات المزاج، تحديات الأصدقاء، ثيمات إضافية ونسخ احتياطي عبر Google Drive',
        'دعم كامل للعربية (RTL) والإنجليزية مع الوضع الليلي والنهاري'
      ]
    },
    note: {
      en: 'Includes both standard and Pro features (heatmap, Mood Insights, buddy challenges, extra themes, and Google Drive backup).',
      ar: 'يتضمن التطبيق مزايا مجانية ومزايا Pro (الخريطة الحرارية، تحليلات المزاج، تحديات الأصدقاء، والنسخ الاحتياطي).'
    },
    tech: ['Flutter', 'Dart', 'Supabase', 'SQLite', 'React Admin', 'RTL Localization'],
    images: ['assets/mockups/100-challenge/challenge-mockup.png'],
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=ahmad.ashr.challenges'
    }
  },
  {
    id: 'ommali',
    category: 'personal',
    title: { en: 'Ommali – Attendance & Payroll', ar: 'عمالي – إدارة الحضور والرواتب' },
    badge: { en: 'Personal App', ar: 'تطبيق شخصي' },
    tagline: {
      en: 'Mobile attendance, shift & payroll manager built for small teams, contractors, and work-site managers.',
      ar: 'تطبيق لإدارة حضور العمال والورديات والرواتب مخصص للفرق الصغيرة والمقاولين ومواقع العمل.'
    },
    overview: {
      en: 'Ommali helps managers track workers, record daily attendance (full, half, quarter, or custom shifts), calculate daily wages, manage advances/overtime, and generate monthly reports from one place.',
      ar: 'يساعد تطبيق عمالي المديرين على متابعة العمال وتسجيل الحضور اليومي (يوم كامل، نصف، ربع، أو وردية مخصصة)، حساب الأجور، متابعة السُلف والإضافي، وإصدار تقارير شهرية.'
    },
    features: {
      en: [
        'Daily dashboard with present, absent, and unrecorded worker counts + search/filters',
        'Worker profiles with shift-based wage calculation, overtime, and cash advances',
        'Project & work-location management, notes, and monthly payroll reports',
        'Arabic (RTL) & English UI, light/dark themes, currency options, reminders & Google Drive backup'
      ],
      ar: [
        'لوحة تحكم يومية تعرض الحاضرين والغائبين وغير المسجلين مع البحث والتصفية',
        'ملف لكل عامل لحساب الأجر حسب الوردية، الساعات الإضافية، والسُلف المالية',
        'إدارة المشاريع ومواقع العمل والملاحظات وإصدار التقارير الشهرية',
        'واجهة عربية (RTL) وإنجليزية، وضع ليلي ونهاري، تعدد العملات، ونسخ احتياطي عبر Google Drive'
      ]
    },
    tech: ['Flutter', 'Dart', 'Arabic RTL', 'Google Drive Backup', 'Local Notifications'],
    images: [
      'assets/mockups/ommali/ommali-01.png',
      'assets/mockups/ommali/ommali-02.png',
      'assets/mockups/ommali/ommali-03.png',
      'assets/mockups/ommali/ommali-04.png'
    ],
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=com.ashraf.workTime'
    }
  },
  {
    id: 'masrofi',
    category: 'personal',
    title: { en: 'Masrofi (مصروفي) – Expense Tracker', ar: 'مصروفي – إدارة المصروفات والميزانية' },
    badge: { en: 'Offline-First', ar: 'يعمل بدون إنترنت' },
    tagline: {
      en: 'Bilingual personal finance app with category budgets, interactive spending charts, and PDF monthly reports.',
      ar: 'تطبيق مالي شخصي ثنائي اللغة لتسجيل الدخل والمصروفات، تحديد الميزانيات، عرض الرسوم البيانية، وتصدير تقارير PDF.'
    },
    overview: {
      en: 'Masrofi enables users to record income and expenses, configure category budgets and custom salary-cycle start days, analyze spending with visual charts, and export monthly PDF reports—all stored privately on-device.',
      ar: 'يتيح تطبيق مصروفي تتبع الدخل والمصروفات، إعداد ميزانيات حسب الفئة وبداية دورة الراتب، تحليل الإنفاق عبر رسوم بيانية تفاعلية، وتصدير تقارير شهرية بصيغة PDF مع حفظ البيانات محلياً بخصوصية تامة.'
    },
    features: {
      en: [
        'Home dashboard with monthly summary, spending insights, budget progress & quick entry',
        'Reports screen with category pie charts, daily spending bar charts & PDF export',
        'Custom expense categories, multiple income sources, currency & salary-cycle setup',
        'PIN / biometric app lock, light/dark/pastel themes, daily reminders & Arabic RTL support'
      ],
      ar: [
        'لوحة رئيسية تعرض ملخص الشهر، مؤشرات الإنفاق، وتقدم الميزانيات',
        'شاشة تقارير شاملة برسوم بيانية دائرية وأعمدة يومية مع تصدير PDF',
        'تخصيص فئات المصروفات ومصادر الدخل والعملة وبداية الشهر المالي',
        'قفل التطبيق بالبصمة أو رمز PIN، ثيمات متعددة، تذكيرات يومية، ودعم العربية RTL'
      ]
    },
    tech: ['Flutter', 'Riverpod', 'GoRouter', 'Drift / SQLite', 'Hive', 'fl_chart', 'PDF'],
    images: [
      'assets/mockups/masrofi/01_dashboard.jpg',
      'assets/mockups/masrofi/02_budget.jpg',
      'assets/mockups/masrofi/03_reports.jpg',
      'assets/mockups/masrofi/04_monthly_overview.jpg',
      'assets/mockups/masrofi/05_categories.jpg',
      'assets/mockups/masrofi/06_income.jpg',
      'assets/mockups/masrofi/en_screen_01.jpg',
      'assets/mockups/masrofi/en_screen_02.jpg'
    ],
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=com.masroof.masroof'
    }
  },
  {
    id: 'crowd',
    category: 'freelance',
    title: { en: 'CROWD – Social Events & Meetups', ar: 'CROWD – الفعاليات والتجمعات الاجتماعية' },
    badge: { en: 'Play & App Store', ar: 'Play & App Store' },
    tagline: {
      en: 'Discover and host real-world events, hikes, car meets, workshops, and local gatherings in under 60 seconds.',
      ar: 'اكتشف وأنشئ فعاليات وتجمعات واقعية ورحلات وورش عمل في أقل من 60 ثانية.'
    },
    overview: {
      en: 'CROWD connects communities around live experiences created by real people—supporting event discovery, instant joining, pre-event group chat, QR check-in tickets, and free or paid crowd hosting.',
      ar: 'يربط CROWD المستخدمين بتجارب وفعاليات حقيقية من إنشاء المجتمع، مع الانضمام بضغطة واحدة، محادثات جماعية قبل الحدث، تذاكر QR للدخول، وإمكانية استضافة فعاليات مجانية أو مدفوعة.'
    },
    features: {
      en: [
        'Discover nearby events, hikes, food pop-ups, car meets, chillouts & workshops',
        'Create and publish a crowd in under 60 seconds with photos, map location & pricing',
        'One-tap join, attendee lists, live event chat & QR code ticket check-in',
        'Clean Architecture with Google Maps, In-App Purchases & Deep Linking'
      ],
      ar: [
        'استكشاف الفعاليات القريبة والرحلات وتجمعات السيارات وورش العمل',
        'إنشاء ونشر فعالية في أقل من 60 ثانية مع الصور والموقع والتسعير',
        'انضمام فوري، قائمة المشاركين، محادثة مباشرة، وتسجيل دخول عبر QR',
        'بنية Clean Architecture مع Google Maps وعمليات الشراء داخل التطبيق و Deep Linking'
      ]
    },
    tech: ['Flutter', 'Clean Architecture', 'Google Maps', 'In-App Purchases', 'Deep Linking'],
    images: ['assets/mockups/crowd/crowd-mockup.png'],
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=app.crowdconnect.mobile',
      appStore: 'https://apps.apple.com/us/app/crowd-it/id6744465732'
    }
  },
  {
    id: 'juzur-hr',
    category: 'company',
    title: { en: 'Juzur HR – SaaS HR System', ar: 'جذور HR – نظام الموارد البشرية السحابي' },
    badge: { en: 'Company · Play & App Store', ar: 'شركة · Play & App Store' },
    tagline: {
      en: 'Cloud-based multi-tenant HR platform for daily attendance, leave requests, expense claims, and team chat.',
      ar: 'منصة موارد بشرية سحابية للشركات لتسجيل الحضور، طلبات الإجازات، مطالبات المصروفات، والدردشة الداخلية.'
    },
    overview: {
      en: 'Juzur HR empowers organizations with isolated company workspaces where employees can check in/out, submit leave and expense requests, review attendance logs, and communicate via built-in chat.',
      ar: 'يمكّن تطبيق جذور HR الشركات من إدارة شؤون الموظفين بمساحات عمل مستقلة؛ حيث يتيح تسجيل الحضور والانصراف، تقديم الإجازات والمصروفات، ومتابعة السجلات والتواصل الفوري.'
    },
    features: {
      en: [
        'Daily check-in / check-out attendance tracking and full attendance history',
        'Streamlined leave request submissions with date ranges and approval tracking',
        'Direct mobile expense claim filing and management',
        'Built-in internal colleague chat and multi-company workspace isolation'
      ],
      ar: [
        'تسجيل الحضور والانصراف اليومي واستعراض السجل الكامل',
        'تقديم طلبات الإجازات بسهولة ومتابعة حالة الموافقة',
        'رفع وإدارة مطالبات المصروفات مباشرة من الهاتف',
        'دردشة داخلية آمنة بين الزملاء وعزل كامل لبيانات كل شركة'
      ]
    },
    tech: ['Flutter', 'Dart', 'REST APIs', 'Firebase', 'Arabic RTL'],
    images: ['assets/mockups/juzur/juzur-mockup.png'],
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=com.juzurHR.juzur',
      appStore: 'https://apps.apple.com/us/app/juzur-hr/id6749374185'
    }
  },
  {
    id: 'hagar',
    category: 'company',
    title: { en: "Ha'gar – Smart Car Rental", ar: 'هجر – منصة تأجير السيارات الذكية' },
    badge: { en: 'Company · Dual Apps', ar: 'شركة · تطبيقان' },
    tagline: {
      en: 'Car rental marketplace with dedicated Renter & Car Owner apps, bilingual UI, and integrated payments.',
      ar: 'سوق لتأجير السيارات يضم تطبيقاً للمستأجر وتطبيقاً للمالك مع واجهة ثنائية اللغة ومدفوعات مدمجة.'
    },
    overview: {
      en: "Built both the client (renter) and provider (car owner) apps for Ha'gar, enabling users to browse, filter, compare, and book vehicles by exact date and time with Arabic/English support and guest mode.",
      ar: 'تم بناء تطبيقي العميل ومزود الخدمة (مالك السيارة) لمنصة هجر، مما يتيح تصفح السيارات ومقارنتها وحجزها بالتاريخ والوقت الدقيق مع دعم العربية والإنجليزية ووضع الزائر.'
    },
    features: {
      en: [
        'Browse and compare cars by date, time duration, specs, and pricing',
        'Booking flow with payment history, coupons, and guest mode browsing',
        'Dedicated provider app for car owners to manage listings and bookings',
        'Bilingual English & Arabic support with dark/light theme options'
      ],
      ar: [
        'تصفح ومقارنة السيارات حسب التاريخ والمدة والمواصفات والأسعار',
        'إتمام الحجز مع سجل المدفوعات وكوبونات الخصم ووضع الزائر',
        'تطبيق مستقل لملاك السيارات لإدارة المركبات والحجوزات',
        'دعم كامل للعربية والإنجليزية مع الوضع الليلي والنهاري'
      ]
    },
    tech: ['Flutter', 'Dart', 'Payment Gateways', 'REST APIs', 'Bilingual RTL/LTR'],
    images: ['assets/mockups/hagar/hagar-mockup.png'],
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=com.h2gr.h2grUser',
      appStore: 'https://apps.apple.com/us/app/hagar-car-rental/id6753946493'
    }
  },
  {
    id: 'bricks-ball',
    category: 'personal',
    title: { en: 'Bricks Ball – Arcade Game', ar: 'Bricks Ball – لعبة أركيد' },
    badge: { en: 'Flutter + Flame', ar: 'Flutter + Flame' },
    tagline: {
      en: '10-level arcade brick-breaker game with combos, 5 power-ups, particle effects, and local progression.',
      ar: 'لعبة أركيد من 10 مراحل مبنية بـ Flutter و Flame مع مضاعفات النقاط و5 قدرات مساعدة ومؤثرات بصرية.'
    },
    overview: {
      en: 'Bricks Ball pairs a Flame-powered real-time physics game loop with Flutter menus, level selection, and settings. Features 3-hit brick types, combo score popups, screen shake, and AdMob rewarded revives.',
      ar: 'تجمع لعبة Bricks Ball بين محرك Flame الفيزيائي في الوقت الفعلي وواجهات Flutter للقوائم والمراحل والإعدادات، مع حفظ النجوم وأعلى النتائج وإعلانات AdMob.'
    },
    features: {
      en: [
        '10 unlockable levels with 1-hit, 2-hit, and 3-hit brick layouts',
        '5 power-ups: wide paddle, slow ball, extra life, multi-ball & fireball',
        'Persistent stars, per-level best scores, global high score & reduced-motion toggle',
        'Particle effects, AudioPools sound effects & Google Mobile Ads integration'
      ],
      ar: [
        '10 مراحل قابلة للفتح بتصاميم طوب متعددة الصلابة (1 إلى 3 ضربات)',
        '5 قدرات إضافية: توسيع المضرب، إبطاء الكرة، حياة إضافية، تعدد الكرات، والكرة النارية',
        'حفظ التقدم والنجوم وأعلى النقاط محلياً مع خيار تقليل الحركة',
        'مؤثرات جزيئية وصوتية عبر AudioPools ودمج Google Mobile Ads'
      ]
    },
    tech: ['Flutter', 'Flame Engine', 'Provider', 'SharedPreferences', 'AdMob', 'AudioPools'],
    images: [],
    mockupStatus: 'pending',
    placeholderType: 'bricks',
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=com.ahmad.bricksball'
    }
  },
  {
    id: 'record-attendance',
    category: 'personal',
    title: { en: 'Record Your Attendance', ar: 'سجل حضورك – متابعة الدوام والمهام' },
    badge: { en: 'Open Source', ar: 'مفتوح المصدر' },
    tagline: {
      en: 'Local-first workday attendance & daily task tracker with lateness calculation and native reminders.',
      ar: 'تطبيق محلي لتسجيل الحضور والانصراف وحساب دقائق التأخير وتنظيم المهام اليومية مع تنبيهات أصلية.'
    },
    overview: {
      en: 'A bilingual Flutter productivity app for logging check-in/check-out times, calculating late minutes and working hours, managing weekly rest days and vacations, and organizing daily notes and tasks.',
      ar: 'تطبيق إنتاجية ثنائي اللغة لتسجيل أوقات الحضور والانصراف، حساب دقائق التأخير وساعات العمل، إدارة الإجازات الأسبوعية والسنوية، وتدوين الملاحظات والمهام اليومية.'
    },
    features: {
      en: [
        'Configurable work schedule with automatic lateness & working-time calculations',
        'Calendar-style monthly attendance history with weekly rest days & vacation support',
        'Per-day notes and task lists with add, complete, and delete actions',
        'Native Kotlin (Android) & Swift (iOS) platform channels for scheduled reminders'
      ],
      ar: [
        'إعداد جدول العمل مع حساب تلقائي للتأخير وساعات العمل الفعلية',
        'سجل شهري بنمط التقويم يدعم أيام الراحة الأسبوعية والإجازات الفردية',
        'ملاحظات وقائمة مهام لكل يوم مع الإضافة والإكمال والحذف',
        'قنوات أصلية Kotlin و Swift لجدولة الإشعارات والتنبيهات'
      ]
    },
    tech: ['Flutter', 'Riverpod', 'SQLite (sqflite)', 'Kotlin & Swift Channels', 'Arabic RTL'],
    images: [],
    mockupStatus: 'pending',
    placeholderType: 'attendance',
    links: {
      github: 'https://github.com/Ahmed2120/record-attendance'
    }
  }
];
