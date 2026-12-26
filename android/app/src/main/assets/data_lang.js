/* Arabic & French Subjects + Localized Science/World/Logic Banks (Ages 4–12) */
window.QUEST_BANKS_EXTRA = {
  /* ===== ARABIC LANGUAGE SUBJECT (Always Arabic — teaches Arabic!) ===== */
  arabic: {
    age4_5: [
      { sub: 'الحروف', q: '🍎 تفاحة تبدأ بحرف...', ans: 'ت', opts: ['ت', 'ب', 'س', 'م'], hint: 'انطقها: تـ - تـ - تفاحة!' },
      { sub: 'الحروف', q: '🦁 أسد يبدأ بحرف...', ans: 'أ', opts: ['أ', 'د', 'ر', 'ق'], hint: 'أول حرف في الأبجدية العربية!' },
      { sub: 'الحروف', q: '🐟 سمكة تبدأ بحرف...', ans: 'س', opts: ['س', 'ش', 'ن', 'ك'], hint: 'انطقها: سـ - سـ - سمكة!' },
      { sub: 'الحروف', q: '🌙 قمر يبدأ بحرف...', ans: 'ق', opts: ['ق', 'ف', 'ل', 'ع'], hint: 'حرف القاف عليه نقطتان!' },
      { sub: 'الحروف', q: '🏠 بيت يبدأ بحرف...', ans: 'ب', opts: ['ب', 'ت', 'ث', 'ن'], hint: 'حرف الباء تحته نقطة واحدة!' },
      { sub: 'الحروف', q: '☀️ شمس تبدأ بحرف...', ans: 'ش', opts: ['ش', 'س', 'ص', 'ض'], hint: 'حرف الشين عليه ثلاث نقاط!' },
      { sub: 'الحروف', q: 'ما الحرف الذي يأتي بعد حرف (ب)؟', ans: 'ت', opts: ['ت', 'أ', 'ج', 'س'], hint: 'ألف، باء، ...' },
      { sub: 'الأضداد', q: 'ما عكس كلمة (كبير)؟', ans: 'صغير', opts: ['صغير', 'طويل', 'سريع', 'جميل'], hint: 'الفيل كبير والنملة...' },
      { sub: 'الأضداد', q: 'ما عكس كلمة (ساخن)؟', ans: 'بارد', opts: ['بارد', 'دافئ', 'جاف', 'أحمر'], hint: 'المثلجات تكون...' },
      { sub: 'الألوان', q: 'ما لون السماء الصافية؟', ans: 'أزرق', opts: ['أزرق', 'أخضر', 'أصفر', 'أسود'], hint: 'مثل لون البحر الأزرق!' }
    ],
    age6_7: [
      { sub: 'المفرد والجمع', q: 'ما جمع كلمة (كتاب)؟', ans: 'كُتُب', opts: ['كُتُب', 'كتابات', 'مكاتب', 'كتيب'], hint: 'في المكتبة نقرأ الكثير من الـ...' },
      { sub: 'المفرد والجمع', q: 'ما جمع كلمة (قلم)؟', ans: 'أقلام', opts: ['أقلام', 'قلمون', 'قلمان', 'قالم'], hint: 'لديّ علبة فيها عدة...' },
      { sub: 'المفرد والجمع', q: 'ما مفرد كلمة (نجوم)؟', ans: 'نجم', opts: ['نجم', 'سماء', 'قمر', 'نجمة كبيرة'], hint: 'واحد فقط يلمع في السماء!' },
      { sub: 'الأضداد', q: 'ما ضد كلمة (سعيد)؟', ans: 'حزين', opts: ['حزين', 'فرحان', 'نشيط', 'قريب'], hint: 'عكس الفرح والسعادة.' },
      { sub: 'الأضداد', q: 'ما ضد كلمة (ليل)؟', ans: 'نهار', opts: ['نهار', 'قمر', 'ظلام', 'شتاء'], hint: 'الوقت الذي تشرق فيه الشمس!' },
      { sub: 'اللام الشمسية والقمرية', q: 'أي كلمة فيها (لام قمرية) تُنطق؟', ans: 'القمر', opts: ['القمر', 'الشمس', 'التفاح', 'النور'], hint: 'ننطق اللام واضحة في (الـقمر)!' },
      { sub: 'اللام الشمسية والقمرية', q: 'أي كلمة فيها (لام شمسية) لا تُنطق؟', ans: 'الشمس', opts: ['الشمس', 'الباب', 'الكتاب', 'الورد'], hint: 'الحرف بعد اللام مشدّد في (الشّمس)!' },
      { sub: 'أنواع الكلمة', q: 'كلمة (يكتبُ) هي:', ans: 'فعل', opts: ['فعل', 'اسم', 'حرف', 'لون'], hint: 'تدل على عمل نقوم به!' },
      { sub: 'أنواع الكلمة', q: 'كلمة (مدرسة) هي:', ans: 'اسم', opts: ['اسم', 'فعل', 'حرف جر', 'ضمير'], hint: 'اسم مكان نتعلم فيه!' },
      { sub: 'أسماء الإشارة', q: '___ ولدٌ مجتهد.', ans: 'هذا', opts: ['هذا', 'هذه', 'هؤلاء', 'تلك'], hint: 'نستخدم (هذا) للمفرد المذكر.' }
    ],
    age8_9: [
      { sub: 'المرادفات', q: 'ما مرادف كلمة (شجاع)؟', ans: 'جريء', opts: ['جريء', 'خائف', 'بطيء', 'كسول'], hint: 'البطل يتصف بالجرأة والقوة!' },
      { sub: 'المرادفات', q: 'ما مرادف كلمة (واسع)؟', ans: 'فسيح', opts: ['فسيح', 'ضيق', 'قصير', 'قديم'], hint: 'ملعب كبير وفسيح.' },
      { sub: 'الضمائر', q: '___ نحب القراءة كل يوم.', ans: 'نحن', opts: ['نحن', 'أنا', 'هو', 'أنتِ'], hint: 'ضمير المتكلم للجمع!' },
      { sub: 'حروف الجر', q: 'أي كلمة من حروف الجر؟', ans: 'على', opts: ['على', 'ذهب', 'قلم', 'جميل'], hint: 'من، إلى، عن، على، في، بـ، كـ، لـ.' },
      { sub: 'الأفعال', q: 'الفعل الماضي من (يقرأُ) هو:', ans: 'قرأَ', opts: ['قرأَ', 'اقرأْ', 'قارئ', 'قراءة'], hint: 'حدث وانتهى بالأمس!' },
      { sub: 'الأفعال', q: 'فعل الأمر من (يكتبُ) هو:', ans: 'اكتبْ', opts: ['اكتبْ', 'كتبَ', 'كاتب', 'مكتوب'], hint: 'أطلب منك أن تفعل شيئاً!' },
      { sub: 'المثنى', q: 'ما مثنى كلمة (طالب)؟', ans: 'طالبان', opts: ['طالبان', 'طلاب', 'طالبات', 'طالبون'], hint: 'نضيف ألفاً ونوناً للمثنى!' },
      { sub: 'الإملاء', q: 'ما الكتابة الصحيحة للكلمة؟', ans: 'مَسْؤُول', opts: ['مَسْؤُول', 'مسأول', 'مسئولون', 'مسال'], hint: 'الهمزة مضمومة بعد ساكن فتُكتب على واو.' },
      { sub: 'الهمزة', q: 'في كلمة (قراءة) الهمزة مكتوبة على:', ans: 'السطر', opts: ['السطر', 'الألف', 'الواو', 'الياء'], hint: 'انظر لشكل الهمزة بعد حرف المد (ا)!' },
      { sub: 'الأضداد', q: 'ما ضد كلمة (الكرم)؟', ans: 'البخل', opts: ['البخل', 'الجود', 'الصدق', 'العلم'], hint: 'الكريم يعطي بسخاء، وعكسه...' }
    ],
    age10_12: [
      { sub: 'النحو', q: 'في جملة (العلمُ نورٌ)، إعراب كلمة (العلمُ):', ans: 'مبتدأ مرفوع', opts: ['مبتدأ مرفوع', 'فاعل مرفوع', 'مفعول به', 'اسم مجرور'], hint: 'الاسم الذي تبدأ به الجملة الاسمية!' },
      { sub: 'النحو', q: 'في جملة (كتبَ الطالبُ الدرسَ)، إعراب (الدرسَ):', ans: 'مفعول به منصوب', opts: ['مفعول به منصوب', 'فاعل مرفوع', 'خبر مرفوع', 'صفة'], hint: 'هو الذي وقع عليه فعل الكتابة!' },
      { sub: 'النحو', q: 'أي حرف من الحروف الناسخة (إنّ وأخواتها)؟', ans: 'ليتَ', opts: ['ليتَ', 'كانَ', 'صارَ', 'أصبحَ'], hint: 'إنّ، أنّ، كأنّ، لكنّ، ليتَ، لعلّ!' },
      { sub: 'النحو', q: 'علامة رفع جمع المذكر السالم (المعلمون):', ans: 'الواو', opts: ['الواو', 'الألف', 'الضمة', 'الياء'], hint: 'انظر للحرف قبل النون في (المعلمون)!' },
      { sub: 'البلاغة', q: '(الوقت كالسيف) هذا الأسلوب يُسمّى:', ans: 'تشبيه', opts: ['تشبيه', 'استفهام', 'نداء', 'تعجب'], hint: 'استخدمنا أداة التشبيه الكاف (كـ)!' },
      { sub: 'المفردات', q: 'معنى كلمة (المثابرة):', ans: 'الاستمرار والاجتهاد', opts: ['الاستمرار والاجتهاد', 'التسرع', 'النسيان', 'التردد'], hint: 'عدم الاستسلام حتى تحقيق الهدف!' },
      { sub: 'الصرف', q: 'اسم الفاعل من الفعل (كتبَ) هو:', ans: 'كاتب', opts: ['كاتب', 'مكتوب', 'مكتب', 'كتابة'], hint: 'على وزن (فاعل)!' },
      { sub: 'الصرف', q: 'اسم المفعول من الفعل (علمَ) هو:', ans: 'معلوم', opts: ['معلوم', 'عالم', 'عليم', 'معلم'], hint: 'على وزن (مفعول)!' },
      { sub: 'الجموع', q: 'جمع كلمة (شاعر) جمع تكسير:', ans: 'شعراء', opts: ['شعراء', 'شاعرات', 'شعرون', 'أشعار'], hint: 'على وزن (فُعَلاء)!' },
      { sub: 'الإملاء', q: 'لماذا كُتبت الهمزة على ياء في (بئر)؟', ans: 'ما قبلها مكسور', opts: ['ما قبلها مكسور', 'ما قبلها مفتوح', 'ما قبلها مضموم', 'في آخر الكلمة'], hint: 'الكسرة أقوى الحركات وتناسبها الياء!' }
    ]
  },

  /* ===== FRENCH LANGUAGE SUBJECT (Always French — teaches French!) ===== */
  french: {
    age4_5: [
      { sub: 'Couleurs', q: '🔴 Quelle est cette couleur en français ?', ans: 'Rouge', opts: ['Rouge', 'Bleu', 'Vert', 'Jaune'], hint: 'Comme une pomme rouge !' },
      { sub: 'Couleurs', q: '🔵 Quelle est cette couleur en français ?', ans: 'Bleu', opts: ['Bleu', 'Rose', 'Noir', 'Blanc'], hint: 'Comme le ciel et la mer !' },
      { sub: 'Animaux', q: '🐱 Comment dit-on "Cat" en français ?', ans: 'Chat', opts: ['Chat', 'Chien', 'Oiseau', 'Poisson'], hint: 'Miaou ! Le petit...' },
      { sub: 'Animaux', q: '🐶 Comment dit-on "Dog" en français ?', ans: 'Chien', opts: ['Chien', 'Chat', 'Lion', 'Lapin'], hint: 'Ouaf ouaf !' },
      { sub: 'Nombres', q: 'Combien font 1 + 2 en français ?', ans: 'Trois', opts: ['Trois', 'Deux', 'Cinq', 'Un'], hint: 'Un, deux, ... !' },
      { sub: 'Nombres', q: 'Quel nombre vient après QUATRE (4) ?', ans: 'Cinq', opts: ['Cinq', 'Trois', 'Six', 'Deux'], hint: 'Un, deux, trois, quatre, ...' },
      { sub: 'Salutations', q: 'Le matin, on dit :', ans: 'Bonjour', opts: ['Bonjour', 'Bonsoir', 'Merci', 'Pardon'], hint: 'Bon + jour !' },
      { sub: 'Fruits', q: '🍎 Quel est ce fruit en français ?', ans: 'Pomme', opts: ['Pomme', 'Banane', 'Fraise', 'Orange'], hint: 'Une délicieuse pomme rouge !' },
      { sub: 'Contraires', q: 'Le contraire de GRAND est :', ans: 'Petit', opts: ['Petit', 'Gros', 'Beau', 'Vite'], hint: 'Une fourmi est très...' },
      { sub: 'Famille', q: 'Comment dit-on "Thank you" en français ?', ans: 'Merci', opts: ['Merci', 'Salut', 'Oui', 'Non'], hint: 'Un mot magique de politesse !' }
    ],
    age6_7: [
      { sub: 'Articles', q: 'Choisis le bon article : "___ école"', ans: "L'", opts: ["L'", 'Le', 'Les', 'Des'], hint: 'Devant une voyelle (é), "La" devient "L’" !' },
      { sub: 'Articles', q: 'Choisis le bon article : "___ soleil ☀️"', ans: 'Le', opts: ['Le', 'La', 'Les', 'Une'], hint: 'Soleil est masculin singulier !' },
      { sub: 'Pluriel', q: 'Un chat, deux ___', ans: 'Chats', opts: ['Chats', 'Chates', 'Chaux', 'Chatx'], hint: 'On ajoute souvent un "s" au pluriel !' },
      { sub: 'Pluriel', q: 'Un cheval, deux ___', ans: 'Chevaux', opts: ['Chevaux', 'Chevals', 'Chevales', 'Chevaus'], hint: 'Les mots en -al font souvent -aux !' },
      { sub: 'Contraires', q: 'Le contraire de CHAUD est :', ans: 'Froid', opts: ['Froid', 'Doux', 'Long', 'Clair'], hint: 'La glace est...' },
      { sub: 'Contraires', q: 'Le contraire de FACILE est :', ans: 'Difficile', opts: ['Difficile', 'Rapide', 'Simple', 'Petit'], hint: 'Quand un exercice demande beaucoup d’efforts.' },
      { sub: 'Jours', q: 'Quel jour vient après LUNDI ?', ans: 'Mardi', opts: ['Mardi', 'Dimanche', 'Jeudi', 'Samedi'], hint: 'Lundi, ..., mercredi !' },
      { sub: 'Verbe Être', q: '"Je ___ content !"', ans: 'suis', opts: ['suis', 'es', 'est', 'sommes'], hint: 'Je suis, tu es, il est...' },
      { sub: 'Verbe Avoir', q: '"Tu ___ un joli livre."', ans: 'as', opts: ['as', 'ai', 'a', 'avez'], hint: 'J’ai, tu as, il a...' },
      { sub: 'Orthographe', q: 'Comment s’écrit le nombre 10 ?', ans: 'Dix', opts: ['Dix', 'Dis', 'Diz', 'Dixe'], hint: 'Avec un X à la fin !' }
    ],
    age8_9: [
      { sub: 'Conjugaison', q: 'Présent : "Nous ___ au parc." (aller)', ans: 'allons', opts: ['allons', 'allez', 'vont', 'vais'], hint: 'Avec "nous", le verbe finit souvent par -ons !' },
      { sub: 'Conjugaison', q: 'Présent : "Ils ___ leurs devoirs." (faire)', ans: 'font', opts: ['font', 'faisons', 'faites', 'fais'], hint: 'Je fais, tu fais, il fait... ils...' },
      { sub: 'Grammaire', q: 'Dans "Le petit chat dort", quel mot est le VERBE ?', ans: 'dort', opts: ['dort', 'petit', 'chat', 'Le'], hint: 'C’est l’action que fait le chat !' },
      { sub: 'Grammaire', q: 'Dans "Une fleur rouge", quel mot est l’ADJECTIF ?', ans: 'rouge', opts: ['rouge', 'fleur', 'Une', 'est'], hint: 'Il décrit la couleur de la fleur !' },
      { sub: 'Synonymes', q: 'Un synonyme de CONTENT est :', ans: 'Heureux', opts: ['Heureux', 'Triste', 'Fâché', 'Lent'], hint: 'Deux mots qui ont le même sens !' },
      { sub: 'Homophones', q: '"Il ___ un vélo bleu." (verbe avoir)', ans: 'a', opts: ['a', 'à', 'as', 'ont'], hint: 'On peut remplacer par "avait" -> sans accent !' },
      { sub: 'Homophones', q: '"Elle va ___ l’école."', ans: 'à', opts: ['à', 'a', 'as', 'est'], hint: 'On ne peut pas dire "avait l’école" -> avec accent !' },
      { sub: 'Féminin', q: 'Le féminin de CHANTEUR est :', ans: 'Chanteuse', opts: ['Chanteuse', 'Chanteure', 'Chantrice', 'Chantée'], hint: '-eur devient souvent -euse !' },
      { sub: 'Orthographe', q: 'Quelle écriture est correcte ?', ans: 'Beaucoup', opts: ['Beaucoup', 'Baucoup', 'Beaucou', 'Bocoup'], hint: 'B-E-A-U-C-O-U-P !' },
      { sub: 'Mois', q: 'Combien de mois y a-t-il dans une année ?', ans: '12', opts: ['12', '10', '7', '24'], hint: 'De janvier à décembre !' }
    ],
    age10_12: [
      { sub: 'Conjugaison', q: 'Futur simple : "Demain, nous ___ en voyage." (partir)', ans: 'partirons', opts: ['partirons', 'partons', 'partions', 'partirez'], hint: 'Radical + -rons avec "nous" au futur !' },
      { sub: 'Conjugaison', q: 'Imparfait : "Quand j’étais petit, je ___ vite." (courir)', ans: 'courais', opts: ['courais', 'courrai', 'cours', 'couru'], hint: 'À l’imparfait, "je" prend -ais !' },
      { sub: 'Accords', q: '"Les fleurs sont ___." (beau)', ans: 'belles', opts: ['belles', 'beaux', 'belle', 'beau'], hint: '"Fleurs" est féminin pluriel !' },
      { sub: 'Homophones', q: '"___ livres sont passionnants !" (ceux-ci)', ans: 'Ces', opts: ['Ces', 'Ses', 'C’est', 'S’est'], hint: 'Déterminant démonstratif pluriel !' },
      { sub: 'Vocabulaire', q: 'Que signifie le préfixe "re-" dans REFAIRE ?', ans: 'Faire à nouveau', opts: ['Faire à nouveau', 'Ne pas faire', 'Faire avant', 'Faire mal'], hint: 'Relire, refaire, recommencer !' },
      { sub: 'Grammaire', q: 'Quelle est la nature du mot "RAPIDEMENT" ?', ans: 'Adverbe', opts: ['Adverbe', 'Nom', 'Pronom', 'Article'], hint: 'Beaucoup d’adverbes se terminent par -ment !' },
      { sub: 'Synonymes', q: 'Un synonyme de COURAGEUX est :', ans: 'Brave', opts: ['Brave', 'Timide', 'Fragile', 'Bavard'], hint: 'Qui n’a pas peur du danger !' },
      { sub: 'Antonymes', q: 'Le contraire de SILENCIEUX est :', ans: 'Bruyant', opts: ['Bruyant', 'Calme', 'Discret', 'Lent'], hint: 'Qui fait beaucoup de bruit !' },
      { sub: 'Orthographe', q: 'Choisis l’orthographe correcte :', ans: 'Aujourd’hui', opts: ['Aujourd’hui', 'Aujourdhui', 'Au jour d’hui', 'Aujour’dhui'], hint: 'Avec une apostrophe avant "hui" !' },
      { sub: 'Passé composé', q: '"Elle ___ allée à la bibliothèque."', ans: 'est', opts: ['est', 'a', 'as', 'es'], hint: 'Le verbe "aller" se conjugue avec l’auxiliaire ÊTRE !' }
    ]
  },

  /* ===== ARABIC TRANSLATIONS OF SCIENCE, WORLD & LOGIC ===== */
  science_ar: {
    age4_5: [
      { sub: 'الحيوانات', q: 'أي حيوان يعطينا الحليب؟ 🐄', ans: 'البقرة', opts: ['البقرة', 'البطة', 'الضفدع', 'القطة'], hint: 'تعيش في المزرعة وتأكل العشب!' },
      { sub: 'الحيوانات', q: 'أي حيوان يعيش في البحر؟ 🐬', ans: 'الدلفين', opts: ['الدلفين', 'الأسد', 'الجمل', 'الأرنب'], hint: 'يحب السباحة والقفز فوق الأمواج!' },
      { sub: 'السماء', q: 'ما الذي يعطينا الضوء والدفء في النهار؟ ☀️', ans: 'الشمس', opts: ['الشمس', 'الغيمة', 'الصخرة', 'الثلج'], hint: 'تشرق كل صباح في السماء!' },
      { sub: 'جسمي', q: 'بأي عضو نسمع الأصوات؟', ans: 'الأذنان', opts: ['الأذنان', 'الأنف', 'العينان', 'القدمان'], hint: 'على جانبي الرأس!' },
      { sub: 'النباتات', q: 'ماذا يحتاج النبات لينمو؟', ans: 'الماء والشمس', opts: ['الماء والشمس', 'الحلوى', 'الألعاب', 'الأحذية'], hint: 'المطر وأشعة الشمس!' },
      { sub: 'المواد', q: 'عندما يسخن الثلج يتحول إلى...', ans: 'ماء', opts: ['ماء', 'خشب', 'حجر', 'ورق'], hint: 'يذوب الثلج ويصبح سائلاً!' }
    ],
    age6_7: [
      { sub: 'الفضاء', q: 'ما اسم الكوكب الذي نعيش عليه؟ 🌍', ans: 'الأرض', opts: ['الأرض', 'المريخ', 'زحل', 'عطارد'], hint: 'الكوكب الأزرق والأخضر!' },
      { sub: 'الفضاء', q: 'أي كوكب يشتهر بحلقاته الجميلة؟ 🪐', ans: 'زحل', opts: ['زحل', 'المريخ', 'الأرض', 'الزهرة'], hint: 'تحيط به حلقات من الجليد!' },
      { sub: 'النباتات', q: 'أي جزء من النبات يمتص الماء من التربة؟', ans: 'الجذور', opts: ['الجذور', 'الأوراق', 'الأزهار', 'البذور'], hint: 'تنمو تحت الأرض!' },
      { sub: 'جسم الإنسان', q: 'أي عضو يضخ الدم إلى جميع أنحاء الجسم؟ ❤️', ans: 'القلب', opts: ['القلب', 'المعدة', 'الرئتان', 'الأذن'], hint: 'نشعر بنبضه داخل الصدر!' },
      { sub: 'الحيوانات', q: 'تتحول اليرقة في النهاية إلى...', ans: 'فراشة', opts: ['فراشة', 'عنكبوت', 'ضفدع', 'سمكة'], hint: 'تخرج بأجنحة ملونة جميلة!' },
      { sub: 'الطقس', q: 'كيف يظهر قوس قزح في السماء؟ 🌈', ans: 'الشمس والمطر', opts: ['الشمس والمطر', 'الرياح والرمل', 'القمر والثلج', 'الغيوم فقط'], hint: 'ضوء الشمس يمر عبر قطرات المطر!' }
    ],
    age8_9: [
      { sub: 'المجموعة الشمسية', q: 'ما أكبر كوكب في مجموعتنا الشمسية؟', ans: 'المشتري', opts: ['المشتري', 'الأرض', 'المريخ', 'نبتون'], hint: 'كوكب غازي عملاق!' },
      { sub: 'النباتات', q: 'العملية التي يصنع بها النبات غذاءه من الضوء:', ans: 'البناء الضوئي', opts: ['البناء الضوئي', 'التبخر', 'التجمد', 'الجاذبية'], hint: 'تعتمد على ضوء الشمس!' },
      { sub: 'دورة الماء', q: 'تحول الماء إلى بخار بفعل حرارة الشمس يُسمّى:', ans: 'التبخر', opts: ['التبخر', 'التجمد', 'الانصهار', 'الترسب'], hint: 'تختفي برك الماء في الأيام المشمسة بسببها!' },
      { sub: 'القوى', q: 'ما القوة التي تجذب الأجسام نحو الأرض؟', ans: 'الجاذبية', opts: ['الجاذبية', 'الاحتكاك', 'الكهرباء', 'الضوء'], hint: 'تبقي أقدامنا ثابتة على الأرض!' },
      { sub: 'الحيوانات', q: 'الحيتان والدلافين تُصنّف من:', ans: 'الثدييات', opts: ['الثدييات', 'الأسماك', 'الزواحف', 'الطيور'], hint: 'تتنفس الهواء بالرئتين وترضع صغارها!' },
      { sub: 'الصوت والضوء', q: 'أيهما أسرع: الضوء أم الصوت؟', ans: 'الضوء', opts: ['الضوء', 'الصوت', 'نفس السرعة', 'حسب اللون'], hint: 'نرى البرق قبل أن نسمع الرعد!' }
    ],
    age10_12: [
      { sub: 'الكيمياء', q: 'ما الصيغة الكيميائية للماء؟', ans: 'H2O', opts: ['H2O', 'CO2', 'O2', 'NaCl'], hint: 'ذرتا هيدروجين وذرة أكسجين!' },
      { sub: 'الأحياء', q: 'أصغر وحدة بناء في الكائنات الحية هي:', ans: 'الخلية', opts: ['الخلية', 'الذرة المعدنية', 'العظم', 'الورقة'], hint: 'نراها بالمجهر!' },
      { sub: 'الفيزياء', q: 'القوة التي تبطئ حركة جسم ينزلق على سطح:', ans: 'الاحتكاك', opts: ['الاحتكاك', 'الطفو', 'المد والجزر', 'الضغط'], hint: 'تزداد على الأسطح الخشنة!' },
      { sub: 'الكيمياء', q: 'درجة غليان الماء النقي هي:', ans: '100°C', opts: ['100°C', '0°C', '50°C', '200°C'], hint: 'يتجمد عند 0 ويغلي عند 100!' },
      { sub: 'الغلاف الجوي', q: 'ما الغاز الأكثر وجوداً في الهواء (حوالي 78%)؟', ans: 'النيتروجين', opts: ['النيتروجين', 'الأكسجين', 'ثاني أكسيد الكربون', 'الهيليوم'], hint: 'الأكسجين 21%، والأكبر هو النيتروجين!' },
      { sub: 'الفيزياء', q: 'وحدة قياس القوة هي:', ans: 'نيوتن', opts: ['نيوتن', 'لتر', 'متر', 'ثانية'], hint: 'نسبة إلى العالم إسحاق نيوتن!' }
    ]
  },

  world_ar: {
    age4_5: [
      { sub: 'عالمنا', q: 'ما اللون الذي يدل على البحار على الكرة الأرضية؟ 🌍', ans: 'الأزرق', opts: ['الأزرق', 'الأصفر', 'الأسود', 'الوردي'], hint: 'الماء على الخريطة لونه أزرق!' },
      { sub: 'أماكن', q: 'أين نجد الكثير من الرمال والجمال؟ 🏜️', ans: 'الصحراء', opts: ['الصحراء', 'المحيط', 'القطب المتجمد', 'الغابة'], hint: 'مكان مشمس ورملي!' },
      { sub: 'حيوانات العالم', q: 'أي دولة تشتهر بحيوان الكنغر؟ 🦘', ans: 'أستراليا', opts: ['أستراليا', 'مصر', 'فرنسا', 'اليابان'], hint: 'قارة جزيرة في الجنوب!' },
      { sub: 'تضاريس', q: 'أرض يحيط بها الماء من جميع الجهات هي:', ans: 'جزيرة', opts: ['جزيرة', 'جبل', 'طريق', 'كهف'], hint: 'نصل إليها بالقارب أو الطائرة!' },
      { sub: 'الاتجاهات', q: 'من أي جهة تشرق الشمس كل صباح؟', ans: 'الشرق', opts: ['الشرق', 'الغرب', 'الشمال', 'الجنوب'], hint: 'تشرق من الشرق وتغرب في الغرب!' },
      { sub: 'حيوانات العالم', q: 'أين يعيش دب الباندا العملاق؟ 🐼', ans: 'الصين', opts: ['الصين', 'مصر', 'البرازيل', 'إيطاليا'], hint: 'في قارة آسيا حيث ينمو الخيزران!' }
    ],
    age6_7: [
      { sub: 'العواصم', q: 'ما عاصمة دولة قطر؟ 🇶🇦', ans: 'الدوحة', opts: ['الدوحة', 'القاهرة', 'الرياض', 'باريس'], hint: 'تشتهر بكورنيشها الجميل!' },
      { sub: 'القارات', q: 'كم عدد القارات في العالم؟', ans: '7', opts: ['7', '4', '5', '10'], hint: 'آسيا، أفريقيا، أوروبا، أمريكا الشمالية والجنوبية، أستراليا، القارة القطبية!' },
      { sub: 'معالم العالم', q: 'أين تقع الأهرامات العظيمة؟ 🐪', ans: 'مصر', opts: ['مصر', 'إسبانيا', 'اليابان', 'كندا'], hint: 'على ضفاف نهر النيل!' },
      { sub: 'معالم العالم', q: 'في أي مدينة يقع برج إيفل؟ 🗼', ans: 'باريس', opts: ['باريس', 'لندن', 'طوكيو', 'الدوحة'], hint: 'عاصمة فرنسا!' },
      { sub: 'المحيطات', q: 'ما أكبر محيط على كوكب الأرض؟', ans: 'المحيط الهادئ', opts: ['المحيط الهادئ', 'المحيط المتجمد', 'البحر الأحمر', 'نهر النيل'], hint: 'يغطي ثلث مساحة الأرض!' },
      { sub: 'القارات', q: 'ما أكبر قارة في العالم؟', ans: 'آسيا', opts: ['آسيا', 'أوروبا', 'أستراليا', 'أفريقيا'], hint: 'تقع فيها قطر والهند والصين واليابان!' }
    ],
    age8_9: [
      { sub: 'العواصم', q: 'ما عاصمة المملكة العربية السعودية؟ 🇸🇦', ans: 'الرياض', opts: ['الرياض', 'جدة', 'الدوحة', 'مسقط'], hint: 'في قلب شبه الجزيرة العربية!' },
      { sub: 'العواصم', q: 'ما عاصمة اليابان؟ 🇯🇵', ans: 'طوكيو', opts: ['طوكيو', 'بكين', 'سيول', 'بانكوك'], hint: 'من أكبر مدن آسيا!' },
      { sub: 'الجبال', q: 'ما أعلى قمة جبلية في العالم؟', ans: 'جبل إيفرست', opts: ['جبل إيفرست', 'جبل فوجي', 'جبال الألب', 'كليمنجارو'], hint: 'في جبال الهيمالايا!' },
      { sub: 'الأنهار', q: 'ما النهر الشهير الذي يمر في مصر؟', ans: 'نهر النيل', opts: ['نهر النيل', 'نهر الأمازون', 'نهر التايمز', 'نهر الفرات'], hint: 'من أطول أنهار العالم!' },
      { sub: 'الخرائط', q: 'الخط الوهمي الذي يقسم الأرض لشمال وجنوب:', ans: 'خط الاستواء', opts: ['خط الاستواء', 'خط الطول', 'المدار', 'الأفق'], hint: 'يمر بمنتصف الكرة الأرضية!' },
      { sub: 'الصحاري', q: 'ما أكبر صحراء حارة في العالم؟', ans: 'الصحراء الكبرى', opts: ['الصحراء الكبرى', 'صحراء جوبي', 'الربع الخالي', 'كالاهاري'], hint: 'في شمال أفريقيا!' }
    ],
    age10_12: [
      { sub: 'العواصم', q: 'ما عاصمة أستراليا؟ 🇦🇺', ans: 'كانبرا', opts: ['كانبرا', 'سيدني', 'ملبورن', 'بيرث'], hint: 'ليست سيدني!' },
      { sub: 'العواصم', q: 'ما عاصمة تركيا؟ 🇹🇷', ans: 'أنقرة', opts: ['أنقرة', 'إسطنبول', 'إزمير', 'أنطاليا'], hint: 'ليست إسطنبول!' },
      { sub: 'الجغرافيا', q: 'ما البحر الذي يفصل بين أوروبا وأفريقيا؟', ans: 'البحر المتوسط', opts: ['البحر المتوسط', 'البحر الأحمر', 'بحر العرب', 'بحر البلطيق'], hint: 'تطل عليه مصر وتونس وإيطاليا وإسبانيا!' },
      { sub: 'الجغرافيا', q: 'ما أصغر دولة في العالم مساحةً؟', ans: 'الفاتيكان', opts: ['الفاتيكان', 'موناكو', 'قطر', 'البحرين'], hint: 'تقع داخل مدينة روما!' },
      { sub: 'الجغرافيا', q: 'أي قارة تضم أكبر عدد من الدول (54 دولة)؟', ans: 'أفريقيا', opts: ['أفريقيا', 'آسيا', 'أوروبا', 'أمريكا الجنوبية'], hint: 'ثاني أكبر قارة في العالم!' },
      { sub: 'العواصم', q: 'ما عاصمة كندا؟ 🇨🇦', ans: 'أوتاوا', opts: ['أوتاوا', 'تورونتو', 'فانكوفر', 'مونتريال'], hint: 'تبدأ بحرف الألف!' }
    ]
  },

  logic_ar: {
    age4_5: [
      { sub: 'المختلف', q: 'أي واحد لا ينتمي للمجموعة؟', ans: '🚗 سيارة', opts: ['🚗 سيارة', '🍎 تفاحة', '🍌 موزة', '🍇 عنب'], hint: 'ثلاثة منها فواكه لذيذة!' },
      { sub: 'الأشكال', q: 'كم ضلعاً للمثلث؟ 🔺', ans: '3', opts: ['3', '4', '2', '5'], hint: 'عدّ خطوط المثلث!' },
      { sub: 'الأشكال', q: 'أي شكل مستدير وليس له زوايا؟ ⚪', ans: 'الدائرة', opts: ['الدائرة', 'المربع', 'المثلث', 'النجمة'], hint: 'مثل شكل الكرة!' },
      { sub: 'النمط', q: '⭐ 🌙 ⭐ 🌙 ⭐ ___', ans: '🌙', opts: ['🌙', '⭐', '☀️', '☁️'], hint: 'نجمة، قمر، نجمة، قمر...' },
      { sub: 'لغز', q: 'لي عقارب تدور وأخبرك بالوقت، من أنا؟', ans: 'الساعة', opts: ['الساعة', 'الكرسي', 'الكوب', 'القلم'], hint: 'تيك تاك، تيك تاك!' },
      { sub: 'المختلف', q: 'أي واحد لا ينتمي للمجموعة؟', ans: '👟 حذاء', opts: ['👟 حذاء', '🔴 أحمر', '🔵 أزرق', '🟢 أخضر'], hint: 'ثلاثة منها ألوان!' }
    ],
    age6_7: [
      { sub: 'الأشكال', q: 'كم ضلعاً للشكل السداسي (خلية النحل)؟', ans: '6', opts: ['6', '5', '7', '8'], hint: 'اسمه سداسي من الرقم 6!' },
      { sub: 'العلاقات', q: 'الطائر يطير، والسمكة ___', ans: 'تسبح', opts: ['تسبح', 'تمشي', 'تركض', 'تتسلق'], hint: 'كيف تتحرك السمكة في الماء؟' },
      { sub: 'المنطق', q: 'سارة أطول من عمر، وعمر أطول من علي. من الأطول؟', ans: 'سارة', opts: ['سارة', 'عمر', 'علي', 'نفس الطول'], hint: 'الترتيب: سارة ثم عمر ثم علي!' },
      { sub: 'لغز', q: 'له مفاتيح كثيرة ولا يفتح أي باب، ما هو؟', ans: 'البيانو', opts: ['البيانو', 'السيارة', 'القفل', 'الحقيبة'], hint: 'آلة موسيقية نعزف عليها!' },
      { sub: 'الأيام', q: 'إذا كان اليوم الثلاثاء، فما هو يوم غد؟', ans: 'الأربعاء', opts: ['الأربعاء', 'الاثنين', 'الخميس', 'الجمعة'], hint: 'الأحد، الاثنين، الثلاثاء، ...' },
      { sub: 'النمط', q: '🔴 🔵 🟢 🔴 🔵 ___', ans: '🟢', opts: ['🟢', '🔴', '🟡', '🔵'], hint: 'أحمر، أزرق، أخضر تتكرر!' }
    ],
    age8_9: [
      { sub: 'تسلسل الأعداد', q: '2، 4، 8، 16، ___', ans: '32', opts: ['32', '20', '24', '18'], hint: 'كل عدد يتضاعف (×2)!' },
      { sub: 'العلاقات', q: 'الطبيب في المستشفى، والمعلم في ___', ans: 'المدرسة', opts: ['المدرسة', 'المطار', 'الحديقة', 'المخبز'], hint: 'أين يعمل المعلم؟' },
      { sub: 'الأشكال', q: 'كم ضلعاً للمثمن (إشارة قف)؟', ans: '8', opts: ['8', '6', '7', '10'], hint: 'مثمّن من الرقم ثمانية!' },
      { sub: 'لغز', q: 'فيها مدن وجبال وأنهار، ولكن بلا ماء ولا ناس:', ans: 'الخريطة', opts: ['الخريطة', 'الكوكب', 'الصحراء', 'البحر'], hint: 'نستخدمها لمعرفة الأماكن!' },
      { sub: 'المنطق', q: 'إذا كان قبل يومين هو الجمعة، فما هو اليوم؟', ans: 'الأحد', opts: ['الأحد', 'السبت', 'الاثنين', 'الخميس'], hint: 'الجمعة ← السبت ← الأحد!' },
      { sub: 'الشفرة', q: 'إذا كان أ=1، ب=2، ت=3، فكم يساوي ت + ب؟', ans: '5', opts: ['5', '4', '6', '3'], hint: '3 + 2 = 5!' }
    ],
    age10_12: [
      { sub: 'متتالية', q: '1، 1، 2، 3، 5، 8، ___', ans: '13', opts: ['13', '11', '12', '15'], hint: 'متتالية فيبوناتشي: اجمع آخر عددين 5 + 8!' },
      { sub: 'متتالية', q: '1، 4، 9، 16، 25، ___', ans: '36', opts: ['36', '30', '32', '49'], hint: 'مربعات الأعداد: 6 × 6!' },
      { sub: 'منطق', q: 'تجاوزتَ المتسابق في المركز الثاني، في أي مركز أصبحت الآن؟', ans: 'المركز الثاني', opts: ['المركز الثاني', 'المركز الأول', 'المركز الثالث', 'المركز الرابع'], hint: 'أخذت مكانه، والأول ما زال أمامك!' },
      { sub: 'أشكال ثلاثية', q: 'كم وجهاً للمكعب (حجر النرد)؟', ans: '6', opts: ['6', '4', '8', '12'], hint: 'الأرقام من 1 إلى 6!' },
      { sub: 'لغز ذكي', q: 'أي شهر في السنة فيه 28 يوماً؟', ans: 'كل الشهور الـ12', opts: ['كل الشهور الـ12', 'فبراير فقط', 'أبريل فقط', 'يناير فقط'], hint: 'كل شهر يحتوي على 28 يوماً على الأقل!' },
      { sub: 'منطق', q: 'كل المربعات مستطيلات. الشكل (س) مربع. إذن الشكل (س) هو:', ans: 'مستطيل', opts: ['مستطيل', 'دائرة', 'مثلث', 'سداسي'], hint: 'استنتاج منطقي مباشر!' }
    ]
  },

  /* ===== FRENCH TRANSLATIONS OF SCIENCE, WORLD & LOGIC ===== */
  science_fr: {
    age4_5: [
      { sub: 'Animaux', q: 'Quel animal donne du lait ? 🐄', ans: 'La vache', opts: ['La vache', 'Le canard', 'La grenouille', 'Le chat'], hint: 'Elle vit à la ferme !' },
      { sub: 'Animaux', q: 'Quel animal vit dans l’océan ? 🐬', ans: 'Le dauphin', opts: ['Le dauphin', 'Le lion', 'Le chameau', 'Le lapin'], hint: 'Il nage et saute dans les vagues !' },
      { sub: 'Ciel', q: 'Qu’est-ce qui nous éclaire et nous réchauffe le jour ? ☀️', ans: 'Le Soleil', opts: ['Le Soleil', 'Un nuage', 'Un caillou', 'La neige'], hint: 'Il brille dans le ciel !' },
      { sub: 'Mon corps', q: 'Avec quoi entend-on la musique ?', ans: 'Les oreilles', opts: ['Les oreilles', 'Le nez', 'Les yeux', 'Les pieds'], hint: 'Tu en as deux sur les côtés de la tête !' },
      { sub: 'Plantes', q: 'De quoi une plante a-t-elle besoin pour pousser ?', ans: 'Eau et Soleil', opts: ['Eau et Soleil', 'Bonbons', 'Jouets', 'Chaussures'], hint: 'La pluie et la lumière du soleil !' },
      { sub: 'Matière', q: 'Quand la glace fond, elle devient :', ans: 'De l’eau', opts: ['De l’eau', 'Du bois', 'De la pierre', 'Du papier'], hint: 'La glace fond en liquide !' }
    ],
    age6_7: [
      { sub: 'Espace', q: 'Sur quelle planète vivons-nous ? 🌍', ans: 'La Terre', opts: ['La Terre', 'Mars', 'Saturne', 'Vénus'], hint: 'La planète bleue !' },
      { sub: 'Espace', q: 'Quelle planète est célèbre pour ses grands anneaux ? 🪐', ans: 'Saturne', opts: ['Saturne', 'Mercure', 'Mars', 'La Terre'], hint: 'Ses anneaux de glace sont immenses !' },
      { sub: 'Plantes', q: 'Quelle partie de la plante boit l’eau dans la terre ?', ans: 'Les racines', opts: ['Les racines', 'Les pétales', 'Les fruits', 'Les graines'], hint: 'Elles poussent sous terre !' },
      { sub: 'Corps humain', q: 'Quel organe pompe le sang dans tout le corps ? ❤️', ans: 'Le cœur', opts: ['Le cœur', 'L’estomac', 'Les poumons', 'Les os'], hint: 'Tu peux le sentir battre dans ta poitrine !' },
      { sub: 'Animaux', q: 'La chenille se transforme en...', ans: 'Papillon', opts: ['Papillon', 'Araignée', 'Grenouille', 'Poisson'], hint: 'Il sort avec de jolies ailes colorées !' },
      { sub: 'Météo', q: 'Que faut-il pour voir un arc-en-ciel ? 🌈', ans: 'Soleil et pluie', opts: ['Soleil et pluie', 'Vent et sable', 'Lune et neige', 'Nuages seuls'], hint: 'La lumière traverse les gouttes de pluie !' }
    ],
    age8_9: [
      { sub: 'Espace', q: 'Quelle est la PLUS GRANDE planète du système solaire ?', ans: 'Jupiter', opts: ['Jupiter', 'La Terre', 'Mars', 'Neptune'], hint: 'Une géante gazeuse !' },
      { sub: 'Plantes', q: 'Comment les plantes fabriquent leur nourriture avec la lumière ?', ans: 'Photosynthèse', opts: ['Photosynthèse', 'Évaporation', 'Gravité', 'Hibernation'], hint: '"Photo" signifie lumière !' },
      { sub: 'Cycle de l’eau', q: 'L’eau qui se transforme en vapeur au soleil, c’est :', ans: 'L’évaporation', opts: ['L’évaporation', 'La fusion', 'Le gel', 'L’érosion'], hint: 'Les flaques disparaissent au soleil !' },
      { sub: 'Forces', q: 'Quelle force nous attire vers le sol ?', ans: 'La gravité', opts: ['La gravité', 'Le magnétisme', 'L’électricité', 'La friction'], hint: 'Elle garde nos pieds sur Terre !' },
      { sub: 'Animaux', q: 'Les baleines et les dauphins sont des :', ans: 'Mammifères', opts: ['Mammifères', 'Poissons', 'Reptiles', 'Oiseaux'], hint: 'Ils respirent de l’air avec des poumons !' },
      { sub: 'Physique', q: 'Qu’est-ce qui va le plus vite : la lumière ou le son ?', ans: 'La lumière', opts: ['La lumière', 'Le son', 'Même vitesse', 'Selon le vent'], hint: 'On voit l’éclair avant d’entendre le tonnerre !' }
    ],
    age10_12: [
      { sub: 'Chimie', q: 'Quelle est la formule chimique de l’eau ?', ans: 'H2O', opts: ['H2O', 'CO2', 'O2', 'NaCl'], hint: 'Deux atomes d’hydrogène et un d’oxygène !' },
      { sub: 'Biologie', q: 'Les minuscules briques de tout être vivant sont :', ans: 'Les cellules', opts: ['Les cellules', 'Les cailloux', 'Les fils', 'Les cristaux'], hint: 'On les observe au microscope !' },
      { sub: 'Physique', q: 'Quelle force ralentit un objet qui glisse sur le sol ?', ans: 'Le frottement', opts: ['Le frottement', 'La flottaison', 'L’orbite', 'Le magnétisme'], hint: 'Plus fort sur une surface rugueuse !' },
      { sub: 'Chimie', q: 'À quelle température l’eau pure bout-elle ?', ans: '100°C', opts: ['100°C', '0°C', '50°C', '200°C'], hint: 'Elle gèle à 0°C et bout à 100°C !' },
      { sub: 'Atmosphère', q: 'Quel gaz compose environ 78% de l’air sur Terre ?', ans: 'L’azote', opts: ['L’azote', 'L’oxygène', 'Le CO2', 'L’hélium'], hint: 'L’oxygène représente 21%, le plus grand est l’azote !' },
      { sub: 'Physique', q: 'Quelle est l’unité de mesure de la force ?', ans: 'Le Newton', opts: ['Le Newton', 'Le Litre', 'Le Mètre', 'La Seconde'], hint: 'En hommage à Sir Isaac Newton !' }
    ]
  },

  world_fr: {
    age4_5: [
      { sub: 'Notre Monde', q: 'De quelle couleur sont les océans sur un globe ? 🌍', ans: 'Bleu', opts: ['Bleu', 'Violet', 'Rose', 'Noir'], hint: 'L’eau est toujours bleue sur les cartes !' },
      { sub: 'Lieux', q: 'Où trouve-t-on beaucoup de sable et des chameaux ? 🏜️', ans: 'Le désert', opts: ['Le désert', 'L’océan', 'La banquise', 'La forêt'], hint: 'Il y fait chaud et très ensoleillé !' },
      { sub: 'Animaux du monde', q: 'Quel pays est célèbre pour les kangourous ? 🦘', ans: 'L’Australie', opts: ['L’Australie', 'L’Égypte', 'La France', 'Le Japon'], hint: 'Une grande île-continent au sud !' },
      { sub: 'Relief', q: 'Une terre entourée d’eau de tous les côtés est :', ans: 'Une île', opts: ['Une île', 'Une montagne', 'Une route', 'Une grotte'], hint: 'On y va en bateau ou en avion !' },
      { sub: 'Directions', q: 'Où le Soleil se lève-t-il chaque matin ?', ans: 'À l’Est', opts: ['À l’Est', 'À l’Ouest', 'Au Nord', 'En bas'], hint: 'Il se lève à l’Est et se couche à l’Ouest !' },
      { sub: 'Animaux du monde', q: 'D’où viennent les pandas géants ? 🐼', ans: 'De Chine', opts: ['De Chine', 'Du Brésil', 'De France', 'D’Égypte'], hint: 'Ils mangent du bambou en Asie !' }
    ],
    age6_7: [
      { sub: 'Capitales', q: 'Quelle est la capitale de la France ? 🇫🇷', ans: 'Paris', opts: ['Paris', 'Londres', 'Doha', 'Rome'], hint: 'La ville de la Tour Eiffel !' },
      { sub: 'Capitales', q: 'Quelle est la capitale du Qatar ? 🇶🇦', ans: 'Doha', opts: ['Doha', 'Le Caire', 'Riyad', 'Tokyo'], hint: 'Célèbre pour sa magnifique Corniche !' },
      { sub: 'Continents', q: 'Combien y a-t-il de continents sur Terre ?', ans: '7', opts: ['7', '3', '5', '12'], hint: 'Asie, Afrique, Europe, Amérique N. et S., Océanie, Antarctique !' },
      { sub: 'Monuments', q: 'Dans quel pays sont les grandes Pyramides ? 🐪', ans: 'Égypte', opts: ['Égypte', 'Espagne', 'Japon', 'Canada'], hint: 'Au bord du Nil !' },
      { sub: 'Océans', q: 'Quel est le PLUS GRAND océan du monde ?', ans: 'L’océan Pacifique', opts: ['L’océan Pacifique', 'L’océan Arctique', 'La mer Rouge', 'Le Nil'], hint: 'Il commence par la lettre P !' },
      { sub: 'Continents', q: 'Quel est le plus grand continent du monde ?', ans: 'L’Asie', opts: ['L’Asie', 'L’Europe', 'L’Océanie', 'L’Antarctique'], hint: 'Où se trouvent le Qatar, la Chine et le Japon !' }
    ],
    age8_9: [
      { sub: 'Capitales', q: 'Quelle est la capitale du Japon ? 🇯🇵', ans: 'Tokyo', opts: ['Tokyo', 'Séoul', 'Pékin', 'Bangkok'], hint: 'Une immense métropole en Asie !' },
      { sub: 'Capitales', q: 'Quelle est la capitale du Royaume-Uni ? 🇬🇧', ans: 'Londres', opts: ['Londres', 'Paris', 'Madrid', 'Dublin'], hint: 'La ville de Big Ben !' },
      { sub: 'Montagnes', q: 'Quelle est la plus haute montagne du monde ?', ans: 'Mont Everest', opts: ['Mont Everest', 'Mont Blanc', 'Mont Fuji', 'Kilimandjaro'], hint: 'Dans la chaîne de l’Himalaya !' },
      { sub: 'Fleuves', q: 'Quel grand fleuve traverse l’Égypte ?', ans: 'Le Nil', opts: ['Le Nil', 'La Seine', 'L’Amazone', 'La Tamise'], hint: 'L’un des plus longs fleuves du monde !' },
      { sub: 'Cartes', q: 'La ligne imaginaire au milieu de la Terre s’appelle :', ans: 'L’Équateur', opts: ['L’Équateur', 'L’orbite', 'L’horizon', 'Le méridien'], hint: 'Elle sépare le Nord et le Sud !' },
      { sub: 'Déserts', q: 'Quel est le plus grand désert chaud du monde ?', ans: 'Le Sahara', opts: ['Le Sahara', 'Le désert de Gobi', 'L’Atacama', 'Le Kalahari'], hint: 'Au nord de l’Afrique !' }
    ],
    age10_12: [
      { sub: 'Capitales', q: 'Quelle est la capitale de l’Australie ? 🇦🇺', ans: 'Canberra', opts: ['Canberra', 'Sydney', 'Melbourne', 'Perth'], hint: 'Ce n’est pas Sydney !' },
      { sub: 'Capitales', q: 'Quelle est la capitale du Canada ? 🇨🇦', ans: 'Ottawa', opts: ['Ottawa', 'Montréal', 'Toronto', 'Québec'], hint: 'En Ontario, commence par O !' },
      { sub: 'Géographie', q: 'Quelle mer sépare l’Europe de l’Afrique ?', ans: 'La Méditerranée', opts: ['La Méditerranée', 'La mer Rouge', 'La mer Baltique', 'La Manche'], hint: 'Elle borde la France, l’Italie, l’Espagne et l’Égypte !' },
      { sub: 'Géographie', q: 'Quel est le plus petit pays du monde ?', ans: 'Le Vatican', opts: ['Le Vatican', 'Monaco', 'Le Qatar', 'L’Islande'], hint: 'Situé à l’intérieur de Rome !' },
      { sub: 'Géographie', q: 'Quel continent compte le plus de pays (54) ?', ans: 'L’Afrique', opts: ['L’Afrique', 'L’Asie', 'L’Europe', 'L’Amérique du Sud'], hint: 'Le deuxième plus grand continent !' },
      { sub: 'Capitales', q: 'Quelle est la capitale de la Turquie ? 🇹🇷', ans: 'Ankara', opts: ['Ankara', 'Istanbul', 'Izmir', 'Antalya'], hint: 'Ce n’est pas Istanbul !' }
    ]
  },

  logic_fr: {
    age4_5: [
      { sub: 'Intrus', q: 'Quel objet est l’INTRUS ?', ans: '🚗 Voiture', opts: ['🚗 Voiture', '🍎 Pomme', '🍌 Banane', '🍇 Raisin'], hint: 'Trois d’entre eux sont des fruits !' },
      { sub: 'Formes', q: 'Combien de côtés a un TRIANGLE ? 🔺', ans: '3', opts: ['3', '4', '2', '5'], hint: '"Tri" signifie trois !' },
      { sub: 'Formes', q: 'Quelle forme est ronde sans aucun coin ? ⚪', ans: 'Le cercle', opts: ['Le cercle', 'Le carré', 'Le triangle', 'L’étoile'], hint: 'Comme une roue ou un ballon !' },
      { sub: 'Suite', q: '⭐ 🌙 ⭐ 🌙 ⭐ ___', ans: '🌙', opts: ['🌙', '⭐', '☀️', '☁️'], hint: 'Étoile, lune, étoile, lune...' },
      { sub: 'Devinette', q: 'J’ai des aiguilles mais je ne pique pas, je donne l’heure :', ans: 'Une horloge', opts: ['Une horloge', 'Un chien', 'Une chaise', 'Un bol'], hint: 'Tic-tac, tic-tac !' },
      { sub: 'Intrus', q: 'Quel mot est l’INTRUS ?', ans: '👟 Chaussure', opts: ['👟 Chaussure', '🔴 Rouge', '🔵 Bleu', '🟢 Vert'], hint: 'Trois sont des couleurs !' }
    ],
    age6_7: [
      { sub: 'Formes', q: 'Combien de côtés a un HEXAGONE ?', ans: '6', opts: ['6', '5', '7', '8'], hint: 'Comme les alvéoles des abeilles !' },
      { sub: 'Analogie', q: 'L’oiseau vole, le poisson ___', ans: 'nage', opts: ['nage', 'marche', 'court', 'grimpe'], hint: 'Comment se déplace un poisson ?' },
      { sub: 'Logique', q: 'Sara est plus grande que Léo. Léo est plus grand que Mia. Qui est la plus grande ?', ans: 'Sara', opts: ['Sara', 'Léo', 'Mia', 'Même taille'], hint: 'Ordre : Sara > Léo > Mia !' },
      { sub: 'Devinette', q: 'J’ai des touches mais aucune porte à ouvrir :', ans: 'Un piano', opts: ['Un piano', 'Une voiture', 'Une clé', 'Un sac'], hint: 'On en joue de la musique !' },
      { sub: 'Jours', q: 'Si aujourd’hui est mardi, quel jour sera demain ?', ans: 'Mercredi', opts: ['Mercredi', 'Lundi', 'Jeudi', 'Dimanche'], hint: 'Lundi, mardi, ... !' },
      { sub: 'Suite', q: '🔴 🔵 🟢 🔴 🔵 ___', ans: '🟢', opts: ['🟢', '🔴', '🟡', '🔵'], hint: 'Rouge, bleu, vert se répète !' }
    ],
    age8_9: [
      { sub: 'Suite', q: '2, 4, 8, 16, ___', ans: '32', opts: ['32', '20', '24', '18'], hint: 'Chaque nombre double (×2) !' },
      { sub: 'Analogie', q: 'Médecin est à HÔPITAL comme Professeur est à ___', ans: 'École', opts: ['École', 'Aéroport', 'Parc', 'Boulangerie'], hint: 'Où travaille un professeur ?' },
      { sub: 'Formes', q: 'Combien de côtés a un OCTOGONE (panneau STOP) ?', ans: '8', opts: ['8', '6', '7', '10'], hint: '"Octo" signifie huit !' },
      { sub: 'Devinette', q: 'J’ai des villes et des rivières mais ni eau ni maisons :', ans: 'Une carte', opts: ['Une carte', 'Une planète', 'Un désert', 'Un océan'], hint: 'Elle sert à se repérer !' },
      { sub: 'Calendrier', q: 'Il y a 2 jours, c’était vendredi. Quel jour sommes-nous ?', ans: 'Dimanche', opts: ['Dimanche', 'Samedi', 'Lundi', 'Jeudi'], hint: 'Vendredi → Samedi → Dimanche !' },
      { sub: 'Code', q: 'Si A=1, B=2, C=3, combien vaut C + B ?', ans: '5', opts: ['5', '4', '6', '3'], hint: '3 + 2 = 5 !' }
    ],
    age10_12: [
      { sub: 'Suite', q: '1, 1, 2, 3, 5, 8, ___', ans: '13', opts: ['13', '11', '12', '15'], hint: 'Suite de Fibonacci : 5 + 8 !' },
      { sub: 'Suite', q: '1, 4, 9, 16, 25, ___', ans: '36', opts: ['36', '30', '32', '49'], hint: 'Les carrés : 6 × 6 !' },
      { sub: 'Logique', q: 'Tu dépasses le 2e d’une course. Quelle est ta place maintenant ?', ans: '2e place', opts: ['2e place', '1re place', '3e place', '4e place'], hint: 'Tu prends sa place — le 1er est encore devant !' },
      { sub: 'Géométrie', q: 'Combien de faces possède un cube (dé) ?', ans: '6', opts: ['6', '4', '8', '12'], hint: 'Les faces numérotées de 1 à 6 !' },
      { sub: 'Énigme', q: 'Quel mois de l’année compte 28 jours ?', ans: 'Tous les 12 mois', opts: ['Tous les 12 mois', 'Février seul', 'Avril seul', 'Janvier seul'], hint: 'Chaque mois possède au moins 28 jours !' },
      { sub: 'Déduction', q: 'Tous les carrés sont des rectangles. X est un carré. Donc X est :', ans: 'Un rectangle', opts: ['Un rectangle', 'Un cercle', 'Un triangle', 'Un pentagone'], hint: 'Logique déductive !' }
    ]
  }
};
