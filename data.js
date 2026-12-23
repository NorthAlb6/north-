/**
 * استثمر في شمال الباطنة | Invest in North Al Batinah
 * ============================================================
 * قاعدة البيانات الرسمية والمرنة للمنصة (البيانات الحقيقية من
 * كتيب منتدى صحار للاستثمار 2026، وزارة التجارة، ومحافظة شمال الباطنة)
 */

window.INB_DATA = {
  /* ----------------------------------------------------------
     1. المزايا النسبية الـ 7 لمحافظة شمال الباطنة
     ---------------------------------------------------------- */
  advantages: [
    {
      num: "01",
      icon: "🗺️",
      image: "assets/adv-location.png",
      title: { ar: "الموقع الاستراتيجي", en: "Strategic Location" },
      desc: {
        ar: "تطل المحافظة على بحر عُمان وتتصل بمحافظات البريمي والظاهرة وجنوب الباطنة ودولة الإمارات العربية المتحدة، وتبعد 200 كم عن مسقط و220 كم عن دبي، مما يؤهلها لتكون مركزًا لوجستيًا وتجاريًا بين آسيا والخليج وأفريقيا.",
        en: "Overlooking the Sea of Oman, connecting Al Buraimi, Al Dhahirah, South Al Batinah, and the UAE—200 km from Muscat and 220 km from Dubai, bridging Asia, GCC, and Africa."
      },
      stat: { ar: "6 ولايات متكاملة: شناص، لوى، صحار، صحم، الخابورة، السويق", en: "6 Wilayats: Shinas, Liwa, Sohar, Saham, Al Khaburah, Al Suwaiq" }
    },
    {
      num: "02",
      icon: "👥",
      image: "assets/adv-population.jpg",
      title: { ar: "الكثافة السكانية والقوى البشرية", en: "Demographics & Talent Pool" },
      desc: {
        ar: "تُعد الأولى في سلطنة عُمان من ناحية عدد السكان العُمانيين بواقع 591,199 نسمة، والثانية في إجمالي السكان (915,943 نسمة)، مع أكثر من 480 ألف عامل وتزايد في حملة البكالوريوس والماجستير.",
        en: "1st in Oman for Omani nationals (591,199) and 2nd in total population (915,943), with 480,000+ workforce and growing university graduates."
      },
      stat: { ar: "توقعات بتجاوز 1.3 مليون نسمة بحلول عام 2040م", en: "Projected to exceed 1.3M population by 2040" }
    },
    {
      num: "03",
      icon: "📈",
      image: "assets/adv-economy.jpg",
      title: { ar: "الأنشطة الاقتصادية الضخمة", en: "Thriving Economic Activity" },
      desc: {
        ar: "تحتضن منظومة صناعية وتجارية متقدمة تضم ميناء صحار والمنطقة الحرة ومدينة صحار الصناعية، بإجمالي استثمارات تناهز 27 مليار دولار أمريكي (أكثر من 11 مليار ر.ع) وأكثر من 52.2 ألف منشأة.",
        en: "Home to SOHAR Port & Freezone and Sohar Industrial City with ~USD 27B (OMR 11B+) total investments, 145,000 buildings, and 52,200 establishments."
      },
      stat: { ar: "27 مليار دولار استثمارات • 145 ألف مبنى • 52.2 ألف منشأة", en: "$27B Investments • 145K Buildings • 52.2K Establishments" }
    },
    {
      num: "04",
      icon: "🛂",
      image: "assets/adv-borders.jpg",
      title: { ar: "المنافذ الحدودية والتجارة الإقليمية", en: "Cross-Border Trade Gateways" },
      desc: {
        ar: "ربط بري مباشر مع دولة الإمارات العربية المتحدة عبر منفذ خطمة الملاحة البري ومنفذ حتا، إضافة إلى اتفاقيات التجارة الحرة للسلطنة مع الولايات المتحدة وسنغافورة ودول EFTA والدول العربية.",
        en: "Direct land corridors to the UAE via Khatmat Malaha & Hatta borders, backed by Oman's FTAs with the US, Singapore, EFTA, and Arab states."
      },
      stat: { ar: "حركة تجارية بمليارات الريالات عبر خطمة الملاحة وحتا", en: "Multi-billion cross-border trade via Khatmat Malaha & Hatta" }
    },
    {
      num: "05",
      icon: "🏰",
      image: "assets/adv-tourism.jpg",
      title: { ar: "المقومات السياحية والتراثية", en: "Tourism & Heritage Assets" },
      desc: {
        ar: "تزخر المحافظة بالقلاع والحصون التاريخية كحصن صحار وحصن شناص، وتتنوع بيئاتها بين الساحل الممتد والواجهات البحرية والخيران والأودية وجبال الحجر الغربي.",
        en: "Rich in historical forts (Sohar & Shinas Forts), coastal waterfronts, natural creeks (Khor Al Qasbiyah), wadis, and the Western Hajar Mountains."
      },
      stat: { ar: "45+ فرصة سياحية وترفيهية وعقارية مطروحة بالولايات الست", en: "45+ Tourism, Waterfront & Real Estate Opportunities" }
    },
    {
      num: "06",
      icon: "🌿",
      image: "assets/adv-nature.jpg",
      title: { ar: "الثروات الطبيعية والزراعية والسمكية", en: "Natural, Agri & Marine Wealth" },
      desc: {
        ar: "تُعد سلة غذاء رئيسية في السلطنة بأراضٍ زراعية خصبة في صحم والسويق وصحار، وشريط ساحلي غني بالثروة السمكية، وموارد معدنية غير معدنية (الحجر الجيري والسيليكا والرخام).",
        en: "A prime agricultural basket (Saham, Al Suwaiq, Sohar), abundant fisheries coastline, and rich non-metallic minerals (limestone, silica, marble)."
      },
      stat: { ar: "مدينة صحم الزراعية ومناطق السياحة الزراعية Agritourism", en: "Saham Agricultural City & Agritourism Zones" }
    },
    {
      num: "07",
      icon: "🚄",
      image: "assets/adv-logistics.jpg",
      title: { ar: "الجاهزية اللوجستية المتكاملة", en: "World-Class Logistics Readiness" },
      desc: {
        ar: "منظومة ربط فريدة تجمع 3 موانئ بحرية (صحار، السويق، شناص)، مطار صحار، شبكة طرق سريعة وساحلية حديثة، ومشروع سكة الحديد (حفيت للقطارات) بين صحار وأبوظبي.",
        en: "Unmatched multimodal connectivity: 3 seaports (Sohar, Suwaiq, Shinas), Sohar Airport, modern highways, and the Sohar–Abu Dhabi Hafeet Rail link."
      },
      stat: { ar: "سكة حديد صحار – أبوظبي (238 كم) + 3 موانئ + مطار دولي", en: "238 km Hafeet Rail + 3 Seaports + International Airport" }
    }
  ],

  /* ----------------------------------------------------------
     2. الجاهزية اللوجستية (تبويبات تفاعلية في الصفحة الأولى)
     ---------------------------------------------------------- */
  logisticsPillars: [
    {
      id: "rail",
      icon: "🚄",
      tab: { ar: "سكة الحديد (صحار – أبوظبي)", en: "Hafeet Rail (Sohar–Abu Dhabi)" },
      title: { ar: "مشروع حفيت للقطارات (صحار – أبوظبي)", en: "Hafeet Rail Network (Sohar – Abu Dhabi)" },
      desc: {
        ar: "مشروع ربط استراتيجي باستثمارات إجمالية تبلغ 3 مليارات دولار أمريكي، يعزز التجارة الخليجية ويخفض زمن وتكلفة الشحن بين ميناء صحار ودولة الإمارات العربية المتحدة.",
        en: "A USD 3 billion strategic rail link boosting GCC trade, lowering freight costs, and connecting SOHAR Port directly to the UAE network."
      },
      bullets: {
        ar: [
          "يمتد مسار سكة الحديد بين ولاية صحار وإمارة أبوظبي لمسافة 238 كيلومترًا.",
          "مصمم لخدمة قطارات الركاب وقطارات البضائع الثقيلة معًا.",
          "سرعة قطار الركاب تصل إلى 200 كم/ساعة، وقطار البضائع إلى 120 كم/ساعة.",
          "يقطع المسافة بين صحار وأبوظبي في 100 دقيقة، وبين صحار والعين في 47 دقيقة فقط."
        ],
        en: [
          "238 km rail corridor linking Sohar directly to Abu Dhabi.",
          "Dual-purpose design serving both passenger and heavy freight transport.",
          "Passenger trains up to 200 km/h; freight trains up to 120 km/h.",
          "Travel time: 100 minutes Sohar–Abu Dhabi, and just 47 minutes Sohar–Al Ain."
        ]
      },
      stats: [
        { value: "$3B", label: { ar: "إجمالي الاستثمار", en: "Total Investment" } },
        { value: "238 كم", label: { ar: "طول المسار", en: "Track Length" } },
        { value: "47 د", label: { ar: "صحار – العين", en: "Sohar – Al Ain" } },
        { value: "100 د", label: { ar: "صحار – أبوظبي", en: "Sohar – Abu Dhabi" } }
      ]
    },
    {
      id: "ports",
      icon: "⚓",
      tab: { ar: "الموانئ الثلاثة (صحار، السويق، شناص)", en: "3 Seaports (Sohar, Suwaiq, Shinas)" },
      title: { ar: "منظومة الموانئ البحرية في شمال الباطنة", en: "North Al Batinah Maritime Ports Network" },
      desc: {
        ar: "ثلاثة موانئ متكاملة على بحر عُمان خارج مضيق هرمز، تتوزع أدوارها بين التجارة العالمية العميقة، والمناولة التجارية المتوسطة، وحركة العبارات والبضائع العامة.",
        en: "Three complementary seaports on the Sea of Oman handling global deep-sea trade, medium bulk/food cargo, fisheries, and coastal ferries."
      },
      bullets: {
        ar: [
          "ميناء صحار (منذ 2004): 27 مليار دولار استثمارات، 18.4 مليار ر.ع تبادل تجاري (45% من تجارة السلطنة)، 2.1% من الناتج المحلي، وأكثر من 3,000 سفينة سنويًا.",
          "ميناء السويق: أرصفة رسو بطول 300 متر، مناولة 678 ألف طن عبر 1,036 سفينة (2023)، ويستقبل سفنًا بطاقة حتى 10 آلاف طن.",
          "ميناء شناص: رصيفان للسفن التجارية ورصيفان للعبارات، مناولة 51 ألف طن و506 سفن، واتفاقية إطارية لتطويره وتشغيله عبر 3 مراحل."
        ],
        en: [
          "SOHAR Port (est. 2004): $27B investments, OMR 18.4B trade (45% of Oman's total trade), 2.1% of GDP, 3,000+ vessels/year.",
          "Suwaiq Port: 300m berths, 678,000 tons handled across 1,036 ships (2023), serving vessels up to 10,000 DWT.",
          "Shinas Port: 2 commercial berths + 2 ferry berths, 51,000 tons & 506 vessels, under a 3-phase development & operations framework."
        ]
      },
      stats: [
        { value: "45%", label: { ar: "من تجارة السلطنة (صحار)", en: "of Oman Trade (Sohar)" } },
        { value: "3,000+", label: { ar: "سفينة سنويًا بصحار", en: "Annual Ships (Sohar)" } },
        { value: "678K طن", label: { ar: "مناولة ميناء السويق", en: "Suwaiq Port Cargo" } },
        { value: "506", label: { ar: "سفينة بميناء شناص", en: "Shinas Port Vessels" } }
      ]
    },
    {
      id: "airport",
      icon: "✈️",
      tab: { ar: "مطار صحار وأكاديمية الطيران", en: "Sohar Airport & Aviation Academy" },
      title: { ar: "مطار صحار الدولي وأكاديمية عُمان للطيران", en: "Sohar Airport & Oman Aviation Academy" },
      desc: {
        ar: "بوابة جوية تخدم حركة الأعمال والسياحة والتدريب الجوي في شمال الباطنة، مدعومة بأكاديمية عُمان للطيران ومشاريع مدينة مطار صحار.",
        en: "Regional aviation gateway supporting business travel, air logistics, and pilot training alongside Oman Aviation Academy."
      },
      bullets: {
        ar: [
          "سعة استيعابية لمطار صحار تصل إلى 300 ألف مسافر سنويًا.",
          "سجّل المطار 27,195 مسافرًا عبر 378 رحلة خلال عام 2023 مع فرص توسع للشحن الجوي والرحلات الإقليمية.",
          "أكاديمية عُمان للطيران بمساحة 70 ألف م² تضم مبنى أجهزة محاكاة الطيران، حظيرة صيانة الطائرات، برج المراقبة، ومواقف الطائرات."
        ],
        en: [
          "Annual terminal capacity of up to 300,000 passengers.",
          "Handled 27,195 passengers across 378 flights in 2023 with expansion potential in air cargo & regional routes.",
          "Oman Aviation Academy spans 70,000 sqm with flight simulators, maintenance hangar, control tower, and aircraft aprons."
        ]
      },
      stats: [
        { value: "300K", label: { ar: "مسافر سعة سنوية", en: "Annual Passenger Cap." } },
        { value: "70,000 م²", label: { ar: "أكاديمية عُمان للطيران", en: "Aviation Academy Area" } },
        { value: "378", label: { ar: "رحلة جوية (2023)", en: "Flights Recorded (2023)" } },
        { value: "MRO+", label: { ar: "حظيرة صيانة ومحاكاة", en: "Hangar & Simulators" } }
      ]
    },
    {
      id: "roads",
      icon: "🛣️",
      tab: { ar: "شبكة الطرق الرئيسية", en: "Major Highway Network" },
      title: { ar: "ثلاثة محاور طرق رئيسية تربط شمال الباطنة بمسقط والإمارات العربية المتحدة", en: "Three Major Corridors Linking North Al Batinah to Muscat & UAE" },
      desc: {
        ar: "بنية طرق متطورة تربط جميع ولايات المحافظة وموانئها ومناطقها الصناعية دون اختناقات مرورية.",
        en: "Modern multi-lane highway arteries connecting every wilayat, seaport, and industrial hub seamlessly."
      },
      bullets: {
        ar: [
          "طريق الباطنة السريع: يبدأ من الفليج (بركاء) حتى خطمة ملاحة (شناص) بطول 272.5 كم و4 حارات في كل اتجاه، مع وصلات حديثة للخابورة ولوى وشناص.",
          "طريق الباطنة العام: الشريان التجاري الرابط بين جميع حواضر ومراكز ولايات جنوب وشمال الباطنة.",
          "طريق الباطنة الساحلي: يمتد بطول إجمالي 244 كم من بركاء حتى خطمة ملاحة (المرحلة الأولى 66 كم + 67 كم، والمرحلة الثانية 111 كم بين ميناء السويق وميناء صحار)."
        ],
        en: [
          "Al Batinah Expressway: 272.5 km with 4 lanes each way from Barka to Khatmat Malaha (Shinas), with new links to Al Khaburah, Liwa & Shinas.",
          "Al Batinah Main Highway: Commercial spine linking all major urban centers of North & South Al Batinah.",
          "Al Batinah Coastal Road: 244 km scenic & logistics corridor connecting Barka, Suwaiq Port, SOHAR Port, and Shinas."
        ]
      },
      stats: [
        { value: "272.5 كم", label: { ar: "طريق الباطنة السريع", en: "Batinah Expressway" } },
        { value: "4+4", label: { ar: "حارات بكل اتجاه", en: "Lanes Each Way" } },
        { value: "244 كم", label: { ar: "الطريق الساحلي", en: "Coastal Road" } },
        { value: "3 محاور", label: { ar: "ربط لوجستي متكامل", en: "Parallel Corridors" } }
      ]
    }
  ],

  /* ----------------------------------------------------------
     3. القطاعات الاستثمارية الـ 6 (الاستثمارات القطاعية)
     ---------------------------------------------------------- */
  sectors: [
    { id: "manufacturing", icon: "🏭", name: { ar: "الصناعة التحويلية", en: "Manufacturing" } },
    { id: "logistics", icon: "🚛", name: { ar: "اللوجستيات", en: "Logistics" } },
    { id: "agriculture", icon: "🌱", name: { ar: "الزراعة", en: "Agriculture" } },
    { id: "tourism", icon: "🏖️", name: { ar: "السياحة", en: "Tourism" } },
    { id: "realestate", icon: "🏙️", name: { ar: "التطوير العقاري", en: "Real Estate" } },
    { id: "sports", icon: "⚽", name: { ar: "الرياضة", en: "Sports" } }
  ],

  /* ----------------------------------------------------------
     4. الوجهات الاستثمارية الـ 6 في شمال الباطنة + فرصها الحقيقية
     ---------------------------------------------------------- */
  zones: [
    {
      id: "sohar-port",
      icon: "⚓",
      name: { ar: "ميناء صحار والمنطقة الحرة", en: "SOHAR Port & Freezone" },
      fullName: { ar: "ميناء صحار والمنطقة الحرة (أوباز)", en: "SOHAR Port and Freezone (OPAZ)" },
      tagline: {
        ar: "بوابة التجارة العالمية بـ 27 مليار دولار استثمارات و45% من التبادل التجاري للسلطنة",
        en: "Global trade gateway with $27B investments and 45% of Oman's total trade"
      },
      description: {
        ar: "يغطي الميناء والمنطقة الحرة مساحة 45 مليون م² ويسهم بـ 2.1% من الناتج المحلي الإجمالي، مع تملك أجنبي 100%، إعفاء ضريبي لمدة 10 سنوات، 0% رسوم جمركية، وتعمين مرن 15%، ويحتضن عمالقة البتروكيماويات والحديد والألمنيوم.",
        en: "Spanning 45M sqm and contributing 2.1% of Oman's GDP, offering 100% foreign ownership, 10-year tax holiday, 0% customs, and 15% flexible Omanization alongside major petrochemical, steel, and aluminum anchors."
      },
      incentives: {
        ar: [
          "100% ملكية أجنبية وحرية تحويل الأرباح",
          "إعفاء ضريبي 10 سنوات و0% رسوم جمركية",
          "إيجار أراضٍ يبدأ من 1 ر.ع/م² ونسب تعمين مرنة 15%",
          "اتصال مباشر بسكة حديد حفيت (صحار – أبوظبي)"
        ],
        en: [
          "100% Foreign Ownership & Free Profit Repatriation",
          "10-Year Tax Holiday & 0% Customs Duties",
          "Land Leases from OMR 1/sqm & 15% Flexible Omanization",
          "Direct Connection to Hafeet Rail (Sohar–Abu Dhabi)"
        ]
      },
      stats: [
        { value: "$27B", label: { ar: "إجمالي الاستثمارات", en: "Total Investments" } },
        { value: "45M م²", label: { ar: "المساحة الكلية", en: "Total Area" } },
        { value: "45%", label: { ar: "من تجارة السلطنة", en: "of Oman Trade" } },
        { value: "3,000+", label: { ar: "سفينة سنويًا", en: "Annual Vessels" } }
      ],
      opportunities: [
        {
          id: "sp-1",
          sector: "manufacturing",
          wilayat: { ar: "ولاية صحار", en: "Sohar" },
          featured: true,
          title: { ar: "مصنع تصنيع بطانة الجيوسينثيتك (Geosynthetic)", en: "Geosynthetic Liner Manufacturing Plant (HDPE / Geotextile)" },
          desc: {
            ar: "مصنع محلي لإنتاج الجيوتكستيل وأغشية HDPE وشبكات الجيونت لقطاعات مدافن النفايات والنفط والغاز والتعدين بتوريد خام من أوكيو (OQ) والطلب من «بيئة» وتنمية نفط عُمان.",
            en: "Local manufacturing of geotextiles, HDPE geomembranes & geonets using OQ feedstock to supply Be'ah, PDO, and Minerals Development Oman."
          },
          capital: { ar: "6.5 مليون ر.ع ($16.9M)", en: "OMR 6.5M ($16.9M)" },
          area: { ar: "10,000 م²", en: "10,000 sqm" },
          roi: { ar: "13.00% • استرداد 10 سنوات", en: "13.00% IRR • 10-Yr Payback" },
          extra: { ar: "المنطقة الحرة بصحار + جهاز الاستثمار", en: "Sohar Freezone + OIA" }
        },
        {
          id: "sp-2",
          sector: "manufacturing",
          wilayat: { ar: "ولاية صحار", en: "Sohar" },
          featured: true,
          title: { ar: "تصنيع منصات فائقة الامتصاص (صناعات دوائية وطبية)", en: "Super-Absorbent Medical Pads Manufacturing (OPAZ)" },
          desc: {
            ar: "إنتاج مواد طبية عالية الامتصاص لأنظمة الرعاية الصحية بدعم استراتيجي من وزارة الصحة والهيئة العامة للمناطق الاقتصادية الخاصة والمناطق الحرة (أوباز).",
            en: "Medical-grade super-absorbent healthcare supplies backed strategically by Ministry of Health and OPAZ."
          },
          capital: { ar: "2.7 مليون ر.ع ($7.02M)", en: "OMR 2.7M ($7.02M)" },
          area: { ar: "8,000 م²", en: "8,000 sqm" },
          roi: { ar: "14.00% • استرداد 6 سنوات", en: "14.00% IRR • 6-Yr Payback" },
          extra: { ar: "سعة: مليون وحدة • شريك: وزارة الصحة وأوباز", en: "1M Units • MOH & OPAZ" }
        },
        {
          id: "sp-3",
          sector: "manufacturing",
          wilayat: { ar: "ولاية صحار", en: "Sohar" },
          featured: false,
          title: { ar: "تصنيع الشاش الطبي المغمور بالبارافين", en: "Paraffin-Impregnated Medical Gauze Facility" },
          desc: {
            ar: "فرصة لتوسيع خطوط الإنتاج الطبية لتصنيع الشاش المغمور بالبارافين المستخدم في التضميد الطبي والجروح بسعة مليون وحدة سنويًا.",
            en: "Specialized wound-care medical gauze production (1M units/year) within OPAZ freezone incentives."
          },
          capital: { ar: "577.5 ألف ر.ع ($1.5M)", en: "OMR 577.5K ($1.5M)" },
          area: { ar: "10,000 م²", en: "10,000 sqm" },
          roi: { ar: "12.00% • استرداد 5 سنوات", en: "12.00% IRR • 5-Yr Payback" },
          extra: { ar: "شريك: وزارة الصحة + أوباز", en: "Partner: MOH + OPAZ" }
        },
        {
          id: "sp-4",
          sector: "logistics",
          wilayat: { ar: "ولاية صحار", en: "Sohar" },
          featured: true,
          title: { ar: "المركز اللوجستي المتكامل (النقل والتخزين والصناعات الخفيفة)", en: "Integrated Logistics, Warehousing & Light Industry Hub" },
          desc: {
            ar: "مركز لوجستي ضخم بولاية صحار يجمع بين أنشطة النقل والتخزين المبرد والجاف والصناعات الخفيفة لخدمة حركة ميناء صحار وسكة حديد حفيت.",
            en: "Major Sohar logistics hub uniting freight, warehousing, and light industries aligned with SOHAR Port & Hafeet Rail."
          },
          capital: { ar: "استثماري (تطوير متكامل)", en: "Investment (Master Development)" },
          area: { ar: "144,500 م²", en: "144,500 sqm" },
          roi: { ar: "قرب الميناء وسكة الحديد", en: "Port & Rail Proximity" },
          extra: { ar: "حزمة فرص شمال الباطنة", en: "North Al Batinah Portfolio" }
        }
      ]
    },
    {
      id: "sohar-industrial",
      icon: "🏭",
      name: { ar: "مدينة صحار الصناعية", en: "Sohar Industrial City" },
      fullName: { ar: "مدينة صحار الصناعية (مدائن)", en: "Sohar Industrial City (Madayn)" },
      tagline: {
        ar: "قلب التصنيع بـ 395 مشروعًا و2.36 مليار ر.ع استثمارات و43 فرصة بـ 275 مليون ر.ع",
        en: "Manufacturing powerhouse: 395 projects, OMR 2.36B investments & 43 forum deals"
      },
      description: {
        ar: "تُعد من أنشط المدن الصناعية في السلطنة بنسبة إشغال 72%، وتستفيد من القرب المباشر من صحار للألمنيوم، OQ، جندال شديد، وفالي للحديد لتوفير المواد الخام للصناعات التحويلية (الألمنيوم، الحديد، البلاستيك، الأغذية، وإعادة التدوير).",
        en: "With 72% occupancy and proximity to Sohar Aluminium, OQ, Jindal Shadeed, and Vale, it anchors downstream aluminum, steel, plastics, food, and recycling industries."
      },
      incentives: {
        ar: [
          "توفر المواد الخام محليًا (صحار للألمنيوم، OQ، جندال)",
          "دراسات أولية جاهزة لـ 43 فرصة صناعية (منتدى صحار 2026)",
          "عقود انتفاع طويلة الأمد وخدمات مركز «مسار»",
          "إعفاء جمركي على المعدات والمدخلات الصناعية"
        ],
        en: [
          "Local Feedstock (Sohar Aluminium, OQ, Jindal, OARC)",
          "43 Pre-Studied Opportunities (Suhar Forum 2026 — OMR 275M)",
          "Long-Term Land Usufruct & Masar One-Stop Center",
          "Customs Exemptions on Machinery & Raw Materials"
        ]
      },
      stats: [
        { value: "395", label: { ar: "مشروعًا قائمًا", en: "Active Projects" } },
        { value: "2.36B ر.ع", label: { ar: "حجم الاستثمارات", en: "Investments (OMR)" } },
        { value: "72%", label: { ar: "نسبة الإشغال", en: "Occupancy Rate" } },
        { value: "43 فرصة", label: { ar: "بقيمة 275 مليون ر.ع", en: "Worth OMR 275M" } }
      ],
      opportunities: [
        {
          id: "si-1",
          sector: "manufacturing",
          wilayat: { ar: "ولاية صحار", en: "Sohar" },
          featured: true,
          title: { ar: "مصنع الهياكل البنائية (الأبواب والنوافذ من الألمنيوم)", en: "Aluminum Architectural Structures, Doors & Windows Plant" },
          desc: {
            ar: "مصنع متخصص في صناعة هياكل المباني والأبواب والنوافذ لقطاع البناء بالشراكة الاستراتيجية مع صحار للألمنيوم وعُمان لدرفلة الألمنيوم ومدائن.",
            en: "High-return aluminum structural frames, doors & windows plant backed by Sohar Aluminium, OARC, and Madayn."
          },
          capital: { ar: "43 مليون ر.ع ($111.8M)", en: "OMR 43M ($111.8M)" },
          area: { ar: "مدينة صحار الصناعية", en: "Sohar Industrial City" },
          roi: { ar: "24.00% • استرداد 4 سنوات", en: "24.00% IRR • 4-Yr Payback" },
          extra: { ar: "صناعات الألمنيوم • شريك: صحار للألمنيوم", en: "Aluminum • Sohar Aluminium" }
        },
        {
          id: "si-2",
          sector: "manufacturing",
          wilayat: { ar: "ولاية صحار", en: "Sohar" },
          featured: true,
          title: { ar: "مصنع علب المشروبات من الألمنيوم", en: "Aluminum Beverage Cans Manufacturing Plant" },
          desc: {
            ar: "مصنع متخصص لإنتاج علب المشروبات الغازية والعصائر عالية الجودة للأسواق المحلية والعالمية بفترة استرداد قياسية (3 سنوات).",
            en: "High-speed aluminum beverage cans plant targeting GCC and global markets with a rapid 3-year payback."
          },
          capital: { ar: "29 مليون ر.ع ($75.4M)", en: "OMR 29M ($75.4M)" },
          area: { ar: "مدينة صحار الصناعية", en: "Sohar Industrial City" },
          roi: { ar: "20.00% • استرداد 3 سنوات", en: "20.00% IRR • 3-Yr Payback" },
          extra: { ar: "شريك: صحار للألمنيوم وOARC ومدائن", en: "Partner: Sohar Aluminium & OARC" }
        },
        {
          id: "si-3",
          sector: "manufacturing",
          wilayat: { ar: "ولاية صحار", en: "Sohar" },
          featured: true,
          title: { ar: "مصنع المبادلات الحرارية للأجهزة الإلكترونية", en: "Aluminum Heat Exchangers for Electronics Plant" },
          desc: {
            ar: "إنتاج المبادلات الحرارية المستخدمة في الهواتف والحواسيب والأجهزة الذكية بعائد داخلي مرتفع وفترة استرداد سنتين فقط!",
            en: "Precision aluminum heat exchangers for smartphones and computing devices with a remarkable 2-year payback."
          },
          capital: { ar: "1.9 مليون ر.ع ($4.94M)", en: "OMR 1.9M ($4.94M)" },
          area: { ar: "مدينة صحار الصناعية", en: "Sohar Industrial City" },
          roi: { ar: "22.00% • استرداد سنتين", en: "22.00% IRR • 2-Yr Payback" },
          extra: { ar: "صناعات الألمنيوم • تقنية متقدمة", en: "Aluminum • High-Tech" }
        },
        {
          id: "si-4",
          sector: "manufacturing",
          wilayat: { ar: "ولاية صحار", en: "Sohar" },
          featured: false,
          title: { ar: "وحدة تصنيع ألواح الألمنيوم المركبة (ACP)", en: "Aluminum Composite Panels (ACP) Plant" },
          desc: {
            ar: "مصنع لتصنيع ألواح الكسوة المعمارية والأسقف المعلقة واللافتات بطاقة 2,400–3,000 طن سنويًا و60 فرصة عمل.",
            en: "ACP sheets for architectural cladding, signage & facades (2,400–3,000 tons/yr, 60 jobs)."
          },
          capital: { ar: "2.38 مليون ر.ع ($6.19M)", en: "OMR 2.38M ($6.19M)" },
          area: { ar: "10,000 م²", en: "10,000 sqm" },
          roi: { ar: "16.81% • استرداد 6 سنوات", en: "16.81% IRR • 6-Yr Payback" },
          extra: { ar: "العمالة: 60 • السعة: 2,400 طن/سنة", en: "60 Jobs • 2,400 tons/yr" }
        },
        {
          id: "si-5",
          sector: "manufacturing",
          wilayat: { ar: "ولاية صحار", en: "Sohar" },
          featured: true,
          title: { ar: "مصنع صلب الحديد (Mild Steel Billets) ومواسير الفولاذ للغاز", en: "Mild Steel Billets & Stainless Welded Pipes (LNG)" },
          desc: {
            ar: "صناعات حديدية استراتيجية تشمل مصنع كتل فولاذية (600 ألف طن سنويًا / 77.5 مليون ر.ع) ووحدة مواسير فولاذ غير قابل للصدأ للغاز المسال (35.6 مليون ر.ع).",
            en: "Anchor steel opportunities: Mild Steel Billets (600K tons/yr, OMR 77.5M) & LMSS Stainless Pipes for LNG (OMR 35.6M, 17% IRR)."
          },
          capital: { ar: "35.6 - 77.5 مليون ر.ع", en: "OMR 35.6M – 77.5M" },
          area: { ar: "80,000 - 100,000 م²", en: "80,000 – 100,000 sqm" },
          roi: { ar: "14.66% - 17.00% IRR", en: "14.66% – 17.00% IRR" },
          extra: { ar: "العمالة: 166 – 207 • شريك: مدائن", en: "166–207 Jobs • Madayn" }
        },
        {
          id: "si-6",
          sector: "manufacturing",
          wilayat: { ar: "ولاية صحار", en: "Sohar" },
          featured: true,
          title: { ar: "مصنع القضبان والبروفيلات النحاسية", en: "Copper Busbars & Profiles Manufacturing Plant" },
          desc: {
            ar: "إنتاج قضبان وبروفيلات النحاس المستخدمة في الطاقة الكهربائية والاتصالات والبناء بطاقة 13,500 كم وسوق محلي يقدر بـ 60 مليون ر.ع.",
            en: "Copper busbars & profiles for power, telecom & construction (13,500 km capacity, OMR 60M local market)."
          },
          capital: { ar: "3.2 مليون ر.ع", en: "OMR 3.2M" },
          area: { ar: "2,000 م²", en: "2,000 sqm" },
          roi: { ar: "22.72% IRR", en: "22.72% IRR" },
          extra: { ar: "العمالة: 60 • وزارة التجارة والصناعة", en: "60 Jobs • MOCIIP Study" }
        },
        {
          id: "si-7",
          sector: "manufacturing",
          wilayat: { ar: "ولاية صحار", en: "Sohar" },
          featured: false,
          title: { ar: "تصنيع الإضافات البوليمرية (Polymer Additives)", en: "Polymer Additives Manufacturing Plant" },
          desc: {
            ar: "مصنع متخصص لإنتاج إضافات البوليمرات التي تحسّن خصائص البلاستيك وتطيل عمره بالشراكة مع جهاز الاستثمار العُماني ومدائن.",
            en: "High-margin specialty polymer additives (1,000 tons/yr) backed by Oman Investment Authority & Madayn."
          },
          capital: { ar: "9 مليون ر.ع ($23.4M)", en: "OMR 9M ($23.4M)" },
          area: { ar: "2,500 م²", en: "2,500 sqm" },
          roi: { ar: "24.00% • استرداد 5 سنوات", en: "24.00% IRR • 5-Yr Payback" },
          extra: { ar: "الصناعات البلاستيكية • شريك: OIA ومدائن", en: "Plastics • OIA & Madayn" }
        },
        {
          id: "si-8",
          sector: "manufacturing",
          wilayat: { ar: "ولاية صحار", en: "Sohar" },
          featured: false,
          title: { ar: "وحدة تصنيع حبوب الإفطار والحليب المبخر والمكثف", en: "Breakfast Cereals & Evaporated/Condensed Milk Plants" },
          desc: {
            ar: "فرصتان غذائيتان جاهزتان لإحلال الواردات بعائد يصل إلى 20.5% لحبوب الإفطار (736 ألف ر.ع) و12.4% للحليب المبخر والمكثف (2.95 مليون ر.ع).",
            en: "Import-substitution food deals: Breakfast Cereals (OMR 736K, 20.5% IRR) & Evaporated/Condensed Milk (OMR 2.95M, 6,500 tons/yr)."
          },
          capital: { ar: "736 ألف - 2.95 مليون ر.ع", en: "OMR 736K – 2.95M" },
          area: { ar: "3,000 - 8,000 م²", en: "3,000 – 8,000 sqm" },
          roi: { ar: "12.4% - 20.5% IRR", en: "12.4% – 20.5% IRR" },
          extra: { ar: "الصناعات الغذائية • شريك: مدائن", en: "Food Industry • Madayn" }
        },
        {
          id: "si-9",
          sector: "manufacturing",
          wilayat: { ar: "ولاية صحار", en: "Sohar" },
          featured: true,
          title: { ar: "مصنع إعادة تدوير خردة الألمنيوم وألياف PET", en: "Aluminum Scrap & PET Bottle Fiber Recycling Plants" },
          desc: {
            ar: "مشاريع اقتصاد دائري عالية الجدوى: إعادة تدوير خردة الألمنيوم (3 مليون ر.ع / عائد 20% / استرداد 3 سنوات) وألياف البوليستر من زجاجات PET (919 ألف ر.ع / 60 وظيفة).",
            en: "Circular economy plants: Aluminum scrap recycling (OMR 3M, 20% IRR, 3-yr payback) & PET-to-Polyester fiber (OMR 919K, 60 jobs)."
          },
          capital: { ar: "919 ألف - 3 مليون ر.ع", en: "OMR 919K – 3M" },
          area: { ar: "10,000 م²", en: "10,000 sqm" },
          roi: { ar: "15.15% - 20.00% IRR", en: "15.15% – 20.00% IRR" },
          extra: { ar: "إعادة التدوير والبيئة • مدائن", en: "Recycling & Green • Madayn" }
        },
        {
          id: "si-10",
          sector: "manufacturing",
          wilayat: { ar: "ولاية صحار", en: "Sohar" },
          featured: false,
          title: { ar: "أنابيب PP-R وعازل الصوف الزجاجي ومصنع البيتومين", en: "PP-R Pipes, Glass Wool Insulation & Bitumen Plants" },
          desc: {
            ar: "مجموعة صناعات بناء وبنية تحتية: أنابيب بولي بروبيلين (1.318 مليون ر.ع / عائد 18.7%)، البيتومين (1.2 مليون ر.ع / 13.86%)، والصوف الزجاجي (7.16 مليون ر.ع).",
            en: "Construction & infra cluster: PP-R pipes (OMR 1.32M, 18.7% IRR), Bitumen waterproofing (OMR 1.2M), and Glass Wool (OMR 7.16M)."
          },
          capital: { ar: "1.2 - 7.16 مليون ر.ع", en: "OMR 1.2M – 7.16M" },
          area: { ar: "3,500 - 5,000 م²", en: "3,500 – 5,000 sqm" },
          roi: { ar: "12.0% - 18.7% IRR", en: "12.0% – 18.7% IRR" },
          extra: { ar: "صناعات داعمة للإنشاءات • مدائن", en: "Construction Materials • Madayn" }
        }
      ]
    },
    {
      id: "suwaiq-industrial",
      icon: "🚢",
      name: { ar: "مدينة السويق الصناعية", en: "Al Suwaiq Industrial City" },
      fullName: { ar: "السويق الصناعية وميناء السويق", en: "Al Suwaiq Industrial City & Suwaiq Port" },
      tagline: {
        ar: "موقع استراتيجي بين مسقط وصحار يجمع الصناعات الخفيفة وميناء السويق والسياحة الترفيهية",
        en: "Strategic midpoint between Muscat & Sohar uniting port logistics, SMEs & leisure"
      },
      description: {
        ar: "تتميز ولاية السويق بموقعها الحيوي بين مسقط وصحار وبقربها من ميناء السويق (مناولة 678 ألف طن عبر 1,036 سفينة سنويًا) وطريق الباطنة الساحلي والسريع، ما يجعلها مثالية للصناعات الغذائية والسمكية واللوجستية والترفيهية.",
        en: "Positioned midway between Muscat and Sohar next to Suwaiq Port (678K tons & 1,036 vessels/yr) and the Batinah Expressway, ideal for food/marine industries, logistics, and family entertainment."
      },
      incentives: {
        ar: [
          "قرب مباشر من ميناء السويق (أرصفة 300 متر)",
          "اتصال بالطريق الساحلي وطريق الباطنة السريع",
          "تكاليف تشغيلية وأراضٍ صناعية تنافسية",
          "فرص جاهزة بدراسة جدوى (مشروع الحديقة المائية)"
        ],
        en: [
          "Adjacent to Suwaiq Port (300m Berths, 10K DWT Ships)",
          "Connected to Batinah Coastal Road & Expressway",
          "Competitive Land & Operational Costs",
          "Feasibility-Ready Flagship Leisure Opportunity"
        ]
      },
      stats: [
        { value: "678K طن", label: { ar: "مناولة ميناء السويق", en: "Suwaiq Port Cargo" } },
        { value: "1,036", label: { ar: "سفينة سنويًا", en: "Annual Ships" } },
        { value: "300 م", label: { ar: "أرصفة الرسو", en: "Quay Length" } },
        { value: "148K م²", label: { ar: "الحديقة المائية", en: "Waterpark Area" } }
      ],
      opportunities: [
        {
          id: "sq-1",
          sector: "tourism",
          wilayat: { ar: "ولاية السويق", en: "Al Suwaiq" },
          featured: true,
          title: { ar: "مشروع الحديقة المائية بولاية السويق (دراسة جدوى جاهزة)", en: "Al Suwaiq Waterpark & Leisure Complex (Feasibility Ready)" },
          desc: {
            ar: "فرصة استثمارية متكاملة بالقرب من حديقة السويق العامة تضم أنشطة مائية وترفيهية وتجارية وسياحية تخدم سكان شمال وجنوب الباطنة، وتتوفر لها دراسة جدوى جاهزة.",
            en: "Flagship waterpark, entertainment, and retail destination next to Al Suwaiq Public Park with a completed feasibility study."
          },
          capital: { ar: "استثماري • دراسة جدوى متوفرة ✓", en: "Feasibility Study Available ✓" },
          area: { ar: "148,000 م²", en: "148,000 sqm" },
          roi: { ar: "طلب عائلي مرتفع بالباطنة", en: "High Family Leisure Demand" },
          extra: { ar: "دراسة الجدوى: نعم ✓", en: "Feasibility: Yes ✓" }
        },
        {
          id: "sq-2",
          sector: "logistics",
          wilayat: { ar: "ولاية السويق", en: "Al Suwaiq" },
          featured: false,
          title: { ar: "مستودعات مبردة ومجمع لوجستي لخدمة ميناء السويق", en: "Cold Storage & Port-Linked Logistics Park" },
          desc: {
            ar: "تطوير مستودعات تخزين ومناولة للبضائع الغذائية والسمكية والزراعية للاستفادة من حركة ميناء السويق والخط الساحلي الجديد.",
            en: "Cold-chain warehousing and agri-marine cargo handling serving Suwaiq Port's 678K tons/year throughput."
          },
          capital: { ar: "500 ألف - 2 مليون ر.ع", en: "OMR 500K – 2M" },
          area: { ar: "15,000 م²", en: "15,000 sqm" },
          roi: { ar: "16% - 19% تقديري", en: "16% – 19% Est. IRR" },
          extra: { ar: "ربط مباشر بميناء السويق", en: "Direct Suwaiq Port Link" }
        },
        {
          id: "sq-3",
          sector: "manufacturing",
          wilayat: { ar: "ولاية السويق", en: "Al Suwaiq" },
          featured: false,
          title: { ar: "مجمع الصناعات السمكية وتعبئة المنتجات البحرية والغذائية", en: "Marine Processing & Agri-Food Packaging Complex" },
          desc: {
            ar: "منشأة لتجهيز وتجميد وتعبئة الأسماك والمنتجات الزراعية للاستفادة من الموقع الساحلي ووفرة الإنتاج المحلي في السويق والخابورة.",
            en: "Fisheries processing, freezing, and food packaging leveraging Al Suwaiq's maritime and agricultural base."
          },
          capital: { ar: "400 ألف - 1.5 مليون ر.ع", en: "OMR 400K – 1.5M" },
          area: { ar: "8,000 م²", en: "8,000 sqm" },
          roi: { ar: "15% - 18% تقديري", en: "15% – 18% Est. IRR" },
          extra: { ar: "قطاع الأمن الغذائي والسمكي", en: "Food & Fisheries Sector" }
        }
      ]
    },
    {
      id: "sohar-future",
      icon: "🏙️",
      name: { ar: "مدينة صحار المستقبلية", en: "Sohar Future City" },
      fullName: { ar: "مدينة صحار المستقبلية ومشروع ضفاف", en: "Sohar Future City & Dhifaf Masterplan" },
      tagline: {
        ar: "أضخم مشاريع التطوير العقاري والسياحي والمالي والرياضي وإكسبو المعارض في صحار",
        en: "Premier real estate, financial district, Expo, luxury hospitality & sports masterplan"
      },
      description: {
        ar: "وجهة عمرانية واستثمارية حديثة تقود التطوير العقاري والسياحي والرياضي في شمال الباطنة (بما فيها مشروع ضفاف على مجرى وادي صلان والواجهة البحرية) عبر فرص كبرى بملايين الأمتار المربعة.",
        en: "Next-generation urban hub spearheading real estate, luxury tourism, MICE/Expo, financial centers, and sports infrastructure including the landmark Dhifaf waterfront project."
      },
      incentives: {
        ar: [
          "مساحات تطوير عقاري وسياحي كبرى على الواجهة البحرية ووادي صلان",
          "تنوع فريد: مال وأعمال، إكسبو معارض، فنادق عالمية، ورياضة",
          "تخدم كثافة سكانية متنامية تتجاوز 1.3 مليون نسمة في 2040",
          "جاذبية عالية للاستثمار العقاري الفاخر والسياحة العلاجية"
        ],
        en: [
          "Prime Waterfront & Wadi Sallan Master-Planned Plots",
          "Diverse Asset Classes: Finance, Expo, Luxury Hotels & Sports",
          "Serving a Growing 1.3M+ Population Catchment by 2040",
          "High Appeal for Luxury Real Estate & Wellness Tourism"
        ]
      },
      stats: [
        { value: "419K م²", label: { ar: "مجمع ضفاف متعدد الاستعمال", en: "Dhifaf Mixed-Use" } },
        { value: "241K م²", label: { ar: "مجمع الأنشطة الرياضية", en: "Sports Complex" } },
        { value: "204K م²", label: { ar: "إكسبو (مجمع المعارض)", en: "Expo Center" } },
        { value: "198K م²", label: { ar: "مراكز المال والأعمال", en: "Financial District" } }
      ],
      opportunities: [
        {
          id: "sf-1",
          sector: "realestate",
          wilayat: { ar: "ولاية صحار", en: "Sohar" },
          featured: true,
          title: { ar: "مجمع ضفاف متعدد الاستعمالات (سكني وتجاري)", en: "Dhifaf Mixed-Use Residential & Commercial Complex" },
          desc: {
            ar: "مجمع سكني وتجاري متكامل مع استخدامات إضافية يقع في مدخل مشروع ضفاف بولاية صحار على مساحة شاسعة لتطوير حي عصري متكامل.",
            en: "Flagship mixed-use residential and commercial district anchoring the gateway to Sohar's Dhifaf project."
          },
          capital: { ar: "تطوير عقاري رئيسي", en: "Flagship Real Estate" },
          area: { ar: "419,580 م²", en: "419,580 sqm" },
          roi: { ar: "موقع واجهي بمشروع ضفاف", en: "Prime Dhifaf Gateway" },
          extra: { ar: "النوع: استثماري • التطوير العقاري", en: "Type: Investment • Real Estate" }
        },
        {
          id: "sf-2",
          sector: "realestate",
          wilayat: { ar: "ولاية صحار", en: "Sohar" },
          featured: true,
          title: { ar: "إكسبو (مجمع المعارض والمؤتمرات) ومراكز المال والأعمال", en: "Sohar Expo Center & Financial Business District" },
          desc: {
            ar: "فرصتان محوريتان ضمن مشروع ضفاف: مجمع إكسبو للمؤتمرات والمهرجانات (204,200 م²) ومنطقة مراكز المال والأعمال والمصارف (198,530 م²).",
            en: "Two landmark commercial hubs inside Dhifaf: Multi-purpose Expo & Conferences Center (204,200 sqm) & Financial District (198,530 sqm)."
          },
          capital: { ar: "استثمار عقاري ومالي", en: "Commercial & MICE Investment" },
          area: { ar: "204,200 + 198,530 م²", en: "204,200 + 198,530 sqm" },
          roi: { ar: "عاصمة الأعمال بشمال الباطنة", en: "North Al Batinah CBD" },
          extra: { ar: "متاح أيضًا: المراكز التعليمية (178,490 م²)", en: "Also: Education Hub (178,490 sqm)" }
        },
        {
          id: "sf-3",
          sector: "sports",
          wilayat: { ar: "ولاية صحار", en: "Sohar" },
          featured: true,
          title: { ar: "مجمع الأنشطة الرياضية بولاية صحار", en: "Sohar Multi-Sport Activities & Stadium Complex" },
          desc: {
            ar: "منطقة مخصصة لإنشاء مجموعة متكاملة من الملاعب والأكاديميات والمرافق الرياضية لمختلف الرياضات تخدم شباب المحافظة والبطولات الإقليمية.",
            en: "Dedicated master-planned sports zone for multi-sport fields, academies, and regional tournaments."
          },
          capital: { ar: "استثمار رياضي وترفيهي", en: "Sports & Leisure Investment" },
          area: { ar: "241,230 م²", en: "241,230 sqm" },
          roi: { ar: "أكبر كثافة شبابية بالسلطنة", en: "Oman's Largest Youth Base" },
          extra: { ar: "القطاع: الرياضة • ولاية صحار", en: "Sector: Sports • Sohar" }
        },
        {
          id: "sf-4",
          sector: "tourism",
          wilayat: { ar: "ولاية صحار", en: "Sohar" },
          featured: true,
          title: { ar: "فنادق عالمية فاخرة ومنتزهات عائلية (مشروع ضفاف)", en: "Luxury International Hotels & Family Parks (Dhifaf)" },
          desc: {
            ar: "منطقة مخصصة لإنشاء فنادق عالمية فاخرة (131,090 م²) متكاملة مع منطقة المنتزهات والحدائق العائلية (222,075 م²) ومنطقة المطاعم (375,370 م²).",
            en: "Luxury 5-star hotel district (131,090 sqm) integrated with family parks (222,075 sqm) and waterfront dining promenades."
          },
          capital: { ar: "ضيافة وسياحة عالمية", en: "Luxury Hospitality" },
          area: { ar: "131,090 م² (فنادق)", en: "131,090 sqm (Hotels)" },
          roi: { ar: "نمو سياحة الأعمال والترفيه", en: "Business & Leisure Growth" },
          extra: { ar: "إطلالة بحرية وقناة وادي صلان", en: "Sea & Wadi Sallan Canal View" }
        },
        {
          id: "sf-5",
          sector: "tourism",
          wilayat: { ar: "ولاية صحار", en: "Sohar" },
          featured: false,
          title: { ar: "منطقة السياحة العلاجية، المطاعم الفاخرة، وأكواخ الواجهة البحرية", en: "Wellness Tourism, VIP Fine Dining & Beachfront Cabins" },
          desc: {
            ar: "باقة مشاريع بحرية نوعية في مصب وادي صلان: السياحة العلاجية والاستشفائية (4,480 م²)، المطاعم الفاخرة VIP (35,300 م²)، الأنشطة المائية (4,450 م²)، وأكواخ الواجهة البحرية (3,320 م²).",
            en: "Boutique coastal cluster at Wadi Sallan estuary: Wellness resorts (4,480 sqm), VIP dining (35,300 sqm), water sports (4,450 sqm) & cabins (3,320 sqm)."
          },
          capital: { ar: "فرص سياحية نوعية بإطلالة بحرية", en: "Boutique Seafront Deals" },
          area: { ar: "3,320 - 35,300 م²", en: "3,320 – 35,300 sqm" },
          roi: { ar: "إطلالة مباشرة على البحر", en: "Direct Beachfront Access" },
          extra: { ar: "متاح أيضًا: الشاليهات السياحية (91,965 م²)", en: "Also: Tourist Chalets (91,965 sqm)" }
        },
        {
          id: "sf-6",
          sector: "sports",
          wilayat: { ar: "ولاية صحار", en: "Sohar" },
          featured: false,
          title: { ar: "منطقة الأنشطة المائية والرياضات البحرية", en: "Marine & Water Sports Activities Hub" },
          desc: {
            ar: "منطقة مخصصة للأنشطة المائية والرياضات البحرية والترفيه السياحي المرتبط بالبحر على الواجهة البحرية بولاية صحار.",
            en: "Dedicated beachfront hub for water sports, sailing, and marine recreation on Sohar's waterfront."
          },
          capital: { ar: "استثمار رياضي وبحري مرن", en: "Flexible Marine Sports Deal" },
          area: { ar: "4,450 م²", en: "4,450 sqm" },
          roi: { ar: "رأس مال مرن وموسم ممتد", en: "Flexible Capital • Year-Round" },
          extra: { ar: "القطاع: الرياضة والسياحة البحرية", en: "Sector: Sports & Marine" }
        }
      ]
    },
    {
      id: "saham-agri",
      icon: "🌱",
      name: { ar: "مدينة صحم الزراعية", en: "Saham Agricultural City" },
      fullName: { ar: "مدينة صحم الزراعية ومشاريع السياحة الريفية وكورنيش صحم", en: "Saham Agricultural City, Agritourism & Saham Corniche" },
      tagline: {
        ar: "مركز الأمن الغذائي والزراعة الذكية والسياحة الزراعية والريفية وتطوير كورنيش صحم",
        en: "Food security, smart farming, Agritourism, rural hospitality & Saham Corniche"
      },
      description: {
        ar: "تجمع مدينة صحم الزراعية والمناطق الريفية المجاورة في شمال الباطنة بين الزراعة الحديثة والأمن الغذائي وتجارب السياحة الزراعية (من الحصاد إلى المائدة) إضافة إلى تطوير الواجهة البحرية لكورنيش صحم ومشاريع القصبية والدرة بالخابورة.",
        en: "Unites modern agri-tech and food security with farm-to-table Agritourism, rural hospitality resorts, Saham Corniche waterfront, and Al Khaburah's Al Qasbiyah & Al Durrah developments."
      },
      incentives: {
        ar: [
          "تربة زراعية خصبة وقرب من أسواق الاستهلاك والموانئ",
          "مساحات واسعة للسياحة الزراعية والقرى الريفية (~900 ألف م²)",
          "تمويل ميسّر للمشاريع الزراعية عبر بنك التنمية العُماني",
          "مشاريع واجهة بحرية متميزة في كورنيش صحم (73,200 م²)"
        ],
        en: [
          "Fertile Agri Belt Close to Consumption & Export Ports",
          "~900,000 sqm for Agritourism & Rural Hospitality",
          "Subsidized Agri-Financing via Oman Development Bank",
          "73,200 sqm Waterfront Plots at Saham Corniche"
        ]
      },
      stats: [
        { value: "290K م²", label: { ar: "منطقة السياحة الزراعية", en: "Agritourism Zone" } },
        { value: "295K م²", label: { ar: "القرية السياحية الريفية", en: "Rural Tourism Village" } },
        { value: "314K م²", label: { ar: "فنادق الضيافة الريفية", en: "Rural Hospitality" } },
        { value: "73.2K م²", label: { ar: "كورنيش صحم (1 و 2)", en: "Saham Corniche (1&2)" } }
      ],
      opportunities: [
        {
          id: "sa-1",
          sector: "agriculture",
          wilayat: { ar: "ولاية صحم / صحار", en: "Saham / Sohar" },
          featured: true,
          title: { ar: "منطقة السياحة الزراعية (Agritourism — من الحصاد إلى المائدة)", en: "Agritourism Zone (Farm-to-Table Experience)" },
          desc: {
            ar: "منطقة شاسعة تجمع الفرص الزراعية والسياحية للاستفادة من المحاصيل اليومية وتقديم تجربة الحصاد إلى المائدة للزوار والسياح.",
            en: "Expansive agricultural & tourism destination transforming daily farm harvests into authentic farm-to-table visitor experiences."
          },
          capital: { ar: "استثمار زراعي وسياحي", en: "Agri & Tourism Investment" },
          area: { ar: "290,280 م²", en: "290,280 sqm" },
          roi: { ar: "دعم بنك التنمية والأمن الغذائي", en: "ODB & Food Security Backed" },
          extra: { ar: "القطاع: الزراعة والسياحة", en: "Sector: Agriculture & Tourism" }
        },
        {
          id: "sa-2",
          sector: "agriculture",
          wilayat: { ar: "ولاية صحم / صحار", en: "Saham / Sohar" },
          featured: true,
          title: { ar: "القرية السياحية الريفية وفنادق الضيافة الريفية", en: "Rural Tourism Village & Boutique Rural Hospitality" },
          desc: {
            ar: "مشروعان متكاملان يقدمان ملامح القرى العُمانية الريفية عبر أنشطة زراعية وسكنية (295,560 م²) ونُزُل ضيافة ريفية محدودة الغرف (314,490 م²).",
            en: "Dual rural projects showcasing Omani agricultural heritage (295,560 sqm) and low-density rural hospitality lodges (314,490 sqm)."
          },
          capital: { ar: "تطوير زراعي وريفي متكامل", en: "Rural Heritage Development" },
          area: { ar: "295,560 + 314,490 م²", en: "295,560 + 314,490 sqm" },
          roi: { ar: "تجربة ثقافية وبيئية فريدة", en: "Unique Cultural Eco-Tourism" },
          extra: { ar: "القطاع: الزراعة والسياحة", en: "Sector: Agriculture & Tourism" }
        },
        {
          id: "sa-3",
          sector: "realestate",
          wilayat: { ar: "ولاية صحم", en: "Saham" },
          featured: true,
          title: { ar: "المنطقة الاستثمارية بكورنيش صحم (المرحلتان 1 و 2)", en: "Saham Corniche Waterfront Investment Zones (1 & 2)" },
          desc: {
            ar: "مجموعة قطع أراضٍ متميزة للاستثمار في الأنشطة السياحية والتجارية والسكنية ضمن مشروع تطوير الواجهة البحرية لولاية صحم (32,000 م² + 41,200 م²).",
            en: "Prime seafront plots for mixed tourism, commercial, and residential development along Saham Corniche (32,000 + 41,200 sqm)."
          },
          capital: { ar: "تطوير واجهة بحرية", en: "Waterfront Mixed-Use" },
          area: { ar: "73,200 م² إجمالي", en: "73,200 sqm Total" },
          roi: { ar: "إطلالة بحرية مباشرة بصحم", en: "Direct Saham Seafront" },
          extra: { ar: "القطاع: التطوير العقاري والسياحة", en: "Sector: Real Estate & Tourism" }
        },
        {
          id: "sa-4",
          sector: "tourism",
          wilayat: { ar: "ولاية الخابورة", en: "Al Khaburah" },
          featured: false,
          title: { ar: "مشروع القصبية (منتجع بحري، تجاري، وترفيهي) ومشروع الدرة", en: "Al Qasbiyah Resort & Al Durrah Heritage Hub (Al Khaburah)" },
          desc: {
            ar: "حزمة فرص متميزة بالخابورة: منتجع خور القصبية (67,764 م²)، المنطقة التجارية السكنية بوادي الحواسنة (116,165 م²)، والمنطقة الترفيهية (52,864 م²)، بالإضافة إلى النزل والسوق التراثي بمشروع الدرة.",
            en: "Al Khaburah portfolio: Khor Al Qasbiyah beachfront resort (67,764 sqm), mixed-use commercial (116,165 sqm), leisure park (52,864 sqm) & Al Durrah heritage souq/lodge."
          },
          capital: { ar: "فرص متعددة (صغيرة وكبيرة)", en: "Multi-Scale Opportunities" },
          area: { ar: "1,030 - 116,165 م²", en: "1,030 – 116,165 sqm" },
          roi: { ar: "إطلالة على البحر وخور القصبية", en: "Sea & Creek Waterfront" },
          extra: { ar: "ولاية الخابورة • سياحة وعقار", en: "Al Khaburah • Tourism & RE" }
        }
      ]
    },
    {
      id: "sohar-airport",
      icon: "✈️",
      name: { ar: "مدينة مطار صحار", en: "Sohar Airport City" },
      fullName: { ar: "مدينة مطار صحار وشمال المحافظة (لوى وشناص)", en: "Sohar Airport City & Northern Corridor (Liwa & Shinas)" },
      tagline: {
        ar: "بوابة الطيران والشحن الجوي والتدريب الجوي مع مشاريع لوى وشناص الحيوية",
        en: "Aviation, air cargo & pilot training hub paired with Liwa & Shinas projects"
      },
      description: {
        ar: "ترتكز على مطار صحار (سعة 300 ألف مسافر) وأكاديمية عُمان للطيران (70 ألف م²)، وترتبط مباشرة بممر الشمال الحيوي في ولايتي لوى (ممشى الطيب) وشناص (الواجهة البحرية وميناء شناص ومنفذ خطمة الملاحة).",
        en: "Anchored by Sohar Airport (300K pax capacity) and Oman Aviation Academy (70,000 sqm), directly serving the northern corridor of Liwa (Al Tayeb Walk) and Shinas (Waterfront, Shinas Port & Khatmat Malaha border)."
      },
      incentives: {
        ar: [
          "مطار دولي بسعة 300 ألف مسافر وأكاديمية طيران بـ 70 ألف م²",
          "قرب من منفذ خطمة الملاحة وميناء شناص وسكة حديد حفيت",
          "فرص رياضية وترفيهية كبرى بممشى الطيب بلوى (86,808 م²)",
          "16 فرصة سياحية وتجارية جاهزة بالواجهة البحرية بشناص"
        ],
        en: [
          "300K-Pax Airport & 70,000 sqm Oman Aviation Academy",
          "Near Khatmat Malaha Border, Shinas Port & Hafeet Rail",
          "86,808 sqm Sports & Retail Deals at Al Tayeb Walk (Liwa)",
          "16 Ready Waterfront Deals Next to Shinas Fort & Port"
        ]
      },
      stats: [
        { value: "300K", label: { ar: "سعة مطار صحار", en: "Airport Capacity" } },
        { value: "70K م²", label: { ar: "أكاديمية الطيران", en: "Aviation Academy" } },
        { value: "62.8K م²", label: { ar: "مركز رياضي بلوى", en: "Liwa Sports Hub" } },
        { value: "16 فرصة", label: { ar: "الواجهة البحرية بشناص", en: "Shinas Waterfront" } }
      ],
      opportunities: [
        {
          id: "ap-1",
          sector: "logistics",
          wilayat: { ar: "ولاية صحار", en: "Sohar" },
          featured: true,
          title: { ar: "قرية الشحن الجوي وخدمات صيانة الطائرات (MRO) والضيافة", en: "Air Cargo Village, MRO Aviation Services & Airport Hotel" },
          desc: {
            ar: "استثمار نوعي بمحيط مطار صحار وأكاديمية عُمان للطيران يغطي الشحن الجوي السريع، اللوجستيات، وفنادق رجال الأعمال وطلبة الطيران.",
            en: "Strategic airport-city investment in express air cargo, aviation MRO support, and business/academy hospitality."
          },
          capital: { ar: "1.5 - 5 مليون ر.ع", en: "OMR 1.5M – 5M" },
          area: { ar: "25,000 م²", en: "25,000 sqm" },
          roi: { ar: "تكامل جوي وبحري وسككي", en: "Air-Sea-Rail Multimodal Hub" },
          extra: { ar: "مدينة مطار صحار • اللوجستيات", en: "Sohar Airport City • Logistics" }
        },
        {
          id: "ap-2",
          sector: "sports",
          wilayat: { ar: "ولاية لوى", en: "Liwa" },
          featured: true,
          title: { ar: "مركز الأنشطة الترفيهية والرياضية (ممشى الطيب المستدام)", en: "Sports & Entertainment Center (Al Tayeb Sustainable Walk)" },
          desc: {
            ar: "مركز متكامل بمدينة الطيب بولاية لوى يتضمن ملاعب رياضية ومماشي وأنشطة ترفيهية وتجارية ومسرحًا مفتوحًا، بالإضافة إلى منطقتين للمطاعم والأنشطة التجارية (24,001 م²).",
            en: "Integrated sports & leisure center in Liwa featuring sports fields, walkways, retail, and an open-air theater alongside 24,001 sqm F&B zones."
          },
          capital: { ar: "استثمار رياضي وترفيهي", en: "Sports & F&B Investment" },
          area: { ar: "62,807 م²", en: "62,807 sqm" },
          roi: { ar: "نمو عمراني متسارع بمدينة الطيب", en: "Fast-Growing Al Tayeb City" },
          extra: { ar: "القطاع: الرياضة • ولاية لوى", en: "Sector: Sports • Liwa" }
        },
        {
          id: "ap-3",
          sector: "tourism",
          wilayat: { ar: "ولاية شناص", en: "Shinas" },
          featured: true,
          title: { ar: "المشروع التجاري السياحي الترفيهي والنزل التراثي (واجهة شناص)", en: "Shinas Waterfront Commercial/Hotel Complex & Heritage Lodge" },
          desc: {
            ar: "مشروعان رئيسيان بجوار حصن شناص وقرب ميناء شناص: مجمع تجاري/فندقي وترفيهي من طابقين (5,090 م²) ونزل تراثي بغرف فندقية (1,083 م² أرض / 2,166 م² بناء).",
            en: "Two prime deals next to Shinas Fort & Port: 2-story retail/hotel/leisure center (5,090 sqm) & Heritage Lodge (2,166 sqm BUA)."
          },
          capital: { ar: "استثمار سياحي وتجاري", en: "Tourism & Retail Deal" },
          area: { ar: "5,090 + 1,083 م²", en: "5,090 + 1,083 sqm" },
          roi: { ar: "قرب ميناء شناص ومنفذ خطمة الملاحة", en: "Near Shinas Port & UAE Border" },
          extra: { ar: "متاح أيضًا: 8 مطاعم و6 مقاهٍ على الواجهة", en: "Also: 8 Restaurants & 6 Cafes" }
        },
        {
          id: "ap-4",
          sector: "manufacturing",
          wilayat: { ar: "ولاية شناص", en: "Shinas" },
          featured: false,
          title: { ar: "وحدة تصنيع أسلاك الربط الفولاذية (دراسة وزارة التجارة)", en: "Steel Binding Wire Manufacturing Unit (MOCIIP)" },
          desc: {
            ar: "فرصة صناعية مدروسة في ولاية شناص لإنتاج أسلاك الربط لقطاع البناء بسعة 816 طن سنويًا و14 وظيفة، برأس مال مرن جدًا.",
            en: "Pre-studied industrial unit in Shinas producing construction binding wire (816 tons/yr, 14 jobs) with accessible capital."
          },
          capital: { ar: "174 ألف ر.ع", en: "OMR 174K" },
          area: { ar: "1,300 م²", en: "1,300 sqm" },
          roi: { ar: "15.51% IRR", en: "15.51% IRR" },
          extra: { ar: "ولاية شناص • دراسة وزارة التجارة", en: "Shinas • MOCIIP Study" }
        }
      ]
    }
  ],

  /* ----------------------------------------------------------
     5. فرص وبرامج المستثمر العُماني في شمال الباطنة
     ---------------------------------------------------------- */
  omaniPrograms: [
    {
      icon: "🏦",
      title: { ar: "بنك التنمية العُماني (ODB)", en: "Oman Development Bank (ODB)" },
      desc: {
        ar: "قروض تنموية ميسرة بفوائد مدعومة للمشاريع الصناعية والزراعية والسمكية والسياحية في جميع ولايات شمال الباطنة.",
        en: "Subsidized development loans for industrial, agricultural, fisheries, and tourism projects across all 6 wilayats."
      },
      highlight: { ar: "تمويل ميسّر حتى 80% وفترات سماح مرنة", en: "Up to 80% Soft Financing & Grace Periods" }
    },
    {
      icon: "🚀",
      title: { ar: "هيئة تنمية المؤسسات (ريادة)", en: "SMEs Authority (Riyada)" },
      desc: {
        ar: "امتيازات لحاملي بطاقة ريادة تشمل أولوية الأراضي بالانتفاع في مدينة صحار والسويق الصناعية، وإعفاءات رسوم و10% من المناقصات.",
        en: "Riyada Card perks: priority usufruct plots in Sohar & Suwaiq industrial zones, fee waivers, and 10% public tenders."
      },
      highlight: { ar: "حاضنات ومسرّعات أعمال وإعفاءات رسوم", en: "Incubators, Accelerators & Fee Waivers" }
    },
    {
      icon: "🏛️",
      title: { ar: "غرفة تجارة وصناعة عُمان (فرع شمال الباطنة)", en: "OCCI – North Al Batinah Branch" },
      desc: {
        ar: "دعم مباشر لرواد الأعمال والمستثمرين عبر مركز أعمال محافظة شمال الباطنة ومنتدى صحار للاستثمار لربطهم بالجهات والشركاء.",
        en: "Direct advisory & matchmaking via North Al Batinah Business Center and Suhar Investment Forum."
      },
      highlight: { ar: "مركز أعمال شمال الباطنة: +968 9389 0453", en: "Business Center: +968 9389 0453" }
    },
    {
      icon: "🤝",
      title: { ar: "القيمة المحلية المضافة (ICV) وصندوق المستقبل", en: "ICV Supply Chain & Future Fund Oman" },
      desc: {
        ar: "أولوية التوريد والتعاقد مع الشركات الكبرى في صحار (أوكيو، صحار للألمنيوم، جندال، فالي) وتمويل رأسمالي عبر صندوق عُمان للمستقبل.",
        en: "Priority procurement with Sohar industrial anchors (OQ, Sohar Aluminium, Jindal, Vale) plus Future Fund Oman co-investment."
      },
      highlight: { ar: "طلب مضمون ضمن سلاسل إمداد صحار", en: "Guaranteed Access to Sohar Supply Chains" }
    }
  ],

  omaniOpportunities: [
    {
      id: "om-nb-1",
      sector: "manufacturing",
      sectorLabel: { ar: "مصانع صغيرة (صحار)", en: "Industrial SMEs (Sohar)" },
      featured: true,
      title: { ar: "وحدة تصنيع مسامير الأسلاك والبراغي والصواميل", en: "Wire Nails & Bolts/Nuts Manufacturing Units" },
      desc: {
        ar: "فرصتان واقعيتان من كتيب منتدى صحار 2026 برأس مال مناسب جدًا للمستثمر العُماني: مسامير الأسلاك (154 ألف ر.ع / عائد 22.57% / استرداد 5 سنوات) والبراغي والصواميل (156 ألف ر.ع / عائد 16%).",
        en: "Two real Suhar Forum 2026 SME deals: Wire Nails (OMR 154K, 22.57% IRR, 5-yr payback) & Bolts/Nuts (OMR 156K, 16% IRR)."
      },
      capital: { ar: "154 – 156 ألف ر.ع", en: "OMR 154K – 156K" },
      roi: { ar: "16% – 22.57% IRR", en: "16% – 22.57% IRR" },
      support: { ar: "أرض 1,200–1,300 م² في مدائن", en: "1,200–1,300 sqm in Madayn" },
      program: { ar: "مؤهل لبنك التنمية وريادة", en: "ODB & Riyada Eligible" },
      location: { ar: "مدينة صحار الصناعية", en: "Sohar Industrial City" }
    },
    {
      id: "om-nb-2",
      sector: "manufacturing",
      sectorLabel: { ar: "مصانع صغيرة (صحار)", en: "Industrial SMEs (Sohar)" },
      featured: true,
      title: { ar: "بناء قوارب الألياف الزجاجية أو تشكيل قطع غيار السيارات", en: "Fiberglass Boat Building or Auto Spare Parts Forging" },
      desc: {
        ar: "فرصتان عاليتا الجدوى: بناء قوارب الصيد والترفيه (145.7 ألف ر.ع / عائد 18.25% / 24 وظيفة) أو وحدة تشكيل قطع غيار السيارات (234 ألف ر.ع / عائد 19.49% / استرداد 5 سنوات).",
        en: "High-IRR local deals: Fiberglass Boats (OMR 145.8K, 18.25% IRR) or Auto Parts Forging Unit (OMR 234K, 19.49% IRR, 5-yr payback)."
      },
      capital: { ar: "145.8 – 234 ألف ر.ع", en: "OMR 145.8K – 234K" },
      roi: { ar: "18.25% – 19.49% IRR", en: "18.25% – 19.49% IRR" },
      support: { ar: "تمويل ميسّر + حوافز مدائن", en: "Soft Loans + Madayn Support" },
      program: { ar: "كتيب منتدى صحار 2026", en: "Suhar Forum 2026 Deal" },
      location: { ar: "مدينة صحار الصناعية", en: "Sohar Industrial City" }
    },
    {
      id: "om-nb-3",
      sector: "tourism",
      sectorLabel: { ar: "السياحة والمقاهي (شناص)", en: "Waterfront F&B (Shinas)" },
      featured: true,
      title: { ar: "مطاعم ومقاهٍ سياحية بالواجهة البحرية بولاية شناص", en: "Shinas Waterfront Tourist Restaurants & Cafes" },
      desc: {
        ar: "14 فرصة استثمارية مرنة لرواد الأعمال العُمانيين بجوار حصن شناص: 8 مطاعم سياحية من طابقين (213 – 304 م² أرض) و6 مقاهٍ بطابق واحد (150 – 155 م²).",
        en: "14 accessible SME plots next to Shinas Fort: 8 two-story waterfront restaurants (213–304 sqm) & 6 beachfront cafes (150–155 sqm)."
      },
      capital: { ar: "رأس مال مرن لرواد الأعمال", en: "SME-Friendly Capital" },
      roi: { ar: "إقبال سياحي وحدودي مستمر", en: "Strong Local & Border Traffic" },
      support: { ar: "واجهة بحرية جاهزة بشناص", en: "Ready Shinas Waterfront" },
      program: { ar: "مؤهل لبطاقة ريادة", en: "Riyada Card Eligible" },
      location: { ar: "الواجهة البحرية - شناص", en: "Shinas Waterfront" }
    },
    {
      id: "om-nb-4",
      sector: "realestate",
      sectorLabel: { ar: "التراث والتجزئة (الخابورة ولوى)", en: "Heritage & Retail (Khaburah/Liwa)" },
      featured: false,
      title: { ar: "السوق التراثي والنزل والمطاعم بمشروع الدرة (الخابورة) وممشى الطيب (لوى)", en: "Al Durrah Heritage Souq (Khaburah) & Al Tayeb F&B (Liwa)" },
      desc: {
        ar: "فرص مثالية للمستثمرين العُمانيين: السوق التراثي بـ 46 وحدة تجارية (1,850 م²)، منطقة 26 مطعمًا ومقهى (1,030 م²) بمشروع الدرة بالخابورة، أو منطقتا المطاعم بممشى الطيب بلوى.",
        en: "Al Durrah Heritage Souq (46 shops, 1,850 sqm) & 26 F&B units in Al Khaburah, or Al Tayeb Walk retail/F&B hubs in Liwa."
      },
      capital: { ar: "مشاريع متوسطة ومرنة", en: "Mid-Scale Flexible Capital" },
      roi: { ar: "عائد إيجاري وتشغيلي مستقر", en: "Steady Rental & Operating Yield" },
      support: { ar: "تطوير عقاري وتراثي مدعوم", en: "Governorate Masterplan" },
      program: { ar: "فرص شمال الباطنة + بنك التنمية", en: "North Batinah + ODB" },
      location: { ar: "ولاية الخابورة / ولاية لوى", en: "Al Khaburah / Liwa" }
    }
  ],

  /* ----------------------------------------------------------
     7. مؤشرات الاستثمار والتنمية (صفحة مؤشرات للاستثمار)
     ---------------------------------------------------------- */
  indicators: {
    investmentKpis: [
      {
        accent: "",
        val: { ar: "+30 مليار دولار", en: "$30B+" },
        sub: { ar: "أكثر من 11.5 مليار ر.ع", en: "OMR 11.5B+" },
        title: { ar: "ميناء صحار والمنطقة الحرة", en: "SOHAR Port & Freezone" },
        desc: { ar: "تجاوز حجم الاستثمارات التراكمية بميناء صحار والمنطقة الحرة أكثر من 11.5 مليار ر.ع (30 مليار دولار أمريكي).", en: "Cumulative investments surpassed OMR 11.5B (USD 30B)." }
      },
      {
        accent: "ind-kpi-card--cyan",
        val: { ar: "6 مليار دولار", en: "$6B" },
        sub: { ar: "قرابة 2.3 مليار ر.ع", en: "~OMR 2.3B" },
        title: { ar: "مدينة صحار الصناعية", en: "Sohar Industrial City" },
        desc: { ar: "بلغ حجم الاستثمار التراكمي في مدينة صحار الصناعية قرابة 2.3 مليار ر.ع (6 مليار دولار أمريكي).", en: "Cumulative investments reached ~OMR 2.3B (USD 6B)." }
      },
      {
        accent: "ind-kpi-card--sage",
        val: { ar: "3 مليارات دولار", en: "$3B" },
        sub: { ar: "قرابة 1 مليار ر.ع", en: "~OMR 1B" },
        title: { ar: "سكة الحديد (صحار – أبوظبي)", en: "Sohar – Abu Dhabi Rail" },
        desc: { ar: "يصل حجم الاستثمار في مشروع سكة الحديد العُمانية مع دولة الإمارات العربية المتحدة إلى قرابة مليار ر.ع (3 مليارات دولار).", en: "Oman–UAE railway investment reaching ~OMR 1B (USD 3B)." }
      },
      {
        accent: "ind-kpi-card--gold",
        val: { ar: "+416 مليون ر.ع", en: "OMR 416M+" },
        sub: { ar: "1 مليار دولار (عام 2026)", en: "$1B Attracted in 2026" },
        title: { ar: "الاستثمارات المستقطبة في 2026", en: "2026 Newly Attracted FDI" },
        desc: { ar: "استثمارات مستقطبة في 2026 بقطاعات الصناعة والثروة الزراعية والسمكية، إلى جانب استثمارات لوجستية بميناءي السويق وشناص.", en: "Attracted in 2026 across industry, agriculture & fisheries, alongside logistics at Suwaiq & Shinas ports." }
      }
    ],
    governorateProjects: [
      { ar: "تطوير حديقة اليوبيل الفضي", en: "Silver Jubilee Park Development" },
      { ar: "الأنشطة الاستثمارية بسوق صحار المركزي للخضار والفواكه", en: "Investment Activities at Sohar Central Fruit & Veg Market" },
      { ar: "معارض السيارات بولاية صحار", en: "Automotive Showrooms District in Sohar" },
      { ar: "مشروع تجاري وإداري بولاية صحار", en: "Commercial & Administrative Complex in Sohar" },
      { ar: "الأنشطة الاستثمارية المرتبطة بالحدائق والمنتزهات", en: "Commercial & Leisure Activities Linked to Public Parks" },
      { ar: "المحطة المتكاملة لوسائل النقل البري والمعدات بولاية الخابورة", en: "Integrated Land Transport & Heavy Equipment Hub (Al Khaburah)" }
    ],
    devProjects: [
      { cat: "economic", title: { ar: "ميناء صحار والمنطقة الحرة", en: "SOHAR Port & Freezone" }, note: { ar: "استثمارات تراكمية تتجاوز 30 مليار دولار أمريكي", en: "Cumulative investments exceeding $30B" } },
      { cat: "economic", title: { ar: "سكة الحديد العُمانية مع دولة الإمارات العربية المتحدة", en: "Oman–UAE Railway Network" }, note: { ar: "استثمارات تصل إلى 3 مليارات دولار أمريكي", en: "Investments reaching $3B" } },
      { cat: "economic", title: { ar: "مدينة صحار الصناعية", en: "Sohar Industrial City" }, note: { ar: "استثمارات تراكمية تتجاوز 6 مليارات دولار أمريكي", en: "Cumulative investments exceeding $6B" } },
      { cat: "economic", title: { ar: "مدينة السويق الصناعية", en: "Al Suwaiq Industrial City" }, note: { ar: "يجري العمل على استكمال البنية الأساسية للمرحلة الأولى واستقبال المستثمرين", en: "Phase 1 infrastructure underway & welcoming investors" } },
      { cat: "economic", title: { ar: "ميناء السويق وميناء شناص", en: "Suwaiq Port & Shinas Port" }, note: { ar: "تطوير واستثمارات لوجستية وبحرية متنامية", en: "Expanding maritime & logistics operations" } },

      { cat: "infra", title: { ar: "مشروع طريق الباطنة السريع", en: "Al Batinah Expressway" }, note: { ar: "شريان الربط السريع لمحافظة شمال الباطنة", en: "Primary high-speed corridor" } },
      { cat: "infra", title: { ar: "المرحلة الأولى من مشروع طريق السلطان تيمور بن فيصل", en: "Sultan Taimur bin Faisal Road (Phase 1)" }, note: { ar: "محور مروري وتنموي رئيسي جديد", en: "Major new arterial road" } },
      { cat: "infra", title: { ar: "مشاريع الربط بين طرق السلطان قابوس وتيمور والباطنة السريع", en: "Highway Interconnects (Qaboos – Taimur – Expressway)" }, note: { ar: "تعزيز الانسيابية والربط اللوجستي بين الولايات", en: "Seamless multimodal road links" } },
      { cat: "infra", title: { ar: "مشاريع الطرق الداخلية وجسور طريق وادي الجزي", en: "Internal Wilayat Roads & Wadi Al Jizzi Bridges" }, note: { ar: "رفع كفاءة السلامة والنقل البري نحو المنافذ", en: "Enhanced road safety & border access" } },
      { cat: "infra", title: { ar: "مشروع سد وادي الزهيمي", en: "Wadi Al Zuhaimi Dam Project" }, note: { ar: "تعزيز الأمن المائي والحماية من الأنواء", en: "Water security & flood protection" } },

      { cat: "social", title: { ar: "مستشفى السويق المرجعي وتوسعة مستشفى صحار المرجعي", en: "Al Suwaiq Reference Hospital & Sohar Hospital Expansion" }, note: { ar: "منظومة رعاية صحية متقدمة تخدم جميع الولايات", en: "Advanced tertiary healthcare infrastructure" } },
      { cat: "social", title: { ar: "مستشفى السلوى للعلاج من الإدمان ووحدات غسيل الكلى", en: "Al Salwa Rehabilitation Hospital & Dialysis Units" }, note: { ar: "خدمات صحية تخصصية بولاية صحار والمحافظة", en: "Specialized healthcare facilities" } },
      { cat: "social", title: { ar: "مبنى الابتكار بجامعة صحار ومدارس جديدة", en: "Sohar University Innovation Building & New Schools" }, note: { ar: "تطوير التعليم العالي والابتكار وصيانة المدارس القائمة", en: "Innovation ecosystem & education expansion" } },
      { cat: "social", title: { ar: "الحدائق والمنتزهات والمماشي الصحية", en: "Public Parks, Recreation & Health Walkways" }, note: { ar: "الارتقاء بجودة الحياة في كافة ولايات شمال الباطنة", en: "Quality of life across all 6 wilayats" } }
    ],
    achievements: [
      { icon: "🏢", title: { ar: "تدشين مركز نمو الأعمال بشمال الباطنة", en: "Launch of North Al Batinah Business Growth Center" } },
      { icon: "🏆", title: { ar: "فوز المحافظة بمسابقة المشاريع التنموية على مستوى سلطنة عُمان (مشروع الدرة بالخابورة)", en: "1st Place Nationally in Development Projects Competition (Al Durrah, Al Khaburah)" } },
      { icon: "💚", title: { ar: "تدشين مدينة صحار الصحية", en: "Inauguration of Sohar Healthy City" } },
      { icon: "🎉", title: { ar: "مهرجان صحار (دافع رئيسي لإشغال الفنادق بنسبة +76%)", en: "Sohar Festival (Driving 76%+ Hotel Occupancy)" } }
    ],
    futureHorizons: [
      { ar: "مدينة صحار المستقبلية", en: "Sohar Future City" },
      { ar: "مدينة صحم الزراعية", en: "Saham Agricultural City" },
      { ar: "مدينة السويق الصناعية", en: "Al Suwaiq Industrial City" },
      { ar: "مشروع واجهة شناص البحرية", en: "Shinas Waterfront Project" },
      { ar: "مشروع ممشى الطيب بولاية لوى", en: "Al Tayeb Walk (Liwa)" },
      { ar: "مشروع ضفاف بولاية صحار", en: "Dhifaf Project (Sohar)" },
      { ar: "مشروع كورنيش صحم", en: "Saham Corniche Project" },
      { ar: "مشروع القصبية بولاية الخابورة", en: "Al Qasbiyah Project (Al Khaburah)" },
      { ar: "مشروع الدرة بولاية الخابورة", en: "Al Durrah Project (Al Khaburah)" }
    ],
    governance: [
      { ar: "مهرجان صحار", en: "Sohar Festival" },
      { ar: "منصة الشباب", en: "Youth Platform" },
      { ar: "مركز وحدة التفكير", en: "Think Tank Center" },
      { ar: "لقاء وصل الشبابي", en: "Wasl Youth Forum" }
    ]
  },

  /* ----------------------------------------------------------
     6. طلبات نموذجية لعرض شاشة متابعة الطلبات (Live Tracker)
     ---------------------------------------------------------- */
  sampleApplications: [
    {
      ref: "INB-2026-4108",
      type: "opportunity",
      zoneName: { ar: "مدينة صحار الصناعية", en: "Sohar Industrial City" },
      title: { ar: "مصنع المبادلات الحرارية للأجهزة الإلكترونية", en: "Aluminum Heat Exchangers Plant" },
      company: "Al Batinah Advanced Industries LLC",
      investorType: "international",
      budget: "OMR 1.9M ($4.94M)",
      date: "2026-12-12",
      stage: 3
    },
    {
      ref: "INB-2026-4215",
      type: "omani-partner",
      zoneName: { ar: "بوابة المستثمر العُماني", en: "Omani Investors Portal" },
      title: { ar: "تسجيل شريك عُماني استراتيجي — السياحة والتطوير العقاري (صحار)", en: "Omani Strategic Partner — Tourism & Real Estate (Sohar)" },
      company: "مجموعة صحار للاستثمار والتطوير",
      investorType: "omani",
      budget: "OMR 150K – 500K",
      date: "2026-12-14",
      stage: 2
    }
  ]
};
