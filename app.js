/**
 * استثمر في شمال الباطنة | Invest in North Al Batinah
 * Shared Interactive Engine (Bilingual AR/EN, 4 Pages, Dual Browse, Wizard, Live Tracker)
 */

(function () {
  const STORAGE_KEYS = {
    LANG: "inb_lang",
    APPS: "inb_applications_v1",
    CUSTOM_ZONES: "inb_custom_zones_v1"
  };

  /* ----------------------------------------------------------
     Bilingual Dictionary (AR / EN)
     ---------------------------------------------------------- */
  const I18N = {
    ar: {
      brandAr: "استثمر في شمال الباطنة",
      brandEn: "Invest in North Al Batinah",
      navHome: "المزايا والجاهزية",
      navIndicators: "مؤشرات للاستثمار",
      navZones: "الوجهات والقطاعات",
      navOmani: "المستثمر العُماني",
      navCustom: "طلب خاص والمتابعة",
      trackerBadge: "طلباتي",
      langBtn: "English",

      /* Page 1: Home / Advantages */
      hEyebrow: "بوابة الاستثمار الرسمية لمحافظة شمال الباطنة • رؤية عُمان 2040",
      hTitle: "استثمر في <span>شمال الباطنة</span> — مركز الصناعة واللوجستيات في عُمان",
      hDesc: "منظومة اقتصادية متكاملة تضم ميناء صحار والمنطقة الحرة، مدينة صحار الصناعية، 3 موانئ بحرية، مطار صحار، سكة حديد حفيت، وأكثر من 88 فرصة استثمارية نوعية عبر الولايات الست.",
      hCta1: "استكشف الولايات والفرص",
      hCta2: "تقديم طلب استثمار خاص",
      hM1Label: "استثمارات ميناء صحار والمنطقة الحرة",
      hM2Label: "إجمالي السكان (الأولى بالعُمانيين: 591 ألف)",
      hM3Label: "من إجمالي التبادل التجاري في سلطنة عُمان",
      hM4Label: "حزمة الفرص الصناعية (43 فرصة)",

      advKicker: "لماذا محافظة شمال الباطنة؟",
      advTitle: "المزايا النسبية في شمال الباطنة",
      advSub: "أرقام ومؤشرات رسمية تجعل شمال الباطنة الوجهة الأكثر تنافسية للاستثمار الصناعي، اللوجستي، الزراعي، والسياحي في المنطقة.",

      /* Indicators Page */
      indEyebrow: "مؤشرات الاستثمار والتنمية 2026 • محافظة شمال الباطنة",
      indTitle: "<span>مؤشرات للاستثمار</span> والنمو التنموي في شمال الباطنة",
      indDesc: "بيانات ومؤشرات رسمية حديثة لعام 2026 تعكس زخم الاستثمار التراكمي، نمو التوظيف، إشغال الفنادق، تمكين المؤسسات الصغيرة والمتوسطة، والمشاريع التنموية والمستقبلية بالمحافظة.",
      indInvKicker: "أرقام الاستثمار التراكمي والجديد",
      indInvTitle: "مؤشرات الاستثمار الرئيسية والمشاريع بإشراف المحافظة",
      indGrowthKicker: "الأثر الاقتصادي والمجتمعي (2026)",
      indGrowthTitle: "فرص العمل، السياحة والتراث، والمؤسسات الصغيرة والمتوسطة",
      indDevKicker: "منظومة البنية الأساسية والتنمية",
      indDevTitle: "المشاريع التنموية الكبرى في محافظة شمال الباطنة",
      indAllCat: "جميع المشاريع",
      indCatEcon: "المشاريع الاقتصادية واللوجستية",
      indCatInfra: "الطرق والجسور والسدود",
      indCatSocial: "الصحة والتعليم وجودة الحياة",
      indAchKicker: "التميز والمستقبل",
      indAchTitle: "الإنجازات النوعية وآفاق التنمية المستقبلية والحوكمة التشاركية",

      logKicker: "بنية تحتية عالمية المستوى",
      logTitle: "الجاهزية اللوجستية المتكاملة (سككي • بحري • جوي • بري)",
      logSub: "اضغط على أي محور لاستعراض تفاصيل وأرقام الربط اللوجستي لمحافظة شمال الباطنة:",

      borderTitle: "المنافذ الحدودية مع دولة الإمارات العربية المتحدة",
      borderSub: "حركة تجارية ضخمة تعزز التصدير وإعادة التصدير نحو الأسواق الخليجية:",
      anchorsTitle: "بيئة الحوافز التنافسية والمصانع الكبرى القائمة",
      anchorsSub: "حوافز صحار وشمال الباطنة مع توفر سلاسل الإمداد والمواد الخام محليًا:",

      /* Page 2: Destinations & Sectors */
      p2HeroEyebrow: "6 وجهات استثمارية كبرى • 6 قطاعات واعدة • 6 ولايات",
      p2HeroTitle: "استكشف <span>الوجهات والفرص القطاعية</span> في شمال الباطنة",
      p2HeroDesc: "تصفح الفرص الحقيقية حسب الوجهة (ميناء صحار، صحار الصناعية، السويق، صحار المستقبلية، صحم الزراعية، مطار صحار) أو حسب القطاع الاستثماري وتقدّم بطلبك مباشرة.",
      modeByZone: "التصفح حسب الوجهة (6 وجهات)",
      modeBySector: "التصفح حسب القطاع (6 قطاعات)",
      zonesKicker: "الوجهات الاستثمارية في شمال الباطنة",
      zonesTitle: "اختر الوجهة أو القطاع لاستعراض الفرص المتاحة",
      zonesSub: "تشمل الفرص الرسمية من كتيب منتدى صحار للاستثمار 2026، وزارة التجارة والصناعة، ومشاريع محافظة شمال الباطنة.",
      addZoneTitle: "أضف وجهة / منطقة جديدة",
      addZoneDesc: "بنية مرنة تتيح لك إضافة أي منطقة أو مشروع جديد في شمال الباطنة فورًا",
      oppsAvailable: "فرص",
      allSectors: "جميع القطاعات",
      allDestinations: "جميع الوجهات",
      searchPlaceholder: "ابحث باسم الفرصة، القطاع، أو الولاية (صحار، شناص، صحم...)...",
      applyBtn: "اطلب هذه الفرصة",
      capitalLabel: "التكلفة / النوع",
      areaLabel: "مساحة الأرض / الموقع",
      roiLabel: "العائد / الميزة",
      extraLabel: "الشريك / التفاصيل",
      featuredTag: "فرصة مميزة",
      openTag: "متاحة الآن",
      noResults: "لا توجد فرص مطابقة لبحثك حاليًا. يمكنك تقديم طلب استثمار خاص وسنخصص لك الأنسب في شمال الباطنة!",
      ctaBannerTitle: "هل لديك فكرة مشروع خاص في شمال الباطنة؟",
      ctaBannerDesc: "قدّم «طلب استثمار خاص» واكتب تفاصيل شركتك والقطاع والمساحة المطلوبة، وسيرشّح لك المستشار الذكي الوجهة الأنسب بين صحار والسويق وصحم ولوى وشناص والخابورة.",
      ctaBannerBtn: "تقديم طلب خاص الآن",

      /* Modal Apply */
      modalApplyTitle: "التقديم على الفرصة الاستثمارية",
      modalApplySub: "أدخل بيانات شركتك وسيتواصل معك فريق «استثمر في شمال الباطنة» خلال 48 ساعة عمل.",
      fCompany: "اسم الشركة / المؤسسة",
      fCountry: "دولة المقر الرئيسي",
      fContact: "اسم المسؤول / مقدم الطلب",
      fEmail: "البريد الإلكتروني الرسمي",
      fPhone: "رقم الهاتف / واتساب",
      fCapital: "حجم الاستثمار المستهدف",
      fTimeline: "الجدول الزمني المتوقع للبدء",
      fNotes: "نبذة عن الشركة أو متطلبات إضافية",
      submitAppBtn: "إرسال الطلب الاستثماري",
      receiptTitle: "تم استلام طلبك بنجاح!",
      receiptDesc: "تم تسجيل طلبك في بوابة «استثمر في شمال الباطنة» وإحالته للفريق المختص. احتفظ برقم المرجع:",
      trackNowBtn: "متابعة طلبي الآن",
      closeBtn: "إغلاق",

      /* Modal Add Zone */
      modalZoneTitle: "إضافة وجهة استثمارية جديدة بشمال الباطنة",
      modalZoneSub: "توضح هذه الميزة قابلية توسّع المنصة بإضافة مشاريع أو مدن اقتصادية جديدة لحظيًا.",
      fZoneNameAr: "اسم الوجهة (بالعربية)",
      fZoneNameEn: "اسم الوجهة (بالإنجليزية)",
      fZoneTagAr: "وصف مختصر للوجهة",
      fZoneIncentive: "أبرز ميزة استثمارية",
      fZoneOppTitle: "عنوان أول فرصة استثمارية مقترحة",
      fZoneOppCap: "التكلفة أو المساحة التقديرية",
      saveZoneBtn: "حفظ وإضافة الوجهة فورًا",

      /* Page 3: Omani Investors */
      omEyebrow: "مخصص للمواطنين ورواد الأعمال والشركات العُمانية في شمال الباطنة",
      omTitle: "بوابة <span>المستثمر العُماني</span> والشراكات الوطنية",
      omDesc: "فرص حقيقية مدروسة برؤوس أموال مرنة في صحار وشناص ولوى وصحم والخابورة والسويق، مرتبطة ببنك التنمية العُماني، ريادة، غرفة شمال الباطنة، وبرنامج الشراكة مع المستثمر الأجنبي.",
      omCta1: "تصفح فرص المستثمر العُماني",
      omCta2: "سجّل كشريك عُماني استراتيجي",
      omM1Label: "تمويل ميسّر للمشاريع المؤهلة",
      omM2Label: "مخصصات مناقصات لبطاقة ريادة",
      omM3Label: "متوسط عائد المصانع الصغيرة بصحار",
      omM4Label: "أولوية التوريد مع شركات صحار الكبرى",
      programsKicker: "منظومة التمكين والدعم",
      programsTitle: "حوافز وبرامج دعم حصرية للمستثمر العُماني",
      programsSub: "نربط طلبك الاستثماري مباشرة بجهات التمويل والتمكين في محافظة شمال الباطنة وسلطنة عُمان.",
      omaniOppsKicker: "فرص حقيقية برؤوس أموال مرنة",
      omaniOppsTitle: "فرص مختارة للمستثمرين ورواد الأعمال العُمانيين",
      omaniOppsSub: "تشمل المصانع الصغيرة عالية العائد بمدينة صحار الصناعية، ومقاهي ومطاعم الواجهة البحرية بشناص، ومشاريع الدرة بالخابورة وممشى الطيب بلوى.",
      supportLabel: "الدعم والموقع",
      programLabel: "البرنامج المؤهل",
      jvKicker: "ميزة تنافسية • Joint Venture Matchmaking",
      jvTitle: "سجّل كـ «شريك عُماني استراتيجي» للمستثمرين الدوليين في شمال الباطنة",
      jvDesc: "الشركات العالمية الداخلة إلى ميناء صحار ومدينة صحار الصناعية والمشاريع السياحية تبحث عن شريك عُماني موثوق يمتلك رأس مال أو أرضًا أو خبرة سوقية. سجّل بياناتك بسرية تامة.",
      jvBullet1: "دخول مباشر في شراكات صناعية ولوجستية وسياحية وعقارية عالية العائد.",
      jvBullet2: "نقل تقنية وخبرة عالمية مع أولوية عقود القيمة المحلية المضافة (ICV).",
      jvBullet3: "دعم وتنسيق عبر مركز أعمال غرفة تجارة وصناعة عُمان بشمال الباطنة.",
      jvBullet4: "أفضلية لحاملي بطاقة ريادة الأعمال في الأراضي والتمويل.",
      jvFormTitle: "نموذج تسجيل مستثمر / شريك عُماني",
      fOmaniName: "الاسم الكامل / اسم الشركة العُمانية",
      fCrNumber: "رقم السجل التجاري (أو الرقم المدني)",
      fRiyada: "أمتلك بطاقة ريادة الأعمال (دعم وامتيازات إضافية)",
      fContribute: "نوع المساهمة التي ترغب بتقديمها",
      fBudgetOmani: "القدرة الاستثمارية المتاحة",
      fSectorPref: "القطاع المفضل للاستثمار أو الشراكة",
      submitPartnerBtn: "اعتماد التسجيل في شبكة الشركاء العُمانيين",

      /* Page 4: Custom Request & Tracker */
      cEyebrow: "خدمة التفصيل الاستثماري • Tailor-Made Investment",
      cTitle: "تقديم <span>طلب استثمار خاص</span> ومتابعة حالة الطلبات",
      cDesc: "هل ترغب بإطلاق مشروع خاص بك في محافظة شمال الباطنة؟ أدخل بيانات شركتك واحتياجاتك وسيرشّح لك المستشار الذكي الوجهة الأنسب فورًا.",
      wizStep1: "1. بيانات الشركة",
      wizStep2: "2. تفاصيل المشروع",
      wizStep3: "3. المرافق والمراجعة",
      wizNext: "الخطوة التالية",
      wizPrev: "السابق",
      wizSubmit: "إرسال الطلب الاستثماري الخاص",
      recTitle: "المستشار الذكي لوجهات شمال الباطنة",
      recSub: "يتحدث تلقائيًا بناءً على القطاع الذي تختاره في النموذج:",
      trackerKicker: "شفافية وسرعة متابعة",
      trackerTitle: "متابعة طلباتك الاستثمارية مباشرة",
      trackerSub: "كل طلب تقدمه عبر أي وجهة أو عبر بوابة المستثمر العُماني أو الطلب الخاص يظهر هنا فورًا برقم مرجعي.",
      trackerSearchPlaceholder: "ابحث برقم المرجع (مثال: INB-2026-4108) أو اسم الشركة...",
      stage1: "1. تم الاستلام",
      stage2: "2. المراجعة الأولية",
      stage3: "3. التنسيق مع الجهة",
      stage4: "4. الموافقة المبدئية",

      footerCopy: "© 2026 استثمر في شمال الباطنة | Invest in North Al Batinah — بالتكامل مع رؤية عُمان 2040 • مركز أعمال شمال الباطنة: +968 9389 0453 | business.nb@omanchamber.om"
    },
    en: {
      brandAr: "Invest in North Al Batinah",
      brandEn: "استثمر في شمال الباطنة",
      navHome: "Advantages & Logistics",
      navIndicators: "Investment Indicators",
      navZones: "Destinations & Sectors",
      navOmani: "Omani Investors",
      navCustom: "Custom Request & Tracker",
      trackerBadge: "My Requests",
      langBtn: "عربي",

      hEyebrow: "Official Investment Gateway for North Al Batinah • Oman Vision 2040",
      hTitle: "Invest in <span>North Al Batinah</span> — Oman's Industrial & Logistics Hub",
      hDesc: "An integrated economic powerhouse featuring SOHAR Port & Freezone, Sohar Industrial City, 3 seaports, Sohar Airport, Hafeet Rail, and 88+ real opportunities across 6 wilayats.",
      hCta1: "Explore Wilayats & Opportunities",
      hCta2: "Submit Custom Request",
      hM1Label: "SOHAR Port & Freezone Investments",
      hM2Label: "Total Population (#1 in Omanis: 591K)",
      hM3Label: "of Total Trade Volume in Oman",
      hM4Label: "Industrial Deal Package (43 Deals)",

      advKicker: "Why North Al Batinah?",
      advTitle: "Comparative Advantages in North Al Batinah",
      advSub: "Verified official indicators positioning North Al Batinah as a leading regional hub for industry, logistics, agriculture, real estate, and tourism.",

      indEyebrow: "2026 Investment & Development Indicators • North Al Batinah",
      indTitle: "<span>Investment Indicators</span> & Growth in North Al Batinah",
      indDesc: "Up-to-date 2026 official indicators highlighting cumulative FDI, employment growth, hotel occupancy, SME enablement, and strategic development projects across the governorate.",
      indInvKicker: "Cumulative & 2026 FDI Performance",
      indInvTitle: "Key Investment Indicators & Governorate-Supervised Projects",
      indGrowthKicker: "Economic & Social Impact (2026)",
      indGrowthTitle: "Employment, Tourism & Heritage, and SME Ecosystem",
      indDevKicker: "Infrastructure & National Projects",
      indDevTitle: "Major Development Projects in North Al Batinah",
      indAllCat: "All Projects",
      indCatEcon: "Economic & Logistics",
      indCatInfra: "Roads, Bridges & Dams",
      indCatSocial: "Health, Education & Quality of Life",
      indAchKicker: "Excellence & Future Outlook",
      indAchTitle: "Key Achievements, Future Horizons & Participatory Governance",

      logKicker: "World-Class Infrastructure",
      logTitle: "Multimodal Logistics Readiness (Rail • Sea • Air • Road)",
      logSub: "Select any transport pillar to explore official connectivity metrics:",

      borderTitle: "UAE Cross-Border Trade Gateways",
      borderSub: "High-volume overland trade driving exports and re-exports across the GCC:",
      anchorsTitle: "Competitive Incentives & Existing Mega-Anchors",
      anchorsSub: "Sohar & North Al Batinah incentives backed by local industrial feedstock:",

      p2HeroEyebrow: "6 Investment Destinations • 6 Priority Sectors • 6 Wilayats",
      p2HeroTitle: "Explore <span>Destinations & Sectoral Deals</span> in North Al Batinah",
      p2HeroDesc: "Browse real opportunities by destination (SOHAR Port, Sohar Industrial, Suwaiq, Sohar Future City, Saham Agri, Sohar Airport) or by sector and apply directly.",
      modeByZone: "Browse by Destination (6)",
      modeBySector: "Browse by Sector (6)",
      zonesKicker: "North Al Batinah Investment Map",
      zonesTitle: "Choose a Destination or Sector to Explore Deals",
      zonesSub: "Featuring verified deals from Suhar Investment Forum 2026, MOCIIP, and North Al Batinah Governorate.",
      addZoneTitle: "Add New Destination / Hub",
      addZoneDesc: "Modular design allowing instant addition of new hubs or projects",
      oppsAvailable: "Deals",
      allSectors: "All Sectors",
      allDestinations: "All Destinations",
      searchPlaceholder: "Search by deal title, sector, or wilayat (Sohar, Shinas, Saham...)...",
      applyBtn: "Request This Deal",
      capitalLabel: "Cost / Type",
      areaLabel: "Land Area / Site",
      roiLabel: "Target IRR / Edge",
      extraLabel: "Partner / Details",
      featuredTag: "Featured",
      openTag: "Open Now",
      noResults: "No matching opportunities found. Submit a Custom Request and we will match your project in North Al Batinah!",
      ctaBannerTitle: "Have a Custom Project Idea for North Al Batinah?",
      ctaBannerDesc: "Submit a Custom Investment Request with your company profile, sector, and land/utility needs—our Smart Matcher will recommend the ideal North Al Batinah hub.",
      ctaBannerBtn: "Submit Custom Request",

      modalApplyTitle: "Apply for Investment Opportunity",
      modalApplySub: "Enter your company details and our North Al Batinah investment team will contact you within 48 business hours.",
      fCompany: "Company / Organization Name",
      fCountry: "Headquarters Country",
      fContact: "Contact Person Name",
      fEmail: "Official Business Email",
      fPhone: "Phone / WhatsApp Number",
      fCapital: "Planned Investment Size",
      fTimeline: "Target Launch Timeline",
      fNotes: "Company Brief or Technical Requirements",
      submitAppBtn: "Submit Investment Application",
      receiptTitle: "Application Logged Successfully!",
      receiptDesc: "Your request has been registered in Invest in North Al Batinah. Save your tracking reference:",
      trackNowBtn: "Track My Request",
      closeBtn: "Close",

      modalZoneTitle: "Add New North Al Batinah Destination",
      modalZoneSub: "Demonstrates how easily new zones or masterplans can be published live.",
      fZoneNameAr: "Destination Name (Arabic)",
      fZoneNameEn: "Destination Name (English)",
      fZoneTagAr: "Short Description",
      fZoneIncentive: "Key Investment Advantage",
      fZoneOppTitle: "First Proposed Opportunity Title",
      fZoneOppCap: "Estimated Cost or Area",
      saveZoneBtn: "Save & Publish Destination",

      omEyebrow: "Dedicated to Omani Citizens, Entrepreneurs & SMEs in North Al Batinah",
      omTitle: "<span>Omani Investors</span> & National Partnerships Portal",
      omDesc: "Verified, accessible opportunities across Sohar, Shinas, Liwa, Saham, Al Khaburah & Al Suwaiq—linked to ODB, Riyada, OCCI North Al Batinah, and international JV matchmaking.",
      omCta1: "Browse Omani Investor Deals",
      omCta2: "Register as Strategic Partner",
      omM1Label: "Soft Financing for Eligible Deals",
      omM2Label: "Public Tender Quota (Riyada)",
      omM3Label: "Avg. IRR for Sohar SME Plants",
      omM4Label: "ICV Priority with Sohar Anchors",
      programsKicker: "National Enablement Ecosystem",
      programsTitle: "Exclusive Support & Financing for Omani Investors",
      programsSub: "Connecting your investment directly to Oman's financing and SME empowerment institutions.",
      omaniOppsKicker: "Accessible Verified Deals",
      omaniOppsTitle: "Selected Opportunities for Omani Entrepreneurs & Investors",
      omaniOppsSub: "High-IRR SME plants in Sohar Industrial City, Shinas waterfront F&B plots, Al Durrah in Al Khaburah, and Al Tayeb Walk in Liwa.",
      supportLabel: "Support & Site",
      programLabel: "Eligible Program",
      jvKicker: "Signature Feature • Joint Venture Matchmaking",
      jvTitle: "Register as an Omani Strategic Partner for Incoming Investors",
      jvDesc: "International firms entering SOHAR Port, Sohar Industrial City, and coastal tourism projects seek trusted Omani partners with capital, land, or market reach.",
      jvBullet1: "Direct entry into high-yield industrial, logistics, real estate & tourism JVs.",
      jvBullet2: "Technology transfer plus In-Country Value (ICV) procurement priority.",
      jvBullet3: "Facilitation via OCCI North Al Batinah Business Center.",
      jvBullet4: "Extra privileges for Riyada Card holders in usufruct land & soft loans.",
      jvFormTitle: "Omani Investor / Strategic Partner Registration",
      fOmaniName: "Full Name / Omani Company Name",
      fCrNumber: "Commercial Reg. (CR) or Civil ID",
      fRiyada: "I hold a Riyada SME Card (unlocks extra perks)",
      fContribute: "Contribution Type",
      fBudgetOmani: "Available Investment Capacity",
      fSectorPref: "Preferred Sector for Investment / JV",
      submitPartnerBtn: "Join Omani Strategic Partners Network",

      cEyebrow: "Tailor-Made Investment Concierge",
      cTitle: "Submit a <span>Custom Request</span> & Track Applications",
      cDesc: "Planning a bespoke venture in North Al Batinah? Share your scope and our Smart Matcher will recommend the best hub among our 6 destinations.",
      wizStep1: "1. Company Profile",
      wizStep2: "2. Project Scope",
      wizStep3: "3. Utilities & Submit",
      wizNext: "Next Step",
      wizPrev: "Previous",
      wizSubmit: "Submit Custom Investment Request",
      recTitle: "North Al Batinah Smart Destination Matcher",
      recSub: "Updates automatically based on your chosen sector:",
      trackerKicker: "Live Transparency",
      trackerTitle: "Track Your Submitted Investment Requests",
      trackerSub: "Every application submitted across all 6 destinations, Omani Investors, or Custom Requests appears here instantly.",
      trackerSearchPlaceholder: "Search by Reference ID (e.g. INB-2026-4108) or company...",
      stage1: "1. Received",
      stage2: "2. Initial Review",
      stage3: "3. Authority Coordination",
      stage4: "4. Initial Approval",

      footerCopy: "© 2026 Invest in North Al Batinah — Aligned with Oman Vision 2040 • OCCI North Al Batinah Business Center: +968 9389 0453 | business.nb@omanchamber.om"
    }
  };

  /* ----------------------------------------------------------
     State & Helpers
     ---------------------------------------------------------- */
  function getLang() {
    return localStorage.getItem(STORAGE_KEYS.LANG) || "ar";
  }

  function setLang(lang) {
    localStorage.setItem(STORAGE_KEYS.LANG, lang);
    applyLanguage();
  }

  function t(key) {
    const lang = getLang();
    return (I18N[lang] && I18N[lang][key]) || key;
  }

  function loc(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    const lang = getLang();
    return obj[lang] || obj.ar || obj.en || "";
  }

  function getZones() {
    let custom = [];
    try {
      custom = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_ZONES) || "[]");
    } catch (_) {
      custom = [];
    }
    return [...window.INB_DATA.zones, ...custom];
  }

  function addCustomZone(zoneObj) {
    let custom = [];
    try {
      custom = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_ZONES) || "[]");
    } catch (_) {
      custom = [];
    }
    custom.push(zoneObj);
    localStorage.setItem(STORAGE_KEYS.CUSTOM_ZONES, JSON.stringify(custom));
  }

  function getSectorObj(sectorId) {
    return window.INB_DATA.sectors.find((s) => s.id === sectorId) || {
      id: sectorId,
      icon: "📌",
      name: { ar: sectorId, en: sectorId }
    };
  }

  function getApplications() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.APPS) || "null");
      if (Array.isArray(saved) && saved.length > 0) return saved;
    } catch (_) {}
    localStorage.setItem(STORAGE_KEYS.APPS, JSON.stringify(window.INB_DATA.sampleApplications));
    return [...window.INB_DATA.sampleApplications];
  }

  function saveApplication(app) {
    const apps = getApplications();
    apps.unshift(app);
    localStorage.setItem(STORAGE_KEYS.APPS, JSON.stringify(apps));
    updateTrackerCount();
    return app;
  }

  function generateRef() {
    return `INB-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  }

  function showToast(message) {
    let toast = document.getElementById("oig-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "oig-toast";
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(window._inbToastTimer);
    window._inbToastTimer = setTimeout(() => toast.classList.remove("show"), 3600);
  }

  function updateTrackerCount() {
    const count = getApplications().length;
    document.querySelectorAll(".js-app-count").forEach((el) => {
      el.textContent = count;
    });
  }

  function applyLanguage() {
    const lang = getLang();
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (I18N[lang][key] !== undefined) el.innerHTML = I18N[lang][key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (I18N[lang][key] !== undefined) el.setAttribute("placeholder", I18N[lang][key]);
    });

    if (typeof window._inbRenderPage === "function") window._inbRenderPage();
  }

  function initSharedChrome() {
    const langBtn = document.getElementById("lang-toggle-btn");
    if (langBtn) langBtn.addEventListener("click", () => setLang(getLang() === "ar" ? "en" : "ar"));

    const mobileBtn = document.getElementById("mobile-menu-btn");
    const navLinks = document.getElementById("oig-nav-links");
    if (mobileBtn && navLinks) {
      mobileBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
    }
    updateTrackerCount();
  }

  /* ----------------------------------------------------------
     Shared Opportunity Application Modal
     ---------------------------------------------------------- */
  function openOpportunityModal(ctx) {
    const backdrop = document.getElementById("apply-modal-backdrop");
    if (!backdrop) return;
    const formWrap = document.getElementById("apply-form-wrap");
    const receiptWrap = document.getElementById("apply-receipt-wrap");
    const summaryEl = document.getElementById("selected-opp-summary");
    const form = document.getElementById("opportunity-apply-form");

    formWrap.style.display = "block";
    receiptWrap.style.display = "none";
    form.reset();

    form.dataset.oppTitleAr = ctx.titleAr;
    form.dataset.oppTitleEn = ctx.titleEn;
    form.dataset.zoneAr = ctx.zoneAr;
    form.dataset.zoneEn = ctx.zoneEn;
    form.dataset.investorType = ctx.investorType || "international";

    summaryEl.innerHTML = `
      <div>
        <div style="font-size:0.78rem;font-weight:800;color:var(--accent-gold);margin-bottom:2px;">
          ${getLang() === "ar" ? ctx.zoneAr : ctx.zoneEn}
        </div>
        <div style="font-size:0.96rem;font-weight:800;color:var(--primary);">
          ${getLang() === "ar" ? ctx.titleAr : ctx.titleEn}
        </div>
      </div>
      <span class="chip chip--gold">${ctx.capital}</span>
    `;
    backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) {
      el.classList.remove("open");
      document.body.style.overflow = "";
    }
  }

  function bindOpportunityModal() {
    const backdrop = document.getElementById("apply-modal-backdrop");
    if (!backdrop) return;
    backdrop.querySelectorAll(".js-close-apply").forEach((btn) =>
      btn.addEventListener("click", () => closeModal("apply-modal-backdrop"))
    );
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal("apply-modal-backdrop");
    });

    const form = document.getElementById("opportunity-apply-form");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const ref = generateRef();
      saveApplication({
        ref,
        type: form.dataset.investorType === "omani" ? "omani-opportunity" : "opportunity",
        zoneName: { ar: form.dataset.zoneAr, en: form.dataset.zoneEn },
        title: { ar: form.dataset.oppTitleAr, en: form.dataset.oppTitleEn },
        company: fd.get("company"),
        investorType: form.dataset.investorType,
        budget: fd.get("capital"),
        date: new Date().toISOString().slice(0, 10),
        stage: 1
      });
      document.getElementById("apply-form-wrap").style.display = "none";
      document.getElementById("apply-receipt-wrap").style.display = "block";
      document.getElementById("receipt-ref-code").textContent = ref;
      showToast(getLang() === "ar" ? `تم تسجيل الطلب بنجاح (${ref})` : `Application logged (${ref})`);
    });
  }

  /* ----------------------------------------------------------
     PAGE 1: Home — Advantages & Logistics Readiness (index.html)
     ---------------------------------------------------------- */
  function initHomePage() {
    let activeLogId = "rail";
    const advGrid = document.getElementById("advantages-grid");
    const logTabs = document.getElementById("logistics-tabs");
    const logPanel = document.getElementById("logistics-panel");
    const destPreview = document.getElementById("home-destinations-preview");

    function render() {
      // 1. Render Comparative Advantages (with subtle clean thumbnail photos)
      advGrid.innerHTML = window.INB_DATA.advantages
        .map(
          (a) => `
        <article class="adv-card">
          ${a.image ? `<img src="${a.image}" alt="${loc(a.title)}" class="adv-thumb" loading="lazy" />` : ""}
          <div class="adv-top">
            <span class="adv-num">${a.num}</span>
            <span class="adv-icon">${a.icon}</span>
          </div>
          <h3>${loc(a.title)}</h3>
          <p>${loc(a.desc)}</p>
          <div class="adv-stat">✦ ${loc(a.stat)}</div>
        </article>
      `
        )
        .join("");

      // 2. Render Logistics Tabs & Panel
      const pillars = window.INB_DATA.logisticsPillars;
      const activePillar = pillars.find((p) => p.id === activeLogId) || pillars[0];
      logTabs.innerHTML = pillars
        .map(
          (p) => `
        <button type="button" class="logistics-tab ${p.id === activePillar.id ? "active" : ""}" data-log="${p.id}">
          ${p.icon} ${loc(p.tab)}
        </button>
      `
        )
        .join("");

      logTabs.querySelectorAll("[data-log]").forEach((btn) =>
        btn.addEventListener("click", () => {
          activeLogId = btn.dataset.log;
          render();
        })
      );

      const bullets = loc(activePillar.bullets) || [];
      logPanel.innerHTML = `
        <div>
          <span class="zone-spotlight-badge">${activePillar.icon} ${loc(activePillar.tab)}</span>
          <h3 style="font-size:1.35rem;font-weight:800;color:var(--primary);margin-bottom:8px;">${loc(activePillar.title)}</h3>
          <p style="color:var(--text-secondary);font-size:0.93rem;">${loc(activePillar.desc)}</p>
          <ul class="logistics-bullets">
            ${bullets.map((b) => `<li><span class="check-badge">✓</span><span>${b}</span></li>`).join("")}
          </ul>
        </div>
        <div class="zone-spotlight-stats">
          ${activePillar.stats
            .map(
              (st) => `
            <div class="mini-stat">
              <strong>${st.value}</strong>
              <span>${loc(st.label)}</span>
            </div>
          `
            )
            .join("")}
        </div>
      `;

      // 3. Render 6 Destinations Quick Jump Cards
      if (destPreview) {
        destPreview.innerHTML = getZones()
          .map(
            (z) => `
          <a href="destinations.html?zone=${z.id}" class="zone-tab-card">
            <div class="zone-card-top">
              <div class="zone-icon-badge">${z.icon}</div>
              <span class="zone-opp-count">${z.opportunities.length} ${t("oppsAvailable")}</span>
            </div>
            <div class="zone-card-title">${loc(z.name)}</div>
            <div class="zone-card-tagline">${loc(z.tagline)}</div>
          </a>
        `
          )
          .join("");
      }
    }

    window._inbRenderPage = render;
  }

  /* ----------------------------------------------------------
     PAGE: Investment Indicators (indicators.html)
     ---------------------------------------------------------- */
  function initIndicatorsPage() {
    let activeCat = "all";
    const kpiGrid = document.getElementById("ind-kpi-grid");
    const govProjList = document.getElementById("ind-gov-projects");
    const devFilterBar = document.getElementById("ind-dev-filters");
    const devGrid = document.getElementById("ind-dev-grid");
    const achGrid = document.getElementById("ind-ach-grid");
    const horizonsWrap = document.getElementById("ind-horizons-wrap");
    const govWrap = document.getElementById("ind-governance-wrap");

    function render() {
      const ind = window.INB_DATA.indicators;

      if (kpiGrid) {
        kpiGrid.innerHTML = ind.investmentKpis
          .map(
            (k) => `
          <div class="ind-kpi-card ${k.accent}">
            <div class="ind-kpi-val">${loc(k.val)}</div>
            <div class="ind-kpi-sub">${loc(k.sub)}</div>
            <h3 style="font-size:1.02rem;font-weight:800;color:var(--text-main);margin-top:4px;">${loc(k.title)}</h3>
            <p class="ind-kpi-desc">${loc(k.desc)}</p>
          </div>
        `
          )
          .join("");
      }

      if (govProjList) {
        govProjList.innerHTML = ind.governorateProjects
          .map(
            (p) => `
          <div class="ind-project-pill">
            <span class="check-badge">✓</span>
            <span style="font-weight:700;font-size:0.9rem;color:var(--text-main);">${loc(p)}</span>
          </div>
        `
          )
          .join("");
      }

      if (devFilterBar) {
        const cats = [
          { id: "all", key: "indAllCat" },
          { id: "economic", key: "indCatEcon" },
          { id: "infra", key: "indCatInfra" },
          { id: "social", key: "indCatSocial" }
        ];
        devFilterBar.innerHTML = cats
          .map(
            (c) =>
              `<button type="button" class="filter-pill ${activeCat === c.id ? "active" : ""}" data-cat="${c.id}">${t(c.key)}</button>`
          )
          .join("");

        devFilterBar.querySelectorAll("[data-cat]").forEach((btn) =>
          btn.addEventListener("click", () => {
            activeCat = btn.dataset.cat;
            render();
          })
        );
      }

      if (devGrid) {
        const filtered = ind.devProjects.filter((p) => activeCat === "all" || p.cat === activeCat);
        devGrid.innerHTML = filtered
          .map(
            (p) => `
          <div class="ind-project-pill">
            <span class="check-badge">✦</span>
            <div>
              <div style="font-weight:800;font-size:0.94rem;color:var(--primary);">${loc(p.title)}</div>
              <div style="font-size:0.83rem;color:var(--text-secondary);margin-top:2px;">${loc(p.note)}</div>
            </div>
          </div>
        `
          )
          .join("");
      }

      if (achGrid) {
        achGrid.innerHTML = ind.achievements
          .map(
            (a) => `
          <div class="ind-project-pill">
            <span style="font-size:1.35rem;line-height:1;">${a.icon}</span>
            <span style="font-weight:800;font-size:0.91rem;color:var(--primary);">${loc(a.title)}</span>
          </div>
        `
          )
          .join("");
      }

      if (horizonsWrap) {
        horizonsWrap.innerHTML = ind.futureHorizons
          .map((h) => `<span class="chip chip--gold">📍 ${loc(h)}</span>`)
          .join("");
      }

      if (govWrap) {
        govWrap.innerHTML = ind.governance
          .map((g) => `<span class="chip chip--success">✓ ${loc(g)}</span>`)
          .join("");
      }
    }

    window._inbRenderPage = render;
  }

  /* ----------------------------------------------------------
     PAGE 2: 6 Destinations & 6 Sectors (destinations.html)
     ---------------------------------------------------------- */
  function initZonesPage() {
    const params = new URLSearchParams(window.location.search);
    let browseMode = params.get("sector") ? "sector" : "zone";
    let activeZoneId = params.get("zone") || "sohar-port";
    let activeSector = params.get("sector") || "all";
    let searchQuery = "";

    const btnModeZone = document.getElementById("mode-zone-btn");
    const btnModeSector = document.getElementById("mode-sector-btn");
    const zoneModeWrap = document.getElementById("zone-mode-wrap");
    const sectorModeWrap = document.getElementById("sector-mode-wrap");
    const zonesGrid = document.getElementById("zones-selector-grid");
    const sectorsGrid = document.getElementById("sectors-selector-grid");
    const spotlightEl = document.getElementById("zone-spotlight");
    const filterPillsEl = document.getElementById("sector-filter-pills");
    const oppsGrid = document.getElementById("opportunities-grid");
    const searchInput = document.getElementById("opp-search-input");

    function setMode(mode) {
      browseMode = mode;
      if (mode === "sector" && activeSector === "all") activeSector = "manufacturing";
      if (mode === "zone") activeSector = "all";
      render();
    }

    btnModeZone.addEventListener("click", () => setMode("zone"));
    btnModeSector.addEventListener("click", () => setMode("sector"));

    function getAllOppsFlat() {
      const all = [];
      getZones().forEach((z) => {
        z.opportunities.forEach((o) => {
          all.push({ ...o, _zone: z });
        });
      });
      return all;
    }

    function render() {
      const zones = getZones();
      btnModeZone.classList.toggle("active", browseMode === "zone");
      btnModeSector.classList.toggle("active", browseMode === "sector");
      zoneModeWrap.style.display = browseMode === "zone" ? "block" : "none";
      sectorModeWrap.style.display = browseMode === "sector" ? "block" : "none";

      let listToRender = [];

      if (browseMode === "zone") {
        const currentZone = zones.find((z) => z.id === activeZoneId) || zones[0];
        activeZoneId = currentZone.id;

        // Render 6 Destination Cards + Add New
        zonesGrid.innerHTML =
          zones
            .map(
              (z) => `
            <button type="button" class="zone-tab-card ${z.id === activeZoneId ? "active" : ""}" data-zone="${z.id}">
              <div class="zone-card-top">
                <div class="zone-icon-badge">${z.icon}</div>
                <span class="zone-opp-count">${z.opportunities.length} ${t("oppsAvailable")}</span>
              </div>
              <div class="zone-card-title">${loc(z.name)}</div>
              <div class="zone-card-tagline">${loc(z.tagline)}</div>
            </button>
          `
            )
            .join("") +
          `
            <button type="button" class="zone-tab-card zone-card-add" id="open-add-zone-btn">
              <div class="zone-icon-badge" style="margin-bottom:4px;">＋</div>
              <div class="zone-card-title">${t("addZoneTitle")}</div>
              <div class="zone-card-tagline">${t("addZoneDesc")}</div>
            </button>
          `;

        zonesGrid.querySelectorAll("[data-zone]").forEach((btn) =>
          btn.addEventListener("click", () => {
            activeZoneId = btn.dataset.zone;
            activeSector = "all";
            render();
          })
        );

        const addZoneBtn = document.getElementById("open-add-zone-btn");
        if (addZoneBtn) {
          addZoneBtn.addEventListener("click", () => {
            document.getElementById("add-zone-modal")?.classList.add("open");
            document.body.style.overflow = "hidden";
          });
        }

        // Spotlight
        const incentives = loc(currentZone.incentives) || [];
        spotlightEl.innerHTML = `
          <div>
            <span class="zone-spotlight-badge">${currentZone.icon} ${loc(currentZone.fullName)}</span>
            <h3>${loc(currentZone.name)}</h3>
            <p>${loc(currentZone.description)}</p>
            <div class="incentive-chips">
              ${incentives.map((inc) => `<span class="chip chip--success">✓ ${inc}</span>`).join("")}
            </div>
          </div>
          <div class="zone-spotlight-stats">
            ${currentZone.stats
              .map(
                (st) => `
              <div class="mini-stat">
                <strong>${st.value}</strong>
                <span>${loc(st.label)}</span>
              </div>
            `
              )
              .join("")}
          </div>
        `;

        // Sector filter pills inside selected zone
        const secIds = [...new Set(currentZone.opportunities.map((o) => o.sector))];
        filterPillsEl.innerHTML =
          `<button type="button" class="filter-pill ${activeSector === "all" ? "active" : ""}" data-sec="all">${t("allSectors")}</button>` +
          secIds
            .map((sid) => {
              const sObj = getSectorObj(sid);
              return `<button type="button" class="filter-pill ${activeSector === sid ? "active" : ""}" data-sec="${sid}">${sObj.icon} ${loc(sObj.name)}</button>`;
            })
            .join("");

        filterPillsEl.querySelectorAll("[data-sec]").forEach((btn) =>
          btn.addEventListener("click", () => {
            activeSector = btn.dataset.sec;
            render();
          })
        );

        listToRender = currentZone.opportunities
          .filter((o) => activeSector === "all" || o.sector === activeSector)
          .map((o) => ({ ...o, _zone: currentZone }));
      } else {
        // Mode B: Browse by 6 Sectors across ALL destinations
        const allOpps = getAllOppsFlat();
        sectorsGrid.innerHTML = window.INB_DATA.sectors
          .map((sec) => {
            const cnt = allOpps.filter((o) => o.sector === sec.id).length;
            return `
              <button type="button" class="sector-card-btn ${activeSector === sec.id ? "active" : ""}" data-sec-card="${sec.id}">
                <span class="sec-ico">${sec.icon}</span>
                <span class="sec-name">${loc(sec.name)}</span>
                <span class="sec-count">${cnt} ${t("oppsAvailable")}</span>
              </button>
            `;
          })
          .join("");

        sectorsGrid.querySelectorAll("[data-sec-card]").forEach((btn) =>
          btn.addEventListener("click", () => {
            activeSector = btn.dataset.secCard;
            render();
          })
        );

        filterPillsEl.innerHTML = `<span class="chip chip--gold">${getSectorObj(activeSector).icon} ${loc(getSectorObj(activeSector).name)} — ${t("allDestinations")}</span>`;
        listToRender = allOpps.filter((o) => o.sector === activeSector);
      }

      // Apply search query
      const q = searchQuery.trim().toLowerCase();
      const filtered = listToRender.filter((opp) => {
        const sObj = getSectorObj(opp.sector);
        const hay = `${loc(opp.title)} ${loc(opp.desc)} ${loc(opp.wilayat)} ${loc(opp._zone.name)} ${loc(sObj.name)}`.toLowerCase();
        return !q || hay.includes(q);
      });

      if (filtered.length === 0) {
        oppsGrid.innerHTML = `
          <div class="empty-state" style="grid-column:1/-1;">
            <p style="margin-bottom:14px;font-weight:700;">${t("noResults")}</p>
            <a href="custom-request.html" class="btn btn-gold">${t("ctaBannerBtn")}</a>
          </div>
        `;
        return;
      }

      oppsGrid.innerHTML = filtered
        .map((opp) => {
          const sObj = getSectorObj(opp.sector);
          return `
            <article class="opp-card">
              <div class="opp-card-head">
                <span class="opp-sector-badge">${sObj.icon} ${loc(sObj.name)}</span>
                <span class="opp-status ${opp.featured ? "opp-status--featured" : ""}">
                  ${opp.featured ? "★ " + t("featuredTag") : t("openTag")}
                </span>
              </div>
              <h4 class="opp-title">${loc(opp.title)}</h4>
              <p class="opp-desc">${loc(opp.desc)}</p>
              <div class="opp-specs">
                <div class="spec-item">
                  <span class="spec-label">${t("capitalLabel")}</span>
                  <span class="spec-value">${loc(opp.capital)}</span>
                </div>
                <div class="spec-item">
                  <span class="spec-label">${t("areaLabel")}</span>
                  <span class="spec-value">${loc(opp.area)}</span>
                </div>
                <div class="spec-item">
                  <span class="spec-label">${t("roiLabel")}</span>
                  <span class="spec-value">${loc(opp.roi)}</span>
                </div>
                <div class="spec-item">
                  <span class="spec-label">${t("extraLabel")}</span>
                  <span class="spec-value">${loc(opp.extra)}</span>
                </div>
              </div>
              <div class="opp-footer">
                <span class="opp-location">📍 ${loc(opp.wilayat)} • ${loc(opp._zone.name)}</span>
                <button type="button" class="btn btn-primary btn-sm js-apply-opp" data-opp-id="${opp.id}" data-zone-id="${opp._zone.id}">
                  ${t("applyBtn")}
                </button>
              </div>
            </article>
          `;
        })
        .join("");

      oppsGrid.querySelectorAll(".js-apply-opp").forEach((btn) => {
        btn.addEventListener("click", () => {
          const z = zones.find((zz) => zz.id === btn.dataset.zoneId);
          const opp = z?.opportunities.find((o) => o.id === btn.dataset.oppId);
          if (!z || !opp) return;
          openOpportunityModal({
            titleAr: opp.title.ar,
            titleEn: opp.title.en,
            zoneAr: z.name.ar,
            zoneEn: z.name.en,
            capital: loc(opp.capital),
            investorType: "international"
          });
        });
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        render();
      });
    }

    // Add Zone Modal
    const addZoneModal = document.getElementById("add-zone-modal");
    const addZoneForm = document.getElementById("add-zone-form");
    if (addZoneModal && addZoneForm) {
      addZoneModal.querySelectorAll(".js-close-zone-modal").forEach((btn) =>
        btn.addEventListener("click", () => closeModal("add-zone-modal"))
      );
      addZoneModal.addEventListener("click", (e) => {
        if (e.target === addZoneModal) closeModal("add-zone-modal");
      });

      addZoneForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(addZoneForm);
        const nameAr = fd.get("nameAr").trim();
        const nameEn = fd.get("nameEn").trim() || nameAr;
        const tagline = fd.get("tagline").trim();
        const incentive = fd.get("incentive").trim();
        const oppTitle = fd.get("oppTitle").trim();
        const oppCapital = fd.get("oppCapital").trim() || "استثماري";
        const id = "nb-custom-" + Date.now();

        addCustomZone({
          id,
          icon: "🏛️",
          name: { ar: nameAr, en: nameEn },
          fullName: { ar: nameAr, en: nameEn },
          tagline: { ar: tagline, en: tagline },
          description: { ar: tagline, en: tagline },
          incentives: {
            ar: [incentive, "حوافز محافظة شمال الباطنة", "تسهيل التراخيص عبر البوابة"],
            en: [incentive, "North Al Batinah Incentives", "Fast-Track Portal Facilitation"]
          },
          stats: [
            { value: "100%", label: { ar: "تملك استثماري", en: "Ownership" } },
            { value: "جديد", label: { ar: "وجهة مضافة", en: "Newly Added" } },
            { value: "1+", label: { ar: "فرص متاحة", en: "Open Deals" } },
            { value: "سريع", label: { ar: "إجراءات مرنة", en: "Fast-Track" } }
          ],
          opportunities: [
            {
              id: id + "-1",
              sector: "logistics",
              wilayat: { ar: "شمال الباطنة", en: "North Al Batinah" },
              featured: true,
              title: { ar: oppTitle, en: oppTitle },
              desc: { ar: tagline, en: tagline },
              capital: { ar: oppCapital, en: oppCapital },
              area: { ar: "10,000 م²", en: "10,000 sqm" },
              roi: { ar: "18% تقديري", en: "18% Est. IRR" },
              extra: { ar: incentive, en: incentive }
            }
          ]
        });

        browseMode = "zone";
        activeZoneId = id;
        addZoneForm.reset();
        closeModal("add-zone-modal");
        render();
        showToast(getLang() === "ar" ? `تمت إضافة «${nameAr}» بنجاح!` : `Added "${nameEn}"!`);
      });
    }

    bindOpportunityModal();
    window._inbRenderPage = render;
  }

  /* ----------------------------------------------------------
     PAGE 3: Omani Investors Portal (omani-investors.html)
     ---------------------------------------------------------- */
  function initOmaniPage() {
    let activeSector = "all";
    const programsGrid = document.getElementById("omani-programs-grid");
    const filterEl = document.getElementById("omani-sector-pills");
    const oppsGrid = document.getElementById("omani-opps-grid");

    function render() {
      programsGrid.innerHTML = window.INB_DATA.omaniPrograms
        .map(
          (p) => `
        <div class="program-card">
          <div class="program-icon">${p.icon}</div>
          <h4>${loc(p.title)}</h4>
          <p>${loc(p.desc)}</p>
          <div class="program-highlight">✦ ${loc(p.highlight)}</div>
        </div>
      `
        )
        .join("");

      const sectors = new Map();
      window.INB_DATA.omaniOpportunities.forEach((o) => sectors.set(o.sector, loc(o.sectorLabel)));
      filterEl.innerHTML =
        `<button type="button" class="filter-pill ${activeSector === "all" ? "active" : ""}" data-sec="all">${t("allSectors")}</button>` +
        Array.from(sectors.entries())
          .map(
            ([k, lbl]) =>
              `<button type="button" class="filter-pill ${activeSector === k ? "active" : ""}" data-sec="${k}">${lbl}</button>`
          )
          .join("");

      filterEl.querySelectorAll("[data-sec]").forEach((btn) =>
        btn.addEventListener("click", () => {
          activeSector = btn.dataset.sec;
          render();
        })
      );

      const list = window.INB_DATA.omaniOpportunities.filter(
        (o) => activeSector === "all" || o.sector === activeSector
      );

      oppsGrid.innerHTML = list
        .map(
          (opp) => `
        <article class="opp-card">
          <div class="opp-card-head">
            <span class="opp-sector-badge">${loc(opp.sectorLabel)}</span>
            <span class="opp-status ${opp.featured ? "opp-status--featured" : ""}">
              ${opp.featured ? "★ " + t("featuredTag") : t("openTag")}
            </span>
          </div>
          <h4 class="opp-title">${loc(opp.title)}</h4>
          <p class="opp-desc">${loc(opp.desc)}</p>
          <div class="opp-specs">
            <div class="spec-item">
              <span class="spec-label">${t("capitalLabel")}</span>
              <span class="spec-value">${loc(opp.capital)}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">${t("roiLabel")}</span>
              <span class="spec-value">${loc(opp.roi)}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">${t("supportLabel")}</span>
              <span class="spec-value">${loc(opp.support)}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">${t("programLabel")}</span>
              <span class="spec-value">${loc(opp.program)}</span>
            </div>
          </div>
          <div class="opp-footer">
            <span class="opp-location">📍 ${loc(opp.location)}</span>
            <button type="button" class="btn btn-primary btn-sm js-apply-omani" data-opp-id="${opp.id}">
              ${t("applyBtn")}
            </button>
          </div>
        </article>
      `
        )
        .join("");

      oppsGrid.querySelectorAll(".js-apply-omani").forEach((btn) => {
        btn.addEventListener("click", () => {
          const opp = window.INB_DATA.omaniOpportunities.find((o) => o.id === btn.dataset.oppId);
          if (!opp) return;
          openOpportunityModal({
            titleAr: opp.title.ar,
            titleEn: opp.title.en,
            zoneAr: "بوابة المستثمر العُماني - شمال الباطنة",
            zoneEn: "Omani Investors - North Al Batinah",
            capital: loc(opp.capital),
            investorType: "omani"
          });
        });
      });
    }

    const jvForm = document.getElementById("omani-partner-form");
    if (jvForm) {
      jvForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(jvForm);
        const ref = generateRef();
        const hasRiyada = fd.get("riyada") ? (getLang() === "ar" ? " (حامل بطاقة ريادة)" : " (Riyada Card)") : "";
        saveApplication({
          ref,
          type: "omani-partner",
          zoneName: { ar: "بوابة المستثمر العُماني", en: "Omani Investors Portal" },
          title: {
            ar: `تسجيل شريك عُماني استراتيجي — ${fd.get("sector")}${hasRiyada}`,
            en: `Omani Strategic Partner — ${fd.get("sector")}${hasRiyada}`
          },
          company: fd.get("omaniName"),
          investorType: "omani",
          budget: fd.get("budget"),
          date: new Date().toISOString().slice(0, 10),
          stage: 1
        });
        jvForm.reset();
        const box = document.getElementById("jv-success-alert");
        if (box) {
          box.style.display = "block";
          box.innerHTML =
            getLang() === "ar"
              ? `✅ تم تسجيلك بنجاح في شبكة الشركاء العُمانيين بشمال الباطنة برقم مرجعي <strong>${ref}</strong> — <a href="custom-request.html#tracker" style="text-decoration:underline;font-weight:800;">تابع طلبك هنا</a>.`
              : `✅ Registered in North Al Batinah Strategic Partners Network under Ref <strong>${ref}</strong> — <a href="custom-request.html#tracker" style="text-decoration:underline;font-weight:800;">Track here</a>.`;
        }
        showToast(getLang() === "ar" ? `تم تسجيل الشريك العُماني (${ref})` : `Partner registered (${ref})`);
      });
    }

    bindOpportunityModal();
    window._inbRenderPage = render;
  }

  /* ----------------------------------------------------------
     PAGE 4: Custom Request Wizard & Live Tracker (custom-request.html)
     ---------------------------------------------------------- */
  function initCustomRequestPage() {
    let currentStep = 1;
    let trackerFilter = "";

    const stepPills = document.querySelectorAll(".wizard-step-pill");
    const stepPanes = document.querySelectorAll(".wizard-pane");
    const prevBtn = document.getElementById("wiz-prev-btn");
    const nextBtn = document.getElementById("wiz-next-btn");
    const submitBtn = document.getElementById("wiz-submit-btn");
    const zoneSelect = document.getElementById("custom-zone-select");
    const sectorSelect = document.getElementById("custom-sector-select");
    const recResult = document.getElementById("smart-recommender-result");
    const wizardForm = document.getElementById("custom-request-wizard");
    const trackerList = document.getElementById("tracker-list");
    const trackerSearch = document.getElementById("tracker-search-input");

    function validateStep(stepNum) {
      const pane = stepPanes[stepNum - 1];
      if (!pane) return true;
      for (const field of pane.querySelectorAll("input, select, textarea")) {
        if (!field.checkValidity()) {
          field.reportValidity();
          return false;
        }
      }
      return true;
    }

    function setStep(step) {
      currentStep = Math.max(1, Math.min(3, step));
      stepPills.forEach((pill, idx) => {
        const num = idx + 1;
        pill.classList.toggle("active", num === currentStep);
        pill.classList.toggle("done", num < currentStep);
      });
      stepPanes.forEach((pane, idx) => pane.classList.toggle("active", idx + 1 === currentStep));
      prevBtn.style.visibility = currentStep === 1 ? "hidden" : "visible";
      nextBtn.style.display = currentStep === 3 ? "none" : "inline-flex";
      submitBtn.style.display = currentStep === 3 ? "inline-flex" : "none";
    }

    stepPills.forEach((pill, idx) =>
      pill.addEventListener("click", () => {
        const target = idx + 1;
        if (target > currentStep && !validateStep(currentStep)) return;
        setStep(target);
      })
    );
    prevBtn.addEventListener("click", () => setStep(currentStep - 1));
    nextBtn.addEventListener("click", () => {
      if (validateStep(currentStep)) setStep(currentStep + 1);
    });

    function updateRecommender() {
      const sec = sectorSelect ? sectorSelect.value : "manufacturing";
      const lang = getLang();
      const map = {
        manufacturing: {
          ar: { zone: "مدينة صحار الصناعية أو ميناء صحار والمنطقة الحرة", reason: "توفر خامات الألمنيوم والحديد والبتروكيماويات محليًا (OQ، صحار للألمنيوم، جندال) وإعفاءات 10 سنوات وتملك أجنبي 100%." },
          en: { zone: "Sohar Industrial City or SOHAR Port & Freezone", reason: "Local feedstock from OQ, Sohar Aluminium & Jindal, 10-year tax holiday, and 100% foreign ownership." }
        },
        logistics: {
          ar: { zone: "ميناء صحار والمنطقة الحرة / مدينة مطار صحار / ميناء السويق", reason: "ربط رباعي فريد: ميناء صحار (45% من تجارة السلطنة)، سكة حديد حفيت (238 كم لأبوظبي)، مطار صحار، وطريق الباطنة السريع." },
          en: { zone: "SOHAR Port & Freezone / Sohar Airport City / Suwaiq Port", reason: "Quad-modal connectivity: SOHAR Port (45% of Oman trade), 238 km Hafeet Rail, Sohar Airport, and Batinah Expressway." }
        },
        agriculture: {
          ar: { zone: "مدينة صحم الزراعية ومناطق السياحة الزراعية", reason: "أراضٍ خصبة ومساحات واسعة للزراعة الذكية والسياحة الزراعية (290 ألف م²) بدعم تمويلي من بنك التنمية العُماني." },
          en: { zone: "Saham Agricultural City & Agritourism Belt", reason: "Fertile agricultural lands & 290K sqm Agritourism zone backed by Oman Development Bank soft financing." }
        },
        tourism: {
          ar: { zone: "مدينة صحار المستقبلية (ضفاف) / السويق (الحديقة المائية) / شناص والخابورة", reason: "فرص جاهزة بإطلالات بحرية: فنادق عالمية، سياحة علاجية، الحديقة المائية بالسويق (بدراسة جدوى)، وواجهات شناص وصحم والخابورة." },
          en: { zone: "Sohar Future City (Dhifaf) / Suwaiq Waterpark / Shinas & Khaburah", reason: "Seafront hotels, wellness resorts, feasibility-ready Suwaiq Waterpark (148K sqm), and Shinas/Saham/Khaburah waterfronts." }
        },
        realestate: {
          ar: { zone: "مدينة صحار المستقبلية (مشروع ضفاف) وكورنيش صحم والقصبية", reason: "أكبر مساحات تطوير عقاري بشمال الباطنة: مجمع ضفاف (419K م²)، إكسبو (204K م²)، مراكز المال والأعمال (198K م²)، وكورنيش صحم." },
          en: { zone: "Sohar Future City (Dhifaf), Saham Corniche & Al Qasbiyah", reason: "Flagship plots: Dhifaf Mixed-Use (419K sqm), Expo (204K sqm), Financial District (198K sqm) & Saham Corniche." }
        },
        sports: {
          ar: { zone: "مجمع الأنشطة الرياضية (صحار المستقبلية) وممشى الطيب (لوى)", reason: "أكبر كثافة شبابية بالسلطنة مع مساحات مخصصة للملاعب والرياضات (241K م² في صحار + 62.8K م² في لوى + أنشطة مائية)." },
          en: { zone: "Sohar Sports Complex (Future City) & Al Tayeb Walk (Liwa)", reason: "Oman's largest youth catchment with dedicated sports zones (241K sqm in Sohar + 62.8K sqm in Liwa + marine sports)." }
        }
      };

      const rec = (map[sec] || map.manufacturing)[lang];
      recResult.innerHTML = `
        <span class="chip chip--gold" style="margin-bottom:8px;">✦ ${lang === "ar" ? "الترشيح الأنسب في شمال الباطنة" : "Recommended North Al Batinah Match"}</span>
        <strong>${rec.zone}</strong>
        <p>${rec.reason}</p>
      `;
    }

    if (sectorSelect) sectorSelect.addEventListener("change", updateRecommender);

    function renderZoneOptions() {
      if (!zoneSelect) return;
      const currentVal = zoneSelect.value;
      const lang = getLang();
      zoneSelect.innerHTML =
        `<option value="auto">${lang === "ar" ? "اقترحوا لي الوجهة الأنسب في شمال الباطنة" : "Recommend the best North Al Batinah hub"}</option>` +
        getZones().map((z) => `<option value="${z.id}">${loc(z.name)}</option>`).join("");
      if (currentVal) zoneSelect.value = currentVal;
    }

    function renderTracker() {
      const apps = getApplications();
      const q = trackerFilter.trim().toLowerCase();
      const filtered = apps.filter((a) => {
        const str = `${a.ref} ${a.company} ${loc(a.title)} ${loc(a.zoneName)}`.toLowerCase();
        return !q || str.includes(q);
      });

      if (filtered.length === 0) {
        trackerList.innerHTML = `<div class="empty-state">${getLang() === "ar" ? "لا توجد طلبات مطابقة للبحث." : "No matching requests found."}</div>`;
        return;
      }

      const stageLabels = [t("stage1"), t("stage2"), t("stage3"), t("stage4")];
      trackerList.innerHTML = filtered
        .map(
          (app) => `
        <div class="tracker-card">
          <div class="tracker-top">
            <div>
              <span class="chip chip--gold" style="margin-bottom:6px;">${loc(app.zoneName)}</span>
              <h4 style="font-size:1.03rem;font-weight:800;color:var(--primary);">${loc(app.title)}</h4>
              <div style="font-size:0.83rem;color:var(--text-secondary);margin-top:3px;">
                🏢 ${app.company} &nbsp;•&nbsp; 💰 ${app.budget} &nbsp;•&nbsp; 📅 ${app.date}
              </div>
            </div>
            <span class="ref-code">${app.ref}</span>
          </div>
          <div class="tracker-timeline">
            ${stageLabels
              .map((lbl, idx) => {
                const sNum = idx + 1;
                const cls = sNum < app.stage ? "done" : sNum === app.stage ? "current" : "";
                const prefix = sNum < app.stage ? "✓ " : sNum === app.stage ? "● " : "";
                return `<div class="timeline-step ${cls}">${prefix}${lbl}</div>`;
              })
              .join("")}
          </div>
        </div>
      `
        )
        .join("");
    }

    if (trackerSearch) {
      trackerSearch.addEventListener("input", (e) => {
        trackerFilter = e.target.value;
        renderTracker();
      });
    }

    if (wizardForm) {
      wizardForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(wizardForm);
        const ref = generateRef();
        const chosenZone = getZones().find((z) => z.id === fd.get("zone"));
        const zoneName = chosenZone
          ? chosenZone.name
          : { ar: "شمال الباطنة (ترشيح ذكي)", en: "North Al Batinah (Smart Match)" };
        const projectName = fd.get("projectTitle") || (getLang() === "ar" ? "مشروع استثماري مخصص" : "Custom Investment Project");

        saveApplication({
          ref,
          type: "custom",
          zoneName,
          title: { ar: projectName, en: projectName },
          company: fd.get("company"),
          investorType: fd.get("investorCategory") || "international",
          budget: fd.get("budget"),
          date: new Date().toISOString().slice(0, 10),
          stage: 1
        });

        wizardForm.reset();
        setStep(1);
        renderTracker();
        const box = document.getElementById("custom-success-box");
        if (box) {
          box.style.display = "block";
          box.innerHTML =
            getLang() === "ar"
              ? `🎉 تم تسجيل طلبك الخاص بنجاح برقم مرجعي <strong>${ref}</strong>! يمكنك متابعته الآن بالأسفل.`
              : `🎉 Custom request logged under Ref <strong>${ref}</strong>! View it live below.`;
        }
        showToast(getLang() === "ar" ? `تم إرسال الطلب الخاص (${ref})` : `Custom request submitted (${ref})`);
        document.getElementById("tracker")?.scrollIntoView({ behavior: "smooth" });
      });
    }

    setStep(1);
    window._inbRenderPage = function () {
      renderZoneOptions();
      updateRecommender();
      renderTracker();
    };
  }

  document.addEventListener("DOMContentLoaded", () => {
    initSharedChrome();
    const page = document.body.dataset.page;
    if (page === "home") initHomePage();
    if (page === "indicators") initIndicatorsPage();
    if (page === "zones") initZonesPage();
    if (page === "omani") initOmaniPage();
    if (page === "custom") initCustomRequestPage();
    applyLanguage();
  });
})();
