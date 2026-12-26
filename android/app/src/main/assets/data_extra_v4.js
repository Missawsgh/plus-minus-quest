/* v4.0.0 Expansion Pack — Doubles Arabic & French Science, World & Logic Banks (144 new curated questions!) */
(function () {
  const ADD = {
    science_ar: {
      age4_5: [
        { sub: 'الحيوانات', q: 'أي حيوان يستطيع الطيران في السماء؟ 🦅', ans: 'الطائر', opts: ['الطائر', 'السمكة', 'السلحفاة', 'الحصان'], hint: 'له ريش وجناحان!' },
        { sub: 'جسمي', q: 'بأي عضو نشم رائحة الزهور؟ 🌷', ans: 'الأنف', opts: ['الأنف', 'الأذن', 'اليد', 'الركبة'], hint: 'في منتصف الوجه!' },
        { sub: 'الطقس', q: 'ماذا ينزل من السماء عندما تمطر؟ 🌧️', ans: 'قطرات الماء', opts: ['قطرات الماء', 'الرمل', 'الحجارة', 'الورق'], hint: 'نحمل المظلة بسببه!' },
        { sub: 'الفصول', q: 'ما أبرد فصل في السنة؟ ⛄', ans: 'الشتاء', opts: ['الشتاء', 'الصيف', 'الربيع', 'الخريف'], hint: 'نرتدي فيه المعطف الدافئ!' },
        { sub: 'صغار الحيوانات', q: 'صغير القطة يُسمى...', ans: 'هريرة', opts: ['هريرة', 'جرو', 'عجل', 'كتكوت'], hint: 'قطة صغيرة لطيفة!' },
        { sub: 'صغار الحيوانات', q: 'صغير الدجاجة يُسمى...', ans: 'كتكوت', opts: ['كتكوت', 'جرو', 'شبل', 'حمل'], hint: 'يخرج من البيضة لونه أصفر!' }
      ],
      age6_7: [
        { sub: 'الحشرات', q: 'كم رجلاً للحشرة؟ 🐞', ans: '6', opts: ['6', '4', '8', '10'], hint: 'للعنكبوت 8 أرجل، أما الحشرة فلها 6!' },
        { sub: 'جسم الإنسان', q: 'أي عضو يساعدنا على التنفس؟', ans: 'الرئتان', opts: ['الرئتان', 'العظام', 'الأسنان', 'الأذنان'], hint: 'تمتلئان بالهواء عند الشهيق!' },
        { sub: 'حالات المادة', q: 'البخار المتصاعد من الماء المغلي هو:', ans: 'غاز', opts: ['غاز', 'صلب', 'سائل', 'معدن'], hint: 'يتطاير في الهواء!' },
        { sub: 'المغناطيس', q: 'أي جسم ينجذب للمغناطيس؟ 🧲', ans: 'دبوس حديد', opts: ['دبوس حديد', 'مكعب خشب', 'ملعقة بلاستيك', 'كرة مطاط'], hint: 'المغناطيس يجذب الحديد!' },
        { sub: 'الحيوانات', q: 'الحيوانات التي تأكل النباتات فقط تُسمى:', ans: 'آكلات الأعشاب', opts: ['آكلات الأعشاب', 'آكلات اللحوم', 'أسماك', 'حشرات'], hint: 'تتغذى على الأعشاب والأوراق!' },
        { sub: 'البيئات', q: 'أي حيوان يتحمل حرارة الصحراء والعطش؟ 🐪', ans: 'الجمل', opts: ['الجمل', 'البطريق', 'الدب القطبي', 'الحوت'], hint: 'يُلقّب بسفينة الصحراء!' }
      ],
      age8_9: [
        { sub: 'الكواكب', q: 'أي كوكب يُعرف باسم (الكوكب الأحمر)؟', ans: 'المريخ', opts: ['المريخ', 'الزهرة', 'عطارد', 'زحل'], hint: 'بسبب تربة أكسيد الحديد الحمراء!' },
        { sub: 'جسم الإنسان', q: 'كم عدد عظام جسم الإنسان البالغ تقريباً؟', ans: '206', opts: ['206', '52', '100', '500'], hint: 'أكثر من مئتي عظمة بقليل!' },
        { sub: 'الأرض', q: 'الصخور المنصهرة داخل البركان تُسمى:', ans: 'الصهارة (الماجما)', opts: ['الصهارة (الماجما)', 'الرخام', 'الجليد', 'الرمل'], hint: 'وعند خروجها تسمى الحمم البركانية!' },
        { sub: 'الطاقة', q: 'تنتج الألواح الشمسية الكهرباء من:', ans: 'ضوء الشمس', opts: ['ضوء الشمس', 'الفحم', 'الرياح', 'النفط'], hint: 'طاقة نظيفة من الشمس!' },
        { sub: 'السلاسل الغذائية', q: 'في السلسلة الغذائية تُسمى النباتات الخضراء:', ans: 'مُنتِجات', opts: ['مُنتِجات', 'مفترسات', 'محللات', 'طفيليات'], hint: 'تنتج غذاءها بنفسها!' },
        { sub: 'الطقس', q: 'ما الأداة التي تقيس درجة الحرارة؟ 🌡️', ans: 'الترمومتر', opts: ['الترمومتر', 'البوصلة', 'المسطرة', 'التلسكوب'], hint: 'نستخدمه لقياس حرارة الجو أو الجسم!' }
      ],
      age10_12: [
        { sub: 'الكيمياء', q: 'ما الغاز الذي نخرجه في الزفير ويمتصه النبات؟', ans: 'ثاني أكسيد الكربون', opts: ['ثاني أكسيد الكربون', 'الهيليوم', 'النيون', 'الأرجون'], hint: 'صيغته CO2!' },
        { sub: 'الأحياء', q: 'أي خلايا في الدم تحارب الجراثيم والعدوى؟', ans: 'خلايا الدم البيضاء', opts: ['خلايا الدم البيضاء', 'خلايا الدم الحمراء', 'خلايا الجلد', 'خلايا العظم'], hint: 'هي خط الدفاع المناعي للجسم!' },
        { sub: 'الفيزياء', q: 'المواد مثل النحاس التي تسمح بمرور الكهرباء تُسمى:', ans: 'موصلات', opts: ['موصلات', 'عوازل', 'مرايا', 'عدسات'], hint: 'المطاط عازل، أما المعادن فهي...' },
        { sub: 'الفضاء', q: 'كم تستغرق الأرض لتدور دورة كاملة حول الشمس؟', ans: '365 يوماً', opts: ['365 يوماً', '24 ساعة', '30 يوماً', '7 أيام'], hint: 'سنة كاملة!' },
        { sub: 'الفضاء', q: 'ما السبب الرئيسي لظاهرة المد والجزر في المحيطات؟', ans: 'جاذبية القمر', opts: ['جاذبية القمر', 'حركة الأسماك', 'البراكين', 'الطائرات'], hint: 'قوة جذب القمر لمياه البحار!' },
        { sub: 'الأحياء', q: 'أي جزء في الخلية النباتية يقوم بالبناء الضوئي؟', ans: 'البلاستيدة الخضراء', opts: ['البلاستيدة الخضراء', 'النواة', 'العظم', 'الوريد'], hint: 'تحتوي على صبغة الكلوروفيل الخضراء!' }
      ]
    },
    world_ar: {
      age4_5: [
        { sub: 'أماكن', q: 'أين يعيش البطريق؟ 🐧', ans: 'في الثلج البارد', opts: ['في الثلج البارد', 'في الصحراء الحارة', 'فوق الأشجار', 'في البركان'], hint: 'في القارة القطبية الجنوبية!' },
        { sub: 'المواصلات', q: 'ما الوسيلة التي تطير بين الدول؟ ✈️', ans: 'الطائرة', opts: ['الطائرة', 'الدراجة', 'الغواصة', 'الجرار'], hint: 'لها جناحان وتطير فوق السحاب!' },
        { sub: 'تضاريس', q: 'قمة صخرية عالية جداً تلامس السحاب هي:', ans: 'الجبل', opts: ['الجبل', 'البركة', 'الحديقة', 'الشاطئ'], hint: 'يتسلقه المغامرون!' },
        { sub: 'المهن', q: 'من يقود الطائرة؟ ✈️', ans: 'الطيار', opts: ['الطيار', 'الخباز', 'المزارع', 'النجار'], hint: 'يجلس في قمرة القيادة!' },
        { sub: 'المهن', q: 'من يعالج المرضى في المستشفى؟ 🩺', ans: 'الطبيب', opts: ['الطبيب', 'الصياد', 'السائق', 'الرسام'], hint: 'يرتدي المعطف الأبيض!' },
        { sub: 'عالمنا', q: 'ما اللون الذي يرمز للغابات والأشجار على الخريطة؟', ans: 'الأخضر', opts: ['الأخضر', 'الأزرق', 'الأسود', 'الوردي'], hint: 'مثل لون أوراق الشجر!' }
      ],
      age6_7: [
        { sub: 'الأعلام', q: 'أي دولة علمها عنابي وأبيض بأسنان متعرجة؟ 🇶🇦', ans: 'قطر', opts: ['قطر', 'اليابان', 'البرازيل', 'فرنسا'], hint: 'دولة عربية جميلة في الخليج!' },
        { sub: 'الأعلام', q: 'أي دولة علمها دائرة حمراء على خلفية بيضاء؟ 🇯🇵', ans: 'اليابان', opts: ['اليابان', 'مصر', 'إيطاليا', 'كندا'], hint: 'تُعرف بأرض الشمس المشرقة!' },
        { sub: 'البوصلة', q: 'الاتجاهات الأربعة هي: شمال، جنوب، شرق، و...', ans: 'غرب', opts: ['غرب', 'أعلى', 'وسط', 'يمين'], hint: 'تغرب الشمس من جهته!' },
        { sub: 'القارات', q: 'أي قارة يغطيها الجليد بالكامل في القطب الجنوبي؟', ans: 'أنتاركتيكا', opts: ['أنتاركتيكا', 'أفريقيا', 'أوروبا', 'آسيا'], hint: 'موطن البطاريق!' },
        { sub: 'الأعلام', q: 'أي دولة يظهر على علمها ورقة قيقب حمراء؟ 🇨🇦', ans: 'كندا', opts: ['كندا', 'إيطاليا', 'قطر', 'مصر'], hint: 'في أمريكا الشمالية!' },
        { sub: 'الطبيعة', q: 'غابات الأمازون هي أكبر ___ في العالم:', ans: 'غابة مطيرة', opts: ['غابة مطيرة', 'صحراء', 'بركان', 'بحيرة جليدية'], hint: 'مليئة بالأشجار الطويلة في أمريكا الجنوبية!' }
      ],
      age8_9: [
        { sub: 'العواصم', q: 'ما عاصمة مصر؟ 🇪🇬', ans: 'القاهرة', opts: ['القاهرة', 'الرياض', 'الدوحة', 'تونس'], hint: 'تقع بجانب أهرامات الجيزة!' },
        { sub: 'العواصم', q: 'ما عاصمة المملكة المتحدة (بريطانيا)؟ 🇬🇧', ans: 'لندن', opts: ['لندن', 'باريس', 'مدريد', 'دبلن'], hint: 'تشتهر بساعة بيغ بن!' },
        { sub: 'معالم العالم', q: 'في أي دولة يقع سور الصين العظيم؟', ans: 'الصين', opts: ['الصين', 'الهند', 'تركيا', 'اليونان'], hint: 'يمتد آلاف الكيلومترات في آسيا!' },
        { sub: 'معالم العالم', q: 'في أي دولة يقع مدرج الكولوسيوم الشهير؟', ans: 'إيطاليا', opts: ['إيطاليا', 'فرنسا', 'إسبانيا', 'اليونان'], hint: 'في مدينة روما!' },
        { sub: 'القارات', q: 'في أي قارة تقع البرازيل والأرجنتين؟', ans: 'أمريكا الجنوبية', opts: ['أمريكا الجنوبية', 'أفريقيا', 'أوروبا', 'آسيا'], hint: 'جنوب أمريكا الشمالية!' },
        { sub: 'العواصم', q: 'ما عاصمة سلطنة عُمان؟ 🇴🇲', ans: 'مسقط', opts: ['مسقط', 'الدوحة', 'المنامة', 'الكويت'], hint: 'مدينة ساحلية جميلة في الخليج!' }
      ],
      age10_12: [
        { sub: 'العواصم', q: 'ما عاصمة البرازيل؟ 🇧🇷', ans: 'برازيليا', opts: ['برازيليا', 'ريو دي جانيرو', 'ساو باولو', 'ليما'], hint: 'اسمها مشتق من اسم الدولة!' },
        { sub: 'الجغرافيا', q: 'أي دولة تمتد عبر قارتي أوروبا وآسيا معاً؟', ans: 'تركيا', opts: ['تركيا', 'إسبانيا', 'المغرب', 'البرتغال'], hint: 'تقع إسطنبول على مضيق البوسفور!' },
        { sub: 'معالم العالم', q: 'بنى الإنكا مدينة ماتشو بيتشو في دولة:', ans: 'بيرو', opts: ['بيرو', 'المكسيك', 'تشيلي', 'مصر'], hint: 'في جبال الأنديز بأمريكا الجنوبية!' },
        { sub: 'المحيطات', q: 'أي محيط يطل على الهند وأستراليا وشرق أفريقيا؟', ans: 'المحيط الهندي', opts: ['المحيط الهندي', 'المحيط الأطلسي', 'المحيط المتجمد', 'المحيط الهادئ'], hint: 'سُمي باسم الهند!' },
        { sub: 'الخرائط', q: 'الخطوط الممتدة من القطب الشمالي للجنوبي تُسمى:', ans: 'خطوط الطول', opts: ['خطوط الطول', 'دوائر العرض', 'المدارات', 'الارتفاعات'], hint: 'تُستخدم لحساب فروق التوقيت!' },
        { sub: 'الجبال', q: 'أعلى قمة جبلية في قارة أفريقيا هي:', ans: 'كليمنجارو', opts: ['كليمنجارو', 'إيفرست', 'مون بلان', 'فوجي'], hint: 'تقع في تنزانيا!' }
      ]
    },
    logic_ar: {
      age4_5: [
        { sub: 'المختلف', q: 'أي واحد لا ينتمي للمجموعة؟', ans: '🐟 سمكة', opts: ['🐟 سمكة', '🐱 قطة', '🐶 كلب', '🐰 أرنب'], hint: 'ثلاثة تمشي على الأرض، وواحدة تسبح!' },
        { sub: 'الأشكال', q: 'كم زاوية للمربع؟ 🟦', ans: '4', opts: ['4', '3', '5', '2'], hint: 'للمربع أربعة أضلاع متساوية وأربع زوايا!' },
        { sub: 'النمط', q: '🍎 🍎 🍌 🍎 🍎 ___', ans: '🍌', opts: ['🍌', '🍎', '🍊', '🍇'], hint: 'تفاحتان ثم موزة واحدة!' },
        { sub: 'لغز', q: 'كلما جفّفتُك أصبحتُ مبللةً أكثر، من أنا؟', ans: 'المنشفة', opts: ['المنشفة', 'القبعة', 'الملعقة', 'الكتاب'], hint: 'نستخدمها بعد الاستحمام!' },
        { sub: 'النمط', q: '☀️ ☁️ ☀️ ☁️ ☀️ ___', ans: '☁️', opts: ['☁️', '☀️', '⭐', '🌙'], hint: 'شمس ثم غيمة بالتناوب!' },
        { sub: 'المختلف', q: 'أي واحد لا نأكله؟', ans: '📚 كتاب', opts: ['📚 كتاب', '🍞 خبز', '🧀 جبن', '🍓 فراولة'], hint: 'الكتاب نقرأه ولا نأكله!' }
      ],
      age6_7: [
        { sub: 'المختلف', q: 'أي واحد لا ينتمي للمجموعة؟', ans: '🥕 جزرة', opts: ['🥕 جزرة', '🚲 دراجة', '🚌 حافلة', '🚂 قطار'], hint: 'ثلاثة منها وسائل مواصلات!' },
        { sub: 'الأشكال', q: 'كم ضلعاً للشكل الخماسي؟', ans: '5', opts: ['5', '4', '6', '8'], hint: 'اسمه خماسي من الرقم خمسة!' },
        { sub: 'النمط', q: 'أ، ب، ت، أ، ب، ___', ans: 'ت', opts: ['ت', 'أ', 'ج', 'ب'], hint: 'المجموعة أ-ب-ت تتكرر!' },
        { sub: 'العلاقات', q: 'القفاز لليد، والجورب لـ ___', ans: 'القدم', opts: ['القدم', 'الرأس', 'الأذن', 'الأنف'], hint: 'أين نرتدي الجورب؟' },
        { sub: 'المنطق', q: 'مع سارة 3 تفاحات أعطتها أمها تفاحتين، كم أصبح معها؟', ans: '5', opts: ['5', '4', '6', '2'], hint: '3 + 2 = 5!' },
        { sub: 'لغز', q: 'له أسنان كثيرة ولا يعضّ أحداً، ما هو؟', ans: 'المشط', opts: ['المشط', 'الأسد', 'التمساح', 'الحقيبة'], hint: 'نسرّح به شعرنا كل صباح!' }
      ],
      age8_9: [
        { sub: 'النمط', q: '10، 20، 40، 80، ___', ans: '160', opts: ['160', '100', '120', '90'], hint: 'كل عدد يتضاعف مرتين!' },
        { sub: 'العلاقات', q: 'الترمومتر للحرارة، والساعة لـ ___', ans: 'الوقت', opts: ['الوقت', 'الوزن', 'الطول', 'الصوت'], hint: 'ماذا تقيس الساعة؟' },
        { sub: 'المنطق', q: 'سبقت مايا عمر، وسبق عمر علياً. من فاز بالمركز الأول؟', ans: 'مايا', opts: ['مايا', 'عمر', 'علي', 'تعادل'], hint: 'الترتيب: مايا ثم عمر ثم علي!' },
        { sub: 'منطق ذكي', q: 'إذا اصطادت 3 قطط 3 فئران في 3 دقائق، كم دقيقة تحتاج قطة واحدة لصيد فأر واحد؟', ans: '3 دقائق', opts: ['3 دقائق', 'دقيقة واحدة', '9 دقائق', '6 دقائق'], hint: 'كل قطة تصطاد فأرها في نفس الوقت!' },
        { sub: 'الأعداد', q: 'عدد إذا ضربته في نفسه أعطاك 49، ما هو؟', ans: '7', opts: ['7', '6', '8', '9'], hint: '7 × 7 = 49!' },
        { sub: 'لغز', q: 'يسير بلا قدمين، ويبكي بلا عينين، ما هو؟', ans: 'السحاب', opts: ['السحاب', 'السيارة', 'السمكة', 'الشجرة'], hint: 'يمشي في السماء وينزل المطر!' }
      ],
      age10_12: [
        { sub: 'الشفرة', q: 'إذا كان A=1 و B=2 و C=3 فما رقم الحرف D؟', ans: '4', opts: ['4', '5', '3', '6'], hint: 'رابع حرف في الأبجدية الإنجليزية!' },
        { sub: 'العلاقات', q: 'المؤلف للكتاب، والمهندس المعماري لـ ___', ans: 'المبنى', opts: ['المبنى', 'الأغنية', 'اللوحة', 'الحديقة'], hint: 'من يصمم المباني؟' },
        { sub: 'منطق رياضي', q: 'ثمن مضرب وكرة 11 ريالاً. المضرب أغلى من الكرة بـ 10 ريالات. كم ثمن الكرة؟', ans: '0.5 ريال', opts: ['0.5 ريال', '1 ريال', '2 ريال', '5 ريالات'], hint: 'الكرة 0.5 + المضرب 10.5 = 11!' },
        { sub: 'متتالية', q: '3، 6، 12، 24، ___', ans: '48', opts: ['48', '36', '40', '30'], hint: 'نضرب في 2 في كل خطوة!' },
        { sub: 'الأشكال', q: 'مجموع زوايا أي مثلث يساوي دائماً:', ans: '180°', opts: ['180°', '90°', '360°', '100°'], hint: 'نصف دائرة كاملة (360 ÷ 2)!' },
        { sub: 'منطق', q: 'أي عدد يأتي بعد 100، 91، 82، 73، ___؟', ans: '64', opts: ['64', '63', '65', '60'], hint: 'نطرح 9 في كل خطوة!' }
      ]
    },
    science_fr: {
      age4_5: [
        { sub: 'Animaux', q: 'Quel animal vole dans le ciel ? 🦅', ans: 'L’oiseau', opts: ['L’oiseau', 'Le poisson', 'La tortue', 'Le cheval'], hint: 'Il a des plumes et des ailes !' },
        { sub: 'Mon corps', q: 'Avec quoi sent-on les fleurs ? 🌷', ans: 'Le nez', opts: ['Le nez', 'Les mains', 'Les genoux', 'Les oreilles'], hint: 'Au milieu du visage !' },
        { sub: 'Météo', q: 'Qu’est-ce qui tombe du ciel quand il pleut ? 🌧️', ans: 'Des gouttes d’eau', opts: ['Des gouttes d’eau', 'Du sable', 'Des cailloux', 'Des feuilles'], hint: 'On ouvre son parapluie !' },
        { sub: 'Saisons', q: 'Quelle est la saison la plus froide ? ⛄', ans: 'L’hiver', opts: ['L’hiver', 'L’été', 'Le printemps', 'L’automne'], hint: 'C’est le temps des manteaux et de la neige !' },
        { sub: 'Bébés animaux', q: 'Le bébé du chat s’appelle :', ans: 'Un chaton', opts: ['Un chaton', 'Un chiot', 'Un poussin', 'Un veau'], hint: 'Un tout petit chat !' },
        { sub: 'Bébés animaux', q: 'Le bébé du chien s’appelle :', ans: 'Un chiot', opts: ['Un chiot', 'Un chaton', 'Un caneton', 'Un agneau'], hint: 'Un petit chien joueur !' }
      ],
      age6_7: [
        { sub: 'Insectes', q: 'Combien de pattes a un insecte ? 🐞', ans: '6', opts: ['6', '4', '8', '10'], hint: 'Les araignées en ont 8, les insectes 6 !' },
        { sub: 'Corps humain', q: 'Quels organes nous permettent de respirer ?', ans: 'Les poumons', opts: ['Les poumons', 'Les os', 'Les dents', 'Les oreilles'], hint: 'Ils se gonflent d’air dans la poitrine !' },
        { sub: 'Matière', q: 'La vapeur d’une bouilloire chaude est un :', ans: 'Gaz', opts: ['Gaz', 'Solide', 'Liquide', 'Métal'], hint: 'Elle monte dans l’air !' },
        { sub: 'Aimants', q: 'Quel objet est attiré par un aimant ? 🧲', ans: 'Un trombone', opts: ['Un trombone', 'Un cube en bois', 'Une cuillère en plastique', 'Une balle en caoutchouc'], hint: 'Les aimants attirent le fer et l’acier !' },
        { sub: 'Animaux', q: 'Les animaux qui ne mangent que des plantes sont :', ans: 'Herbivores', opts: ['Herbivores', 'Carnivores', 'Poissons', 'Robots'], hint: '"Herbe" signifie plante !' },
        { sub: 'Habitats', q: 'Quel animal est le mieux adapté au désert chaud ? 🐪', ans: 'Le chameau', opts: ['Le chameau', 'Le manchot', 'L’ours polaire', 'La baleine'], hint: 'Il peut marcher longtemps sans boire !' }
      ],
      age8_9: [
        { sub: 'Espace', q: 'Quelle planète est surnommée la "Planète Rouge" ?', ans: 'Mars', opts: ['Mars', 'Vénus', 'Mercure', 'Uranus'], hint: 'Sa poussière riche en fer est rouge !' },
        { sub: 'Corps humain', q: 'Environ combien d’os possède un adulte ?', ans: '206', opts: ['206', '52', '100', '500'], hint: 'Un peu plus de deux cents os !' },
        { sub: 'Terre', q: 'La roche fondue à l’intérieur d’un volcan s’appelle :', ans: 'Le magma', opts: ['Le magma', 'Le granit', 'La craie', 'La glace'], hint: 'Dehors, on l’appelle la lave !' },
        { sub: 'Énergie', q: 'Les panneaux solaires produisent de l’électricité grâce au :', ans: 'Soleil', opts: ['Soleil', 'Charbon', 'Vent', 'Pétrole'], hint: 'Énergie solaire !' },
        { sub: 'Écologie', q: 'Dans une chaîne alimentaire, les plantes vertes sont des :', ans: 'Producteurs', opts: ['Producteurs', 'Prédateurs', 'Chasseurs', 'Décomposeurs'], hint: 'Elles produisent leur propre énergie !' },
        { sub: 'Météo', q: 'Quel instrument mesure la température ? 🌡️', ans: 'Le thermomètre', opts: ['Le thermomètre', 'La boussole', 'La règle', 'Le télescope'], hint: '"Thermo" signifie chaleur !' }
      ],
      age10_12: [
        { sub: 'Chimie', q: 'Quel gaz expirons-nous et les plantes absorbent-elles ?', ans: 'Dioxyde de carbone', opts: ['Dioxyde de carbone', 'Hélium', 'Argon', 'Néon'], hint: 'Sa formule est CO2 !' },
        { sub: 'Biologie', q: 'Quelles cellules du sang combattent les infections ?', ans: 'Globules blancs', opts: ['Globules blancs', 'Globules rouges', 'Cellules osseuses', 'Cellules de peau'], hint: 'Les défenseurs du système immunitaire !' },
        { sub: 'Physique', q: 'Les métaux comme le cuivre qui conduisent l’électricité sont :', ans: 'Des conducteurs', opts: ['Des conducteurs', 'Des isolants', 'Des miroirs', 'Des filtres'], hint: 'Le caoutchouc est un isolant !' },
        { sub: 'Espace', q: 'Combien de temps met la Terre pour faire le tour du Soleil ?', ans: '365 jours', opts: ['365 jours', '24 heures', '30 jours', '7 jours'], hint: 'Une année complète !' },
        { sub: 'Espace', q: 'Qu’est-ce qui provoque principalement les marées ?', ans: 'La gravité de la Lune', opts: ['La gravité de la Lune', 'Les poissons', 'Les volcans', 'Les avions'], hint: 'Notre satellite naturel attire les océans !' },
        { sub: 'Biologie', q: 'Dans la cellule végétale, où se fait la photosynthèse ?', ans: 'Chloroplaste', opts: ['Chloroplaste', 'Noyau', 'Os', 'Veine'], hint: 'Il contient la chlorophylle verte !' }
      ]
    },
    world_fr: {
      age4_5: [
        { sub: 'Lieux', q: 'Où vivent les manchots ? 🐧', ans: 'Sur la glace', opts: ['Sur la glace', 'Dans le désert', 'Dans les arbres', 'Dans un volcan'], hint: 'En Antarctique très froid !' },
        { sub: 'Transports', q: 'Quel véhicule vole entre les pays ? ✈️', ans: 'L’avion', opts: ['L’avion', 'Le vélo', 'Le sous-marin', 'Le tracteur'], hint: 'Il a des ailes au-dessus des nuages !' },
        { sub: 'Relief', q: 'Un très haut sommet rocheux dans les nuages est :', ans: 'Une montagne', opts: ['Une montagne', 'Une mare', 'Une plage', 'Un jardin'], hint: 'On peut y faire du ski !' },
        { sub: 'Métiers', q: 'Qui pilote un avion ? ✈️', ans: 'Le pilote', opts: ['Le pilote', 'Le boulanger', 'Le dentiste', 'Le fermier'], hint: 'Il est dans le cockpit !' },
        { sub: 'Métiers', q: 'Qui fait le pain et les croissants ? 🥖', ans: 'Le boulanger', opts: ['Le boulanger', 'Le marin', 'Le facteur', 'Le peintre'], hint: 'Il travaille à la boulangerie !' },
        { sub: 'Notre Monde', q: 'De quelle couleur sont les forêts sur une carte ?', ans: 'Vert', opts: ['Vert', 'Bleu', 'Noir', 'Rose'], hint: 'Comme les feuilles des arbres !' }
      ],
      age6_7: [
        { sub: 'Drapeaux', q: 'Quel pays a un drapeau bordeaux et blanc en zigzag ? 🇶🇦', ans: 'Le Qatar', opts: ['Le Qatar', 'Le Japon', 'Le Brésil', 'La France'], hint: 'Un pays du Golfe persique !' },
        { sub: 'Drapeaux', q: 'Quel pays a un cercle rouge sur fond blanc ? 🇯🇵', ans: 'Le Japon', opts: ['Le Japon', 'L’Égypte', 'L’Italie', 'Le Kenya'], hint: 'Le pays du Soleil levant !' },
        { sub: 'Boussole', q: 'Les 4 points cardinaux sont Nord, Sud, Est et :', ans: 'Ouest', opts: ['Ouest', 'Haut', 'Centre', 'Droite'], hint: 'Le soleil s’y couche le soir !' },
        { sub: 'Continents', q: 'Quel continent glacé est au pôle Sud ?', ans: 'L’Antarctique', opts: ['L’Antarctique', 'L’Afrique', 'L’Europe', 'L’Asie'], hint: 'Le royaume des manchots !' },
        { sub: 'Drapeaux', q: 'Quel pays a une feuille d’érable rouge sur son drapeau ? 🇨🇦', ans: 'Le Canada', opts: ['Le Canada', 'L’Italie', 'Le Qatar', 'L’Égypte'], hint: 'Au nord des États-Unis !' },
        { sub: 'Nature', q: 'L’Amazonie est la plus grande ___ du monde :', ans: 'Forêt tropicale', opts: ['Forêt tropicale', 'Désert', 'Volcan', 'Glacier'], hint: 'En Amérique du Sud !' }
      ],
      age8_9: [
        { sub: 'Capitales', q: 'Quelle est la capitale de l’Égypte ? 🇪🇬', ans: 'Le Caire', opts: ['Le Caire', 'Riyad', 'Doha', 'Tunis'], hint: 'Tout près des pyramides de Gizeh !' },
        { sub: 'Capitales', q: 'Quelle est la capitale de l’Arabie saoudite ? 🇸🇦', ans: 'Riyad', opts: ['Riyad', 'Doha', 'Mascate', 'Amman'], hint: 'Au cœur de la péninsule Arabique !' },
        { sub: 'Monuments', q: 'Dans quel pays se trouve la Grande Muraille ?', ans: 'Chine', opts: ['Chine', 'Inde', 'Turquie', 'Grèce'], hint: 'Elle s’étend sur des milliers de kilomètres !' },
        { sub: 'Monuments', q: 'Dans quel pays se trouve le Colisée ?', ans: 'Italie', opts: ['Italie', 'France', 'Grèce', 'Espagne'], hint: 'À Rome !' },
        { sub: 'Continents', q: 'Sur quel continent sont le Brésil et l’Argentine ?', ans: 'Amérique du Sud', opts: ['Amérique du Sud', 'Afrique', 'Europe', 'Asie'], hint: 'Au sud de l’Amérique du Nord !' },
        { sub: 'Drapeaux', q: 'Quel pays a un drapeau vert, blanc, rouge vertical ? 🇮🇹', ans: 'Italie', opts: ['Italie', 'Suède', 'Japon', 'Brésil'], hint: 'En forme de botte sur la carte !' }
      ],
      age10_12: [
        { sub: 'Capitales', q: 'Quelle est la capitale du Brésil ? 🇧🇷', ans: 'Brasília', opts: ['Brasília', 'Rio de Janeiro', 'São Paulo', 'Lima'], hint: 'Son nom ressemble au nom du pays !' },
        { sub: 'Géographie', q: 'Quel pays s’étend à la fois en Europe et en Asie ?', ans: 'La Turquie', opts: ['La Turquie', 'L’Espagne', 'Le Maroc', 'Le Portugal'], hint: 'Istanbul est sur le détroit du Bosphore !' },
        { sub: 'Monuments', q: 'Le Machu Picchu a été bâti par les Incas au :', ans: 'Pérou', opts: ['Pérou', 'Mexique', 'Chili', 'Égypte'], hint: 'Dans la cordillère des Andes !' },
        { sub: 'Océans', q: 'Quel océan borde l’Inde, l’Australie et l’Afrique de l’Est ?', ans: 'L’océan Indien', opts: ['L’océan Indien', 'L’océan Atlantique', 'L’océan Arctique', 'L’océan Pacifique'], hint: 'Nommé d’après l’Inde !' },
        { sub: 'Cartes', q: 'Les lignes Nord-Sud servant aux fuseaux horaires sont :', ans: 'Les longitudes', opts: ['Les longitudes', 'Les latitudes', 'Les équateurs', 'Les altitudes'], hint: 'Méridiens de pôle à pôle !' },
        { sub: 'Montagnes', q: 'Le mont Kilimandjaro est le plus haut sommet de :', ans: 'L’Afrique', opts: ['L’Afrique', 'L’Europe', 'L’Asie', 'L’Océanie'], hint: 'Situé en Tanzanie !' }
      ]
    },
    logic_fr: {
      age4_5: [
        { sub: 'Intrus', q: 'Quel animal est l’INTRUS ?', ans: '🐟 Poisson', opts: ['🐟 Poisson', '🐱 Chat', '🐶 Chien', '🐰 Lapin'], hint: 'Trois ont des pattes ; un nage dans l’eau !' },
        { sub: 'Formes', q: 'Combien de coins a un CARRÉ ? 🟦', ans: '4', opts: ['4', '3', '5', '2'], hint: 'Quatre côtés égaux et quatre coins !' },
        { sub: 'Suite', q: '🍎 🍎 🍌 🍎 🍎 ___', ans: '🍌', opts: ['🍌', '🍎', '🍊', '🍇'], hint: 'Deux pommes puis une banane !' },
        { sub: 'Devinette', q: 'Plus je sèche, plus je suis mouillée :', ans: 'Une serviette', opts: ['Une serviette', 'Un chapeau', 'Une cuillère', 'Un livre'], hint: 'On l’utilise après le bain !' },
        { sub: 'Suite', q: '☀️ ☁️ ☀️ ☁️ ☀️ ___', ans: '☁️', opts: ['☁️', '☀️', '⭐', '🌙'], hint: 'Soleil puis nuage !' },
        { sub: 'Intrus', q: 'Lequel ne se mange PAS ?', ans: '📚 Livre', opts: ['📚 Livre', '🍞 Pain', '🧀 Fromage', '🍓 Fraise'], hint: 'Un livre se lit !' }
      ],
      age6_7: [
        { sub: 'Intrus', q: 'Quel objet est l’INTRUS ?', ans: '🥕 Carotte', opts: ['🥕 Carotte', '🚲 Vélo', '🚌 Bus', '🚂 Train'], hint: 'Trois sont des moyens de transport !' },
        { sub: 'Formes', q: 'Combien de côtés a un PENTAGONE ?', ans: '5', opts: ['5', '4', '6', '8'], hint: '"Penta" veut dire cinq !' },
        { sub: 'Suite', q: 'A, B, C, A, B, ___', ans: 'C', opts: ['C', 'A', 'D', 'B'], hint: 'Le groupe A-B-C se répète !' },
        { sub: 'Analogie', q: 'Le gant va sur la MAIN, la chaussette sur le ___', ans: 'Pied', opts: ['Pied', 'Nez', 'Bras', 'Front'], hint: 'Où mets-tu une chaussette ?' },
        { sub: 'Logique', q: 'Léo a 3 pommes et reçoit 2 pommes. Combien en a-t-il ?', ans: '5', opts: ['5', '4', '6', '2'], hint: '3 + 2 = 5 !' },
        { sub: 'Devinette', q: 'J’ai plein de dents mais je ne mords jamais :', ans: 'Un peigne', opts: ['Un peigne', 'Un lion', 'Un sac', 'Un lit'], hint: 'Pour se coiffer le matin !' }
      ],
      age8_9: [
        { sub: 'Suite', q: 'A, C, E, G, ___', ans: 'I', opts: ['I', 'H', 'J', 'K'], hint: 'On saute une lettre à chaque fois !' },
        { sub: 'Analogie', q: 'Thermomètre est à CHALEUR comme Horloge est à ___', ans: 'Temps', opts: ['Temps', 'Poids', 'Longueur', 'Son'], hint: 'Que mesure une horloge ?' },
        { sub: 'Logique', q: 'Maya arrive avant Omar, et Omar avant Ali. Qui est 1er ?', ans: 'Maya', opts: ['Maya', 'Omar', 'Ali', 'Égalité'], hint: 'Ordre : Maya → Omar → Ali !' },
        { sub: 'Logique', q: 'Si 3 chats attrapent 3 souris en 3 min, combien de min pour 1 chat et 1 souris ?', ans: '3 min', opts: ['3 min', '1 min', '9 min', '6 min'], hint: 'Chaque chat chasse en même temps !' },
        { sub: 'Nombres', q: 'Quel nombre multiplié par lui-même donne 49 ?', ans: '7', opts: ['7', '6', '8', '9'], hint: '7 × 7 = 49 !' },
        { sub: 'Suite', q: '10, 20, 40, 80, ___', ans: '160', opts: ['160', '100', '120', '90'], hint: 'On double à chaque étape !' }
      ],
      age10_12: [
        { sub: 'Code', q: 'Si A=1, B=2, C=3, quel numéro correspond à D ?', ans: '4', opts: ['4', '5', '3', '6'], hint: 'La 4e lettre de l’alphabet !' },
        { sub: 'Analogie', q: 'Auteur est à LIVRE comme Architecte est à ___', ans: 'Bâtiment', opts: ['Bâtiment', 'Chanson', 'Tableau', 'Jardin'], hint: 'Qui dessine les immeubles ?' },
        { sub: 'Logique', q: 'Une batte et une balle coûtent 11$. La batte coûte 10$ de plus. Prix de la balle ?', ans: '0,50$', opts: ['0,50$', '1$', '2$', '5$'], hint: 'Balle 0,50$ + Batte 10,50$ = 11$ !' },
        { sub: 'Suite', q: 'Z, X, V, T, ___', ans: 'R', opts: ['R', 'S', 'Q', 'P'], hint: 'À reculons dans l’alphabet en sautant 1 lettre !' },
        { sub: 'Géométrie', q: 'La somme des angles d’un triangle vaut toujours :', ans: '180°', opts: ['180°', '90°', '360°', '100°'], hint: 'La moitié d’un cercle (360 ÷ 2) !' },
        { sub: 'Suite', q: '100, 91, 82, 73, ___', ans: '64', opts: ['64', '63', '65', '60'], hint: 'On enlève 9 à chaque étape !' }
      ]
    }
  };

  window.QUEST_BANKS_EXTRA = window.QUEST_BANKS_EXTRA || {};
  for (const [bank, byAge] of Object.entries(ADD)) {
    if (!window.QUEST_BANKS_EXTRA[bank]) window.QUEST_BANKS_EXTRA[bank] = {};
    for (const [age, items] of Object.entries(byAge)) {
      window.QUEST_BANKS_EXTRA[bank][age] = (window.QUEST_BANKS_EXTRA[bank][age] || []).concat(items);
    }
  }
})();
