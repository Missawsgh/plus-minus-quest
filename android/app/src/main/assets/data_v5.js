/* Part 2 Content & Engines: Letter-Tile Spelling, Reading Mini-Stories, Robot Grid Coding & Star Shop (v5.0.0) */

window.SHOP_THEMES = [
  { id: 'sky',    icon: '☀️', cost: 0 },
  { id: 'dark',   icon: '🌙', cost: 0 },
  { id: 'space',  icon: '🌌', cost: 15 },
  { id: 'jungle', icon: '🌿', cost: 20 },
  { id: 'ocean',  icon: '🐠', cost: 25 }
];

window.SHOP_AVATARS = [
  { emoji: '👑', cost: 12 },
  { emoji: '🐉', cost: 18 },
  { emoji: '🥷', cost: 20 },
  { emoji: '🤖', cost: 22 },
  { emoji: '🦚', cost: 25 },
  { emoji: '🦅', cost: 30 }
];

/* Interactive Letter-Tile Spelling Banks (EN / AR / FR x 4 Ages) */
window.SPELLING_BANKS = {
  en: {
    age4_5: [
      { word: 'CAT', icon: '🐱', hint: 'A furry pet that says meow!' },
      { word: 'SUN', icon: '☀️', hint: 'It shines bright in the sky!' },
      { word: 'DOG', icon: '🐶', hint: 'A friendly pet that barks!' },
      { word: 'BUS', icon: '🚌', hint: 'Takes kids to school!' },
      { word: 'HAT', icon: '🎩', hint: 'You wear it on your head!' },
      { word: 'BEE', icon: '🐝', hint: 'A buzzing insect that makes honey!' }
    ],
    age6_7: [
      { word: 'STAR', icon: '⭐', hint: 'Twinkles in the night sky!' },
      { word: 'BOOK', icon: '📖', hint: 'You read stories inside it!' },
      { word: 'MOON', icon: '🌙', hint: 'Glows softly at night!' },
      { word: 'FISH', icon: '🐟', hint: 'Swims in water with fins!' },
      { word: 'TREE', icon: '🌳', hint: 'Has roots, a trunk, and green leaves!' },
      { word: 'APPLE', icon: '🍎', hint: 'A crunchy red or green fruit!' }
    ],
    age8_9: [
      { word: 'PLANET', icon: '🪐', hint: 'Earth and Mars are examples!' },
      { word: 'GARDEN', icon: '🌻', hint: 'Where flowers and plants grow!' },
      { word: 'SCHOOL', icon: '🏫', hint: 'Place where we learn new things!' },
      { word: 'DESERT', icon: '🏜️', hint: 'Hot, dry land full of sand!' },
      { word: 'FRIEND', icon: '🤝', hint: 'Someone kind you love to play with!' },
      { word: 'BRIDGE', icon: '🌉', hint: 'Helps cars cross over a river!' }
    ],
    age10_12: [
      { word: 'GALAXY', icon: '🌌', hint: 'Billions of stars together like the Milky Way!' },
      { word: 'COMPASS', icon: '🧭', hint: 'Points north to help travelers!' },
      { word: 'SCIENCE', icon: '🔬', hint: 'Exploring how nature works!' },
      { word: 'VOLCANO', icon: '🌋', hint: 'A mountain that can erupt lava!' },
      { word: 'LIBRARY', icon: '📚', hint: 'A quiet room full of books!' },
      { word: 'JOURNEY', icon: '✈️', hint: 'A long exciting trip!' }
    ]
  },
  ar: {
    age4_5: [
      { word: 'أسد', icon: '🦁', hint: 'ملك الغابة القوي!' },
      { word: 'قطة', icon: '🐱', hint: 'حيوان أليف لطيف!' },
      { word: 'شمس', icon: '☀️', hint: 'تشرق في الصباح!' },
      { word: 'قمر', icon: '🌙', hint: 'يضيء السماء ليلاً!' },
      { word: 'بيت', icon: '🏠', hint: 'المكان الذي نسكن فيه!' },
      { word: 'نحل', icon: '🐝', hint: 'حشرة تصنع العسل!' }
    ],
    age6_7: [
      { word: 'كتاب', icon: '📖', hint: 'نقرأ فيه القصص والمعلومات!' },
      { word: 'نجمة', icon: '⭐', hint: 'تلمع في السماء ليلاً!' },
      { word: 'سمكة', icon: '🐟', hint: 'تسبح في البحر!' },
      { word: 'شجرة', icon: '🌳', hint: 'لها جذور وأوراق خضراء!' },
      { word: 'مسجد', icon: '🕌', hint: 'بيت الله الذي نصلي فيه!' },
      { word: 'ساعة', icon: '⏰', hint: 'نعرف بها الوقت!' }
    ],
    age8_9: [
      { word: 'مدرسة', icon: '🏫', hint: 'نتعلم فيها العلوم والمعرفة!' },
      { word: 'حديقة', icon: '🌻', hint: 'مكان مليء بالأزهار والأشجار!' },
      { word: 'صحراء', icon: '🏜️', hint: 'أرض واسعة مليئة بالرمال!' },
      { word: 'صديق', icon: '🤝', hint: 'رفيق طيب نحب اللعب معه!' },
      { word: 'كوكب', icon: '🪐', hint: 'مثل الأرض والمريخ!' },
      { word: 'سفينة', icon: '🚢', hint: 'تبحر فوق مياه البحر!' }
    ],
    age10_12: [
      { word: 'مكتبة', icon: '📚', hint: 'مكان هادئ مليء بالكتب!' },
      { word: 'بوصلة', icon: '🧭', hint: 'تدلنا على الاتجاهات والشمال!' },
      { word: 'بركان', icon: '🌋', hint: 'جبل تخرج منه الحمم!' },
      { word: 'مجرة', icon: '🌌', hint: 'تجمع هائل من النجوم مثل درب التبانة!' },
      { word: 'إخلاص', icon: '✨', hint: 'أن يكون العمل خالصاً لوجه الله!' },
      { word: 'طبيعة', icon: '🌿', hint: 'الأرض والبحار والجبال والكائنات!' }
    ]
  },
  fr: {
    age4_5: [
      { word: 'CHAT', icon: '🐱', hint: 'Un petit animal qui dit miaou !' },
      { word: 'LUNE', icon: '🌙', hint: 'Elle brille la nuit !' },
      { word: 'MER', icon: '🌊', hint: 'Grande eau salée où nagent les poissons !' },
      { word: 'BUS', icon: '🚌', hint: 'Transporte les enfants à l’école !' },
      { word: 'PAIN', icon: '🥖', hint: 'On le mange au petit-déjeuner !' },
      { word: 'LION', icon: '🦁', hint: 'Le roi de la savane !' }
    ],
    age6_7: [
      { word: 'LIVRE', icon: '📖', hint: 'On y lit de belles histoires !' },
      { word: 'ARBRE', icon: '🌳', hint: 'Il a des racines et des feuilles !' },
      { word: 'POMME', icon: '🍎', hint: 'Un fruit croquant rouge ou vert !' },
      { word: 'FLEUR', icon: '🌸', hint: 'Elle pousse au jardin et sent bon !' },
      { word: 'PLUIE', icon: '🌧️', hint: 'L’eau qui tombe des nuages !' },
      { word: 'TRAIN', icon: '🚂', hint: 'Il roule sur des rails !' }
    ],
    age8_9: [
      { word: 'JARDIN', icon: '🌻', hint: 'Endroit plein de fleurs et plantes !' },
      { word: 'SOLEIL', icon: '☀️', hint: 'Notre étoile qui éclaire la Terre !' },
      { word: 'DESERT', icon: '🏜️', hint: 'Terre chaude et pleine de sable !' },
      { word: 'MAISON', icon: '🏠', hint: 'L’endroit où habite la famille !' },
      { word: 'BATEAU', icon: '⛵', hint: 'Il navigue sur la mer !' },
      { word: 'NUAGE', icon: '☁️', hint: 'Il flotte dans le ciel !' }
    ],
    age10_12: [
      { word: 'GALAXIE', icon: '🌌', hint: 'Milliards d’étoiles comme la Voie lactée !' },
      { word: 'VOLCAN', icon: '🌋', hint: 'Une montagne qui crache de la lave !' },
      { word: 'SCIENCE', icon: '🔬', hint: 'Étude de la nature et des expériences !' },
      { word: 'VOYAGE', icon: '✈️', hint: 'Un grand déplacement vers un autre pays !' },
      { word: 'PLANETE', icon: '🪐', hint: 'La Terre, Mars et Saturne !' },
      { word: 'ETOILE', icon: '⭐', hint: 'Un astre lumineux dans l’espace !' }
    ]
  }
};

/* Reading Comprehension Mini-Stories (EN / AR / FR x 4 Ages) */
window.STORY_BANKS = {
  en: {
    age4_5: [
      { story: '🐱 Mimi the little cat found a red ball under the green bed. She rolled it to her friend Sam.', q: 'What color was Mimi’s ball?', ans: 'Red', opts: ['Red', 'Blue', 'Yellow', 'Purple'], hint: 'Check the first sentence!' },
      { story: '🐝 Busy Bee flew to three yellow flowers in the garden. She made sweet honey for her hive.', q: 'Where did Busy Bee fly?', ans: 'To yellow flowers', opts: ['To yellow flowers', 'To the ocean', 'To the moon', 'Into a car'], hint: 'Look at what she visited in the garden!' }
    ],
    age6_7: [
      { story: '🌱 Omar planted a tiny bean seed in a cup of soil. Every morning he gave it water and placed it by the sunny window. One week later, a green sprout popped out!', q: 'Where did Omar place his cup?', ans: 'By the sunny window', opts: ['By the sunny window', 'In the fridge', 'Under his pillow', 'In the garage'], hint: 'Plants love sunlight!' },
      { story: '🐢 Slow Turtle wanted to reach the pond before sunset. He did not rush, and he never gave up. Before the stars appeared, he splashed happily into the cool water!', q: 'What lesson does Slow Turtle teach us?', ans: 'Never give up!', opts: ['Never give up!', 'Always sleep late', 'Never swim', 'Run as fast as a plane'], hint: 'He kept going steadily until he reached the pond!' }
    ],
    age8_9: [
      { story: '🧭 Layla and her brother visited Doha’s Corniche at sunset. They watched traditional wooden dhow boats gliding across the calm blue bay while sea breezes cooled the air.', q: 'What kind of boats did Layla see?', ans: 'Wooden dhow boats', opts: ['Wooden dhow boats', 'Submarines', 'Icebreakers', 'Space shuttles'], hint: 'Traditional boats of the Arabian Gulf!' },
      { story: '🔭 Every Friday night, Karim sets up his telescope on the roof. Last night he spotted the bright rings of Saturn and counted four moons around Jupiter!', q: 'Which planet’s rings did Karim spot?', ans: 'Saturn', opts: ['Saturn', 'Mercury', 'Venus', 'Mars'], hint: 'Saturn is famous for its bright icy rings!' }
    ],
    age10_12: [
      { story: '🐪 Camels are called "ships of the desert" for good reason. Their wide padded feet prevent them from sinking into soft sand, and their humps store fat that gives them energy on long journeys without food.', q: 'What is stored inside a camel’s hump?', ans: 'Fat for energy', opts: ['Fat for energy', 'Gallons of liquid water', 'Sand and rocks', 'Air bubbles'], hint: 'A common myth is water — it is actually energy-rich fat!' },
      { story: '⚡ Long ago, Muslim scholar Ibn al-Haytham studied how light travels in straight lines into the eye. His careful experiments using a dark room (camera obscura) helped build the modern scientific method!', q: 'What did Ibn al-Haytham prove about light?', ans: 'Light travels in straight lines', opts: ['Light travels in straight lines', 'Light only comes from eyes', 'Light moves in squares', 'Light cannot enter a room'], hint: 'He is called the Father of Optics!' }
    ]
  },
  ar: {
    age4_5: [
      { story: '🐱 وجدت القطة «مشمش» كرةً حمراء تحت السرير الأخضر. دحرجتها لتلعب مع صديقها الصغير.', q: 'ما لون كرة القطة مشمش؟', ans: 'حمراء', opts: ['حمراء', 'زرقاء', 'صفراء', 'سوداء'], hint: 'اقرأ الجملة الأولى مرة أخرى!' },
      { story: '🐝 طارت النحلة النشيطة إلى ثلاث زهرات صفراء في الحديقة، ثم عادت لتصنع عسلاً لذيذاً.', q: 'ماذا تصنع النحلة النشيطة؟', ans: 'عسلاً لذيذاً', opts: ['عسلاً لذيذاً', 'حليباً', 'خبزاً', 'ثلجاً'], hint: 'النحل يصنع العسل!' }
    ],
    age6_7: [
      { story: '🌱 زرع عمر بذرة فاصولياء صغيرة في كوب تراب. كان يسقيها كل صباح ويضعها بجانب النافذة المشمسة. بعد أسبوع نبتت ورقة خضراء جميلة!', q: 'أين وضع عمر كوب البذرة؟', ans: 'بجانب النافذة المشمسة', opts: ['بجانب النافذة المشمسة', 'في الثلاجة', 'تحت الوسادة', 'في الخزانة'], hint: 'النبات يحتاج للماء وضوء الشمس!' },
      { story: '🐢 أرادت السلحفاة الوصول إلى البحيرة قبل الغروب. لم تتعجل ولم تستسلم أبداً، فوصلت سعيدةً قبل أن تظهر النجوم!', q: 'ماذا نتعلم من قصة السلحفاة؟', ans: 'المثابرة وعدم الاستسلام', opts: ['المثابرة وعدم الاستسلام', 'النوم طوال اليوم', 'السرعة فقط', 'ترك المحاولة'], hint: 'الاستمرار بهدوء يوصلنا للهدف!' }
    ],
    age8_9: [
      { story: '⛵ ذهبت سارة مع أسرتها إلى كورنيش الدوحة وقت الغروب. شاهدت السفن الخشبية التقليدية (المحامل) تبحر بهدوء فوق المياه الزرقاء مع نسيم البحر اللطيف.', q: 'متى زارت سارة وأسرتها الكورنيش؟', ans: 'وقت الغروب', opts: ['وقت الغروب', 'منتصف الليل', 'الفجر فقط', 'في الثلج'], hint: 'انظر إلى نهاية الجملة الأولى!' },
      { story: '🔭 كل ليلة جمعة يصعد كريم إلى السطح ومعه منظاره الفلكي. شاهد بالأمس حلقات كوكب زحل اللامعة وتأمل عظمة خلق الله في السماء.', q: 'أي كوكب شاهد كريم حلقاته اللامعة؟', ans: 'كوكب زحل', opts: ['كوكب زحل', 'عطارد', 'الزهرة', 'المريخ'], hint: 'زحل مشهور بحلقاته الجليدية الرائعة!' }
    ],
    age10_12: [
      { story: '🐪 يُلقّب الجمل بسفينة الصحراء لأن خُفّه العريض يمنعه من الغوص في الرمال الناعمة، ويُخزّن في سنامه دهوناً تمنحه الطاقة في الرحلات الطويلة.', q: 'ماذا يخزّن الجمل داخل سنامه؟', ans: 'دهوناً للطاقة', opts: ['دهوناً للطاقة', 'لترات من الماء السائل', 'رمالاً وحجارة', 'هواءً فقط'], hint: 'المعلومة العلمية الصحيحة هي الدهون!' },
      { story: '🔬 درس العالم المسلم ابن الهيثم كيف يسير الضوء في خطوط مستقيمة ويدخل إلى العين، وأجرى تجارب دقيقة ساهمت في تأسيس المنهج العلمي الحديث وعلم البصريات.', q: 'بأي علم اشتهر العالم المسلم ابن الهيثم؟', ans: 'علم البصريات والضوء', opts: ['علم البصريات والضوء', 'علم الزراعة فقط', 'بناء السفن', 'العزف'], hint: 'أثبت أن الضوء يسير في خطوط مستقيمة!' }
    ]
  },
  fr: {
    age4_5: [
      { story: '🐱 Mimi le petit chat a trouvé une balle rouge sous le lit vert. Il la fait rouler vers son ami Léo.', q: 'De quelle couleur est la balle de Mimi ?', ans: 'Rouge', opts: ['Rouge', 'Bleue', 'Jaune', 'Noire'], hint: 'Relis la première phrase !' },
      { story: '🐝 Petite Abeille vole vers trois fleurs jaunes dans le jardin. Elle fabrique du miel sucré pour sa ruche.', q: 'Que fabrique Petite Abeille ?', ans: 'Du miel sucré', opts: ['Du miel sucré', 'Du pain', 'De la neige', 'Du lait'], hint: 'Les abeilles font du miel !' }
    ],
    age6_7: [
      { story: '🌱 Omar plante une petite graine dans un pot de terre. Chaque matin il l’arrose près de la fenêtre ensoleillée. Une semaine plus tard, une pousse verte apparaît !', q: 'Où Omar a-t-il posé le pot ?', ans: 'Près de la fenêtre ensoleillée', opts: ['Près de la fenêtre ensoleillée', 'Dans le frigo', 'Sous le lit', 'Dans le garage'], hint: 'Les plantes aiment le soleil !' },
      { story: '🐢 Petite Tortue veut rejoindre l’étang avant la nuit. Elle avance doucement sans jamais abandonner, et arrive avant les étoiles !', q: 'Quelle leçon apprend-on de Petite Tortue ?', ans: 'Ne jamais abandonner !', opts: ['Ne jamais abandonner !', 'Toujours dormir', 'Ne pas nager', 'Courir en voiture'], hint: 'La persévérance mène au succès !' }
    ],
    age8_9: [
      { story: '🔭 Chaque vendredi soir, Karim installe son télescope sur le toit. Hier soir, il a admiré les anneaux brillants de Saturne dans le ciel calme.', q: 'De quelle planète Karim a-t-il vu les anneaux ?', ans: 'Saturne', opts: ['Saturne', 'Mercure', 'Vénus', 'Mars'], hint: 'Saturne est célèbre pour ses anneaux !' },
      { story: '⛵ Au coucher du soleil, Layla observe les bateaux traditionnels en bois glisser doucement sur la baie bleue pendant qu’une brise fraîche souffle.', q: 'À quel moment de la journée Layla regarde-t-elle la mer ?', ans: 'Au coucher du soleil', opts: ['Au coucher du soleil', 'À midi', 'À minuit', 'Sous la neige'], hint: 'Regarde le début de la phrase !' }
    ],
    age10_12: [
      { story: '🐪 Le chameau est surnommé le « vaisseau du désert ». Ses larges pieds l’empêchent de s’enfoncer dans le sable et sa bosse stocke de la graisse qui lui donne de l’énergie.', q: 'Que stocke la bosse du chameau ?', ans: 'De la graisse pour l’énergie', opts: ['De la graisse pour l’énergie', 'De l’eau liquide', 'Du sable', 'De l’air'], hint: 'Contrairement au mythe, c’est de la graisse !' },
      { story: '🔬 Le savant Ibn al-Haytham a démontré par des expériences précises que la lumière voyage en ligne droite jusqu’à nos yeux, fondant ainsi l’optique moderne.', q: 'Comment voyage la lumière selon Ibn al-Haytham ?', ans: 'En ligne droite', opts: ['En ligne droite', 'En zigzag', 'En cercle', 'Seulement la nuit'], hint: 'Il est considéré comme le père de l’optique !' }
    ]
  }
};

/* Robot Grid Coding Puzzle Generator (4x4 SVG Grid + Directional Arrow Sequences) */
window.CODING_ENGINE = {
  generate(age, titleText, promptText) {
    const size = age === 'age4_5' ? 3 : 4;
    const steps = age === 'age4_5' ? 2 : age === 'age6_7' ? 3 : age === 'age8_9' ? 4 : 5;
    const dirs = [
      { dr: 0, dc: 1, sym: '➡️' },
      { dr: 1, dc: 0, sym: '⬇️' },
      { dr: 0, dc: -1, sym: '⬅️' },
      { dr: -1, dc: 0, sym: '⬆️' }
    ];

    const startR = Math.floor(Math.random() * size);
    const startC = Math.floor(Math.random() * size);
    let r = startR, c = startC;
    const visited = new Set([`${r},${c}`]);
    const path = [];

    for (let s = 0; s < steps; s++) {
      const valid = dirs.filter(d => {
        const nr = r + d.dr, nc = c + d.dc;
        return nr >= 0 && nr < size && nc >= 0 && nc < size && !visited.has(`${nr},${nc}`);
      });
      if (valid.length === 0) break;
      const chosen = valid[Math.floor(Math.random() * valid.length)];
      r += chosen.dr; c += chosen.dc;
      visited.add(`${r},${c}`);
      path.push(chosen.sym);
    }

    const goalR = r, goalC = c;
    const rocks = new Set();
    const rockCount = age === 'age4_5' ? 1 : age === 'age6_7' ? 2 : 3;
    let guard = 0;
    while (rocks.size < rockCount && guard < 40) {
      const rr = Math.floor(Math.random() * size), rc = Math.floor(Math.random() * size);
      const key = `${rr},${rc}`;
      if (!visited.has(key)) rocks.add(key);
      guard++;
    }

    const ans = path.join(' ');
    const opts = new Set([ans]);
    const allSyms = ['➡️', '⬇️', '⬅️', '⬆️'];
    let g2 = 0;
    while (opts.size < 4 && g2 < 60) {
      const fake = [...path];
      const idx = Math.floor(Math.random() * fake.length);
      fake[idx] = allSyms[Math.floor(Math.random() * allSyms.length)];
      // Verify fake does NOT also validly land on goal without hitting rock
      let fr = startR, fc = startC, ok = true;
      for (const sym of fake) {
        const d = dirs.find(x => x.sym === sym);
        fr += d.dr; fc += d.dc;
        if (fr < 0 || fr >= size || fc < 0 || fc >= size || rocks.has(`${fr},${fc}`)) { ok = false; break; }
      }
      if (!(ok && fr === goalR && fc === goalC)) opts.add(fake.join(' '));
      g2++;
    }
    while (opts.size < 4) opts.add(Array.from({ length: path.length }, () => allSyms[Math.floor(Math.random() * 4)]).join(' '));

    // Build crisp SVG grid
    const cell = 36, pad = 6, dim = size * cell + pad * 2;
    let cellsSvg = '';
    for (let gr = 0; gr < size; gr++) {
      for (let gc = 0; gc < size; gc++) {
        const x = pad + gc * cell, y = pad + gr * cell;
        const isStart = gr === startR && gc === startC;
        const isGoal = gr === goalR && gc === goalC;
        const isRock = rocks.has(`${gr},${gc}`);
        const fill = isStart ? '#DBEAFE' : isGoal ? '#FEF3C7' : isRock ? '#E2E8F0' : '#FFFFFF';
        cellsSvg += `<rect x="${x}" y="${y}" width="${cell - 3}" height="${cell - 3}" rx="7" fill="${fill}" stroke="#94A3B8" stroke-width="1.5"/>`;
        if (isStart) cellsSvg += `<text x="${x + 16}" y="${y + 23}" text-anchor="middle" font-size="19">🤖</text>`;
        else if (isGoal) cellsSvg += `<text x="${x + 16}" y="${y + 23}" text-anchor="middle" font-size="19">⭐</text>`;
        else if (isRock) cellsSvg += `<text x="${x + 16}" y="${y + 23}" text-anchor="middle" font-size="17">🪨</text>`;
      }
    }
    const gridSvg = `<svg viewBox="0 0 ${dim} ${dim}" width="${Math.min(164, dim)}" height="${Math.min(164, dim)}" role="img" aria-label="Robot coding grid">${cellsSvg}</svg>`;

    const shuffledOpts = Array.from(opts).sort(() => Math.random() - 0.5);
    return {
      subject: 'logic',
      kind: 'text',
      key: `code:${size}:${startR},${startC}:${ans}`,
      answer: ans,
      plainPrompt: promptText,
      subtitle: titleText,
      stageClass: 'quiz-text',
      stageHtml: `<div class="clock-stage">${gridSvg}<div>${promptText}</div></div>`,
      hint: { type: 'text', text: `Start at 🤖 → first move: ${path[0]} (${path.length} moves)` },
      options: shuffledOpts
    };
  }
};
