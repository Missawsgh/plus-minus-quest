/* Pedagogical School Systems (Tunisian, Qatari, Egyptian, French, British/UK, American/US) for Kids Brain Quest v5.1.0 */
window.SCHOOL_SYSTEMS = {
  tn: {
    id: 'tn', flag: '🇹🇳', defaultCurr: 'TND',
    name: { en: 'Tunisian School', ar: 'المنهج التونسي', fr: 'École Tunisienne' },
    pedagogyNote: 'Tunisian Primary School curriculum (Ministère de l’Éducation - Tunisie, Arabic + French bilingual, Dinars & Millimes).',
    grades: {
      age4_5:   { en: '4–5y · Prep (Tahdiri)', ar: '4–5س · التحضيري', fr: '4–5a · Préparatoire' },
      age6_7:   { en: '6–7y · 1st–2nd Prim.',  ar: '6–7س · السنة 1–2 أساسي', fr: '6–7a · 1ère–2ème Primaire' },
      age8_9:   { en: '8–9y · 3rd–4th Prim.',  ar: '8–9س · السنة 3–4 أساسي', fr: '8–9a · 3ème–4ème Primaire' },
      age10_12: { en: '10–12y · 5th–6th (6ème)', ar: '10–12س · السنة 5–6 (السيزيام)', fr: '10–12a · 5ème–6ème (Sixième)' }
    }
  },
  qa: {
    id: 'qa', flag: '🇶🇦', defaultCurr: 'QAR',
    name: { en: 'Qatari School', ar: 'المنهج القطري', fr: 'École Qatarienne' },
    pedagogyNote: 'Qatar Ministry of Education curriculum (Arabic + English, Qatari Riyal QR, Gulf & Islamic heritage).',
    grades: {
      age4_5:   { en: '4–5y · KG1–KG2',       ar: '4–5س · الروضة 1–2', fr: '4–5a · KG1–KG2' },
      age6_7:   { en: '6–7y · Grades 1–2',    ar: '6–7س · الصف 1–2 ابتدائي', fr: '6–7a · Années 1–2' },
      age8_9:   { en: '8–9y · Grades 3–4',    ar: '8–9س · الصف 3–4 ابتدائي', fr: '8–9a · Années 3–4' },
      age10_12: { en: '10–12y · Grades 5–6',  ar: '10–12س · الصف 5–6 ابتدائي', fr: '10–12a · Années 5–6' }
    }
  },
  eg: {
    id: 'eg', flag: '🇪🇬', defaultCurr: 'EGP',
    name: { en: 'Egyptian School', ar: 'المنهج المصري', fr: 'École Égyptienne' },
    pedagogyNote: 'Egyptian Ministry of Education (Education 2.0) curriculum (KG1-KG2 to Primary 6, Egyptian Pounds EGP).',
    grades: {
      age4_5:   { en: '4–5y · KG1–KG2',         ar: '4–5س · رياض الأطفال KG', fr: '4–5a · KG1–KG2' },
      age6_7:   { en: '6–7y · Primary 1–2',     ar: '6–7س · أولى وثانية ابتدائي', fr: '6–7a · Primaire 1–2' },
      age8_9:   { en: '8–9y · Primary 3–4',     ar: '8–9س · ثالثة ورابعة ابتدائي', fr: '8–9a · Primaire 3–4' },
      age10_12: { en: '10–12y · Primary 5–6',   ar: '10–12س · خامسة وسادسة ابتدائي', fr: '10–12a · Primaire 5–6' }
    }
  },
  fr: {
    id: 'fr', flag: '🇫🇷', defaultCurr: 'EUR',
    name: { en: 'French School', ar: 'المنهج الفرنسي', fr: 'Système Français' },
    pedagogyNote: 'French Éducation Nationale curriculum (Cycle 1 Maternelle, Cycle 2 CP-CE2, Cycle 3 CM1-6ème, Euros €).',
    grades: {
      age4_5:   { en: '4–5y · Maternelle MS–GS', ar: '4–5س · Maternelle', fr: '4–5a · Maternelle MS–GS' },
      age6_7:   { en: '6–7y · CP – CE1',         ar: '6–7س · CP – CE1', fr: '6–7a · Cycle 2 (CP–CE1)' },
      age8_9:   { en: '8–9y · CE2 – CM1',        ar: '8–9س · CE2 – CM1', fr: '8–9a · CE2 – CM1' },
      age10_12: { en: '10–12y · CM2 – 6ème',     ar: '10–12س · CM2 – 6ème', fr: '10–12a · Cycle 3 (CM2–6e)' }
    }
  },
  uk: {
    id: 'uk', flag: '🇬🇧', defaultCurr: 'GBP',
    name: { en: 'British (UK) School', ar: 'المنهج البريطاني', fr: 'Système Britannique' },
    pedagogyNote: 'UK National Curriculum (EYFS Reception, Key Stage 1 Years 1-2, Key Stage 2 Years 3-6, British Pounds £).',
    grades: {
      age4_5:   { en: '4–5y · Reception (EYFS)', ar: '4–5س · Reception (EYFS)', fr: '4–5a · Reception (EYFS)' },
      age6_7:   { en: '6–7y · KS1 (Year 1–2)',   ar: '6–7س · KS1 (Year 1–2)', fr: '6–7a · KS1 (Y1–Y2)' },
      age8_9:   { en: '8–9y · KS2 (Year 3–4)',   ar: '8–9س · KS2 (Year 3–4)', fr: '8–9a · KS2 (Y3–Y4)' },
      age10_12: { en: '10–12y · KS2 (Year 5–6)', ar: '10–12س · KS2 (Year 5–6)', fr: '10–12a · KS2 (Y5–Y6)' }
    }
  },
  us: {
    id: 'us', flag: '🇺🇸', defaultCurr: 'USD',
    name: { en: 'American (US) School', ar: 'المنهج الأمريكي', fr: 'Système Américain' },
    pedagogyNote: 'US Common Core K-6 curriculum (Pre-K/Kindergarten through 6th Grade, US Dollars $).',
    grades: {
      age4_5:   { en: '4–5y · Pre-K & K',        ar: '4–5س · Pre-K / K', fr: '4–5a · Pre-K & K' },
      age6_7:   { en: '6–7y · Grades 1–2',       ar: '6–7س · Grades 1–2', fr: '6–7a · Grades 1–2' },
      age8_9:   { en: '8–9y · Grades 3–4',       ar: '8–9س · Grades 3–4', fr: '8–9a · Grades 3–4' },
      age10_12: { en: '10–12y · Grades 5–6',     ar: '10–12س · Grades 5–6', fr: '10–12a · Grades 5–6' }
    }
  }
};

/* Curriculum-Aligned World & Culture Questions per School System (EN / AR / FR) */
window.CURRICULUM_BANKS = {
  tn: {
    en: [
      { sub: '🇹🇳 Tunisia', q: '🇹🇳 What is the capital city of Tunisia?', ans: 'Tunis', opts: ['Tunis', 'Sfax', 'Sousse', 'Kairouan'], hint: 'It shares its name with the country!' },
      { sub: '🇹🇳 Tunisia', minAge: 'age8_9', q: '💰 How many millimes make 1 Tunisian Dinar (1 DT)?', ans: '1000 millimes', opts: ['1000 millimes', '100 millimes', '500 millimes', '10 millimes'], hint: '1 DT = 1000 millimes (half a dinar is 500 millimes)!' },
      { sub: '🇹🇳 Tunisia', q: '🕌 Which historic Tunisian city is home to the Great Mosque of Uqba ibn Nafi?', ans: 'Kairouan', opts: ['Kairouan', 'Djerba', 'Bizerte', 'Gabès'], hint: 'The fourth holiest historic city of learning in North Africa!' },
      { sub: '🇹🇳 Tunisia', q: '🏝️ Which famous sunny island belongs to southern Tunisia?', ans: 'Djerba', opts: ['Djerba', 'Cyprus', 'Malta', 'Crete'], hint: 'Known as the Island of Dreams!' },
      { sub: '🇹🇳 Tunisia', q: '🏛️ Which ancient civilization built Carthage near Tunis?', ans: 'The Phoenicians (Carthaginians)', opts: ['The Phoenicians (Carthaginians)', 'The Vikings', 'The Aztecs', 'The Samurai'], hint: 'Home of the famous general Hannibal!' },
      { sub: '🇹🇳 Tunisia', q: '🌊 Which sea borders Tunisia to the north and east?', ans: 'Mediterranean Sea', opts: ['Mediterranean Sea', 'Red Sea', 'Baltic Sea', 'Black Sea'], hint: 'Tunisia sits right at the heart of the Mediterranean!' }
    ],
    ar: [
      { sub: '🇹🇳 تونس', q: '🇹🇳 ما هي عاصمة الجمهورية التونسية؟', ans: 'تونس', opts: ['تونس', 'صفاقس', 'سوسة', 'القيروان'], hint: 'تحمل نفس اسم البلد!' },
      { sub: '🇹🇳 تونس', minAge: 'age8_9', q: '💰 كم مليماً يساوي الدينار التونسي الواحد (1 د.ت)؟', ans: '1000 مليم', opts: ['1000 مليم', '100 مليم', '500 مليم', '10 مليمات'], hint: 'نصف الدينار = 500 مليم، والدينار = 1000 مليم!' },
      { sub: '🇹🇳 تونس', q: '🕌 في أي مدينة تونسية يقع جامع عقبة بن نافع التاريخي؟', ans: 'القيروان', opts: ['القيروان', 'جربة', 'بنزرت', 'قابس'], hint: 'عاصمة الأغالبة ومدينة العلم التاريخية!' },
      { sub: '🇹🇳 تونس', q: '🏝️ ما اسم الجزيرة التونسية الجميلة في الجنوب؟', ans: 'جزيرة جربة', opts: ['جزيرة جربة', 'قبرص', 'مالطا', 'سقطرى'], hint: 'تُعرف بجزيرة الأحلام!' },
      { sub: '🇹🇳 تونس', q: '🏛️ ما اسم المدينة الأثرية التاريخية الشهيرة قرب تونس العاصمة؟', ans: 'قرطاج', opts: ['قرطاج', 'بابل', 'تدمر', 'البتراء'], hint: 'موطن القائد الشهير حنبعل!' },
      { sub: '🇹🇳 تونس', q: '🌊 على أي بحر تطلّ تونس من الشمال والشرق؟', ans: 'البحر الأبيض المتوسط', opts: ['البحر الأبيض المتوسط', 'البحر الأحمر', 'بحر العرب', 'المحيط الهادئ'], hint: 'تونس لؤلؤة المتوسط!' }
    ],
    fr: [
      { sub: '🇹🇳 Tunisie', q: '🇹🇳 Quelle est la capitale de la Tunisie ?', ans: 'Tunis', opts: ['Tunis', 'Sfax', 'Sousse', 'Kairouan'], hint: 'Elle porte le nom du pays !' },
      { sub: '🇹🇳 Tunisie', minAge: 'age8_9', q: '💰 Combien de millimes font 1 Dinar tunisien (1 DT) ?', ans: '1000 millimes', opts: ['1000 millimes', '100 millimes', '500 millimes', '10 millimes'], hint: 'Un demi-dinar vaut 500 millimes !' },
      { sub: '🇹🇳 Tunisie', q: '🕌 Quelle ville tunisienne abrite la Grande Mosquée de Kairouan ?', ans: 'Kairouan', opts: ['Kairouan', 'Djerba', 'Bizerte', 'Tozeur'], hint: 'Une célèbre ville historique fondée par Oqba Ibn Nafi !' },
      { sub: '🇹🇳 Tunisie', q: '🏝️ Quelle célèbre île ensoleillée se trouve au sud de la Tunisie ?', ans: 'Djerba', opts: ['Djerba', 'Corse', 'Malte', 'Sicile'], hint: 'Surnommée l’île des rêves !' },
      { sub: '🇹🇳 Tunisie', q: '🏛️ Quelle célèbre cité antique se trouve près de Tunis ?', ans: 'Carthage', opts: ['Carthage', 'Athènes', 'Pompéi', 'Babylone'], hint: 'La patrie du grand général Hannibal !' },
      { sub: '🇹🇳 Tunisie', q: '🌊 Quelle mer borde la Tunisie au nord et à l’est ?', ans: 'La mer Méditerranée', opts: ['La mer Méditerranée', 'La mer Rouge', 'La mer Noire', 'La mer du Nord'], hint: 'Au cœur du bassin méditerranéen !' }
    ]
  },
  qa: {
    en: [
      { sub: '🇶🇦 Qatar', q: '🇶🇦 What is the capital city of Qatar?', ans: 'Doha', opts: ['Doha', 'Al Wakrah', 'Al Khor', 'Dukhan'], hint: 'Famous for the Corniche and Museum of Islamic Art!' },
      { sub: '🇶🇦 Qatar', q: '🦌 What is the national animal of Qatar?', ans: 'Arabian Oryx', opts: ['Arabian Oryx', 'Polar Bear', 'Kangaroo', 'Penguin'], hint: 'A graceful white desert antelope (Al-Maha)!' },
      { sub: '🇶🇦 Qatar', q: '🎉 On which date does Qatar celebrate National Day?', ans: 'December 18', opts: ['December 18', 'January 1', 'July 4', 'May 1'], hint: 'Every year in December!' },
      { sub: '🇶🇦 Qatar', q: '💰 What is the official currency of Qatar?', ans: 'Qatari Riyal (QR)', opts: ['Qatari Riyal (QR)', 'Euro', 'Pound', 'Yen'], hint: '1 Riyal = 100 Dirhams!' },
      { sub: '🇶🇦 Qatar', q: '🏛️ Which famous traditional market is in the heart of Doha?', ans: 'Souq Waqif', opts: ['Souq Waqif', 'Times Square', 'Grand Bazaar', 'Covent Garden'], hint: 'Full of spices, handicrafts, and falcons!' }
    ],
    ar: [
      { sub: '🇶🇦 قطر', q: '🇶🇦 ما هي عاصمة دولة قطر؟', ans: 'الدوحة', opts: ['الدوحة', 'الوكرة', 'الخور', 'دخان'], hint: 'تشتهر بالكورنيش ومتحف الفن الإسلامي!' },
      { sub: '🇶🇦 قطر', q: '🦌 ما هو الحيوان الوطني لدولة قطر؟', ans: 'المها العربي', opts: ['المها العربي', 'الدب القطبي', 'الكنغر', 'البطريق'], hint: 'يُعرف بجماله في الصحراء!' },
      { sub: '🇶🇦 قطر', q: '🎉 في أي يوم تحتفل دولة قطر باليوم الوطني؟', ans: '18 ديسمبر', opts: ['18 ديسمبر', '1 يناير', '4 يوليو', '1 مايو'], hint: 'في شهر ديسمبر من كل عام!' },
      { sub: '🇶🇦 قطر', q: '💰 ما هي العملة الرسمية لدولة قطر؟', ans: 'الريال القطري', opts: ['الريال القطري', 'اليورو', 'الجنيه', 'الين'], hint: 'الريال = 100 درهم!' },
      { sub: '🇶🇦 قطر', q: '🏛️ ما اسم السوق التراثي الشهير في قلب الدوحة؟', ans: 'سوق واقف', opts: ['سوق واقف', 'خان الخليلي', 'السوق الأخضر', 'برج إيفل'], hint: 'سوق جميل يضم التراث والصقور!' }
    ],
    fr: [
      { sub: '🇶🇦 Qatar', q: '🇶🇦 Quelle est la capitale du Qatar ?', ans: 'Doha', opts: ['Doha', 'Al Khor', 'Al Wakrah', 'Lusail'], hint: 'Célèbre pour sa Corniche !' },
      { sub: '🇶🇦 Qatar', q: '🦌 Quel est l’animal national du Qatar ?', ans: 'L’Oryx d’Arabie', opts: ['L’Oryx d’Arabie', 'Le panda', 'Le kangourou', 'Le pingouin'], hint: 'Une antilope blanche du désert !' },
      { sub: '🇶🇦 Qatar', q: '🎉 Quel jour le Qatar célèbre-t-il sa fête nationale ?', ans: '18 décembre', opts: ['18 décembre', '14 juillet', '1er janvier', '1er mai'], hint: 'En décembre chaque année !' },
      { sub: '🇶🇦 Qatar', q: '💰 Quelle est la monnaie officielle du Qatar ?', ans: 'Le Riyal qatari (QR)', opts: ['Le Riyal qatari (QR)', 'L’Euro', 'La Livre', 'Le Yen'], hint: '1 Riyal = 100 Dirhams !' }
    ]
  },
  eg: {
    en: [
      { sub: '🇪🇬 Egypt', q: '🇪🇬 What is the capital city of Egypt?', ans: 'Cairo', opts: ['Cairo', 'Alexandria', 'Luxor', 'Aswan'], hint: 'Located near the Giza Pyramids!' },
      { sub: '🇪🇬 Egypt', q: '🌊 Which mighty river flows north through Egypt?', ans: 'The Nile River', opts: ['The Nile River', 'The Amazon', 'The Thames', 'The Danube'], hint: 'Known as the Gift of Egypt!' },
      { sub: '🇪🇬 Egypt', q: '🔺 Where are the Great Pyramids and the Sphinx located?', ans: 'Giza', opts: ['Giza', 'Sharm El-Sheikh', 'Port Said', 'Siwa'], hint: 'Right next to Cairo!' },
      { sub: '🇪🇬 Egypt', q: '💰 What is the currency of Egypt?', ans: 'Egyptian Pound (EGP)', opts: ['Egyptian Pound (EGP)', 'Qatari Riyal', 'Euro', 'Dinar'], hint: '1 Pound = 100 Piasters (Qirsh)!' }
    ],
    ar: [
      { sub: '🇪🇬 مصر', q: '🇪🇬 ما هي عاصمة جمهورية مصر العربية؟', ans: 'القاهرة', opts: ['القاهرة', 'الإسكندرية', 'الأقصر', 'أسوان'], hint: 'مدينة الألف مئذنة!' },
      { sub: '🇪🇬 مصر', q: '🌊 ما اسم النهر العظيم الذي يمر في مصر من الجنوب للشمال؟', ans: 'نهر النيل', opts: ['نهر النيل', 'نهر الأمازون', 'نهر التايمز', 'نهر السين'], hint: 'مصر هبة النيل!' },
      { sub: '🇪🇬 مصر', q: '🔺 أين تقع الأهرامات الثلاثة وتمثال أبو الهول؟', ans: 'الجيزة', opts: ['الجيزة', 'أسوان', 'بورسعيد', 'سيوة'], hint: 'قرب القاهرة!' },
      { sub: '🇪🇬 مصر', q: '💰 ما هي العملة الرسمية في مصر؟', ans: 'الجنيه المصري', opts: ['الجنيه المصري', 'الدينار', 'اليورو', 'الين'], hint: 'الجنيه = 100 قرش!' }
    ],
    fr: [
      { sub: '🇪🇬 Égypte', q: '🇪🇬 Quelle est la capitale de l’Égypte ?', ans: 'Le Caire', opts: ['Le Caire', 'Alexandrie', 'Louxor', 'Assouan'], hint: 'Près des pyramides de Gizeh !' },
      { sub: '🇪🇬 Égypte', q: '🌊 Quel grand fleuve traverse l’Égypte ?', ans: 'Le Nil', opts: ['Le Nil', 'La Seine', 'L’Amazone', 'La Loire'], hint: 'L’Égypte est un don du Nil !' },
      { sub: '🇪🇬 Égypte', q: '🔺 Où se trouvent les Grandes Pyramides et le Sphinx ?', ans: 'À Gizeh', opts: ['À Gizeh', 'À Assouan', 'À Port-Saïd', 'À Siwa'], hint: 'Juste à côté du Caire !' },
      { sub: '🇪🇬 Égypte', q: '💰 Quelle est la monnaie de l’Égypte ?', ans: 'La Livre égyptienne', opts: ['La Livre égyptienne', 'Le Dinar', 'L’Euro', 'Le Dollar'], hint: '1 Livre = 100 Piastres !' }
    ]
  },
  fr: {
    en: [
      { sub: '🇫🇷 France', q: '🇫🇷 Which river flows right through Paris?', ans: 'The Seine', opts: ['The Seine', 'The Nile', 'The Thames', 'The Rhine'], hint: 'You can see the Eiffel Tower from its banks!' },
      { sub: '🇫🇷 France', q: '🏔️ What is the highest mountain in France and the Alps?', ans: 'Mont Blanc', opts: ['Mont Blanc', 'Mount Fuji', 'Everest', 'Kilimanjaro'], hint: 'It means "White Mountain"!' },
      { sub: '🇫🇷 France', q: '💰 How many cents (centimes) make 1 Euro (€1)?', ans: '100 cents', opts: ['100 cents', '10 cents', '50 cents', '1000 cents'], hint: 'Same as 100 pennies in a dollar!' }
    ],
    ar: [
      { sub: '🇫🇷 فرنسا', q: '🇫🇷 ما اسم النهر الذي يمر في قلب باريس؟', ans: 'نهر السين', opts: ['نهر السين', 'نهر النيل', 'نهر التايمز', 'نهر دجلة'], hint: 'يمر قرب برج إيفل!' },
      { sub: '🇫🇷 فرنسا', q: '🏔️ ما هي أعلى قمة جبلية في فرنسا وجبال الألب؟', ans: 'مون بلان', opts: ['مون بلان', 'إيفرست', 'فوجي', 'أطلس'], hint: 'معناها الجبل الأبيض!' },
      { sub: '🇫🇷 فرنسا', q: '💰 كم سنتاً يوجد في اليورو الواحد (1€)؟', ans: '100 سنت', opts: ['100 سنت', '10 سنتات', '50 سنتاً', '1000 سنت'], hint: '1 يورو = 100 سنتيم!' }
    ],
    fr: [
      { sub: '🇫🇷 France', q: '🇫🇷 Quel fleuve traverse la ville de Paris ?', ans: 'La Seine', opts: ['La Seine', 'La Loire', 'Le Rhône', 'Le Nil'], hint: 'Elle passe au pied de la tour Eiffel !' },
      { sub: '🇫🇷 France', q: '🏔️ Quel est le plus haut sommet de France ?', ans: 'Le Mont Blanc', opts: ['Le Mont Blanc', 'L’Everest', 'Le Mont Fuji', 'Le Vésuve'], hint: 'Dans les Alpes, à 4 808 mètres !' },
      { sub: '🇫🇷 France', q: '💰 Combien de centimes font 1 Euro (1 €) ?', ans: '100 centimes', opts: ['100 centimes', '10 centimes', '50 centimes', '1000 centimes'], hint: '1 € = 100 centimes !' }
    ]
  },
  uk: {
    en: [
      { sub: '🇬🇧 UK', q: '🇬🇧 Which river flows through London past Big Ben?', ans: 'River Thames', opts: ['River Thames', 'River Seine', 'River Nile', 'Amazon River'], hint: 'Tower Bridge crosses over it!' },
      { sub: '🇬🇧 UK', q: '💰 How many pence (p) make 1 British Pound (£1)?', ans: '100 pence', opts: ['100 pence', '10 pence', '50 pence', '1000 pence'], hint: '£1 = 100p!' },
      { sub: '🇬🇧 UK', q: '🗺️ How many countries make up the United Kingdom?', ans: '4 (England, Scotland, Wales, N. Ireland)', opts: ['4 (England, Scotland, Wales, N. Ireland)', '2', '6', '10'], hint: 'Four nations united together!' }
    ],
    ar: [
      { sub: '🇬🇧 بريطانيا', q: '🇬🇧 ما اسم النهر الذي يمر في لندن بجانب ساعة بيغ بن؟', ans: 'نهر التايمز', opts: ['نهر التايمز', 'نهر السين', 'نهر النيل', 'نهر الفرات'], hint: 'يمر تحت جسر البرج الشهير!' },
      { sub: '🇬🇧 بريطانيا', q: '💰 كم بنساً يساوي الجنيه الإسترليني الواحد (£1)؟', ans: '100 بنس', opts: ['100 بنس', '10 بنسات', '50 بنساً', '1000 بنس'], hint: 'الجنيه = 100 بنس!' },
      { sub: '🇬🇧 بريطانيا', q: '🗺️ ما هي عاصمة المملكة المتحدة؟', ans: 'لندن', opts: ['لندن', 'باريس', 'روما', 'دبلن'], hint: 'مدينة ساعة بيغ بن!' }
    ],
    fr: [
      { sub: '🇬🇧 Royaume-Uni', q: '🇬🇧 Quel fleuve traverse Londres près de Big Ben ?', ans: 'La Tamise', opts: ['La Tamise', 'La Seine', 'Le Nil', 'Le Rhin'], hint: 'En anglais : River Thames !' },
      { sub: '🇬🇧 Royaume-Uni', q: '💰 Combien de pence font 1 Livre sterling (1 £) ?', ans: '100 pence', opts: ['100 pence', '10 pence', '50 pence', '1000 pence'], hint: '1 £ = 100p !' },
      { sub: '🇬🇧 Royaume-Uni', q: '🗺️ Combien de nations composent le Royaume-Uni ?', ans: '4 nations', opts: ['4 nations', '2 nations', '6 nations', '8 nations'], hint: 'Angleterre, Écosse, Pays de Galles et Irlande du Nord !' }
    ]
  },
  us: {
    en: [
      { sub: '🇺🇸 USA', q: '🇺🇸 How many states are in the United States of America?', ans: '50 states', opts: ['50 states', '13 states', '25 states', '100 states'], hint: 'Count the stars on the US flag!' },
      { sub: '🇺🇸 USA', q: '🏛️ What is the capital city of the United States?', ans: 'Washington, D.C.', opts: ['Washington, D.C.', 'New York', 'Los Angeles', 'Chicago'], hint: 'Home of the White House!' },
      { sub: '🇺🇸 USA', q: '💰 How many cents make 1 US Dollar ($1)?', ans: '100 cents', opts: ['100 cents', '25 cents', '50 cents', '1000 cents'], hint: '4 quarters = 100 cents = $1!' }
    ],
    ar: [
      { sub: '🇺🇸 أمريكا', q: '🇺🇸 كم عدد الولايات في الولايات المتحدة الأمريكية؟', ans: '50 ولاية', opts: ['50 ولاية', '13 ولاية', '25 ولاية', '100 ولاية'], hint: 'بعدد النجوم على العلم الأمريكي!' },
      { sub: '🇺🇸 أمريكا', q: '🏛️ ما هي عاصمة الولايات المتحدة الأمريكية؟', ans: 'واشنطن العاصمة', opts: ['واشنطن العاصمة', 'نيويورك', 'لوس أنجلوس', 'شيكاغو'], hint: 'فيها البيت الأبيض!' },
      { sub: '🇺🇸 أمريكا', q: '💰 كم سنتاً يساوي الدولار الأمريكي الواحد ($1)؟', ans: '100 سنت', opts: ['100 سنت', '25 سنتاً', '50 سنتاً', '1000 سنت'], hint: '1 دولار = 100 سنت!' }
    ],
    fr: [
      { sub: '🇺🇸 États-Unis', q: '🇺🇸 Combien d’États comptent les États-Unis ?', ans: '50 États', opts: ['50 États', '13 États', '25 États', '100 États'], hint: 'Autant que d’étoiles sur le drapeau !' },
      { sub: '🇺🇸 États-Unis', q: '🏛️ Quelle est la capitale des États-Unis ?', ans: 'Washington, D.C.', opts: ['Washington, D.C.', 'New York', 'Miami', 'Chicago'], hint: 'La ville de la Maison-Blanche !' },
      { sub: '🇺🇸 États-Unis', q: '💰 Combien de cents font 1 Dollar américain (1 $) ?', ans: '100 cents', opts: ['100 cents', '25 cents', '50 cents', '1000 cents'], hint: '4 quarters = 100 cents !' }
    ]
  }
};
