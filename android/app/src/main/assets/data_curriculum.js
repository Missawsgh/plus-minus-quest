/* Official 9 Pedagogical School Systems × 7 Individual Grade Levels (KG + Grades 1–6) for Kids Brain Quest v6.2.0 */
/* Verified against official ministry programmes: tn, qa, sa, eg, ma, dz, fr (Éduscol 2025/2026), uk (DfE KS1–KS2), us (Common Core K–6) */

window.GRADE_ORDER = ['kg', 'g1', 'g2', 'g3', 'g4', 'g5', 'g6'];

window.GRADE_META = {
  kg: { emoji: '🐣', age: '4–5', basePts: 10, bankTier: 'age4_5',   slice: 'all'   },
  g1: { emoji: '🌱', age: '6',   basePts: 12, bankTier: 'age6_7',   slice: 'first' },
  g2: { emoji: '🌿', age: '7',   basePts: 15, bankTier: 'age6_7',   slice: 'second'},
  g3: { emoji: '🧭', age: '8',   basePts: 18, bankTier: 'age8_9',   slice: 'first' },
  g4: { emoji: '🚀', age: '9',   basePts: 20, bankTier: 'age8_9',   slice: 'second'},
  g5: { emoji: '⭐', age: '10',  basePts: 22, bankTier: 'age10_12', slice: 'first' },
  g6: { emoji: '🏆', age: '11–12', basePts: 25, bankTier: 'age10_12', slice: 'second'}
};

/* Map legacy 4-tier age keys smoothly to the new 7 individual grades */
window.LEGACY_GRADE_MAP = {
  age4_5: 'kg',
  age6_7: 'g1',
  age8_9: 'g3',
  age10_12: 'g5'
};

window.SCHOOL_SYSTEMS = {
  tn: {
    id: 'tn', flag: '🇹🇳', defaultCurr: 'TND',
    name: { en: 'Tunisian', ar: 'التونسي', fr: 'Tunisien' },
    fullName: { en: 'Tunisian Official Curriculum', ar: 'المنهج التونسي الرسمي', fr: 'Programme Officiel Tunisien' },
    ministry: {
      en: 'Ministry of Education — Tunisia (Basic Education, Cycle 1)',
      ar: 'وزارة التربية التونسية (المرحلة الابتدائية)',
      fr: 'Ministère de l’Éducation — Tunisie (Enseignement de Base)'
    },
    pedagogyNote: 'Tunisian Ministry of Education primary syllabus (التحضيري to السنة 6/السيزيام). Grade 1: add/sub ≤20, millimes ≤50 (NO 1 DT, NO ×/÷). Grade 2: add/sub ≤50, gentle ×2/×3/×5, millimes <500 (NO 1 DT). Grade 3: 1 DT = 1000 millimes introduced, ×2-9 & intro ÷ (2-5), French starts. Grade 4+: fractions, Dinars & English starts.',
    grades: {
      kg: { en: 'Prep (KG)',     ar: 'التحضيري',       fr: 'Préparatoire' },
      g1: { en: '1st Primary',   ar: 'السنة 1 أساسي',   fr: '1ère Primaire' },
      g2: { en: '2nd Primary',   ar: 'السنة 2 أساسي',   fr: '2ème Primaire' },
      g3: { en: '3rd Primary',   ar: 'السنة 3 أساسي',   fr: '3ème Primaire' },
      g4: { en: '4th Primary',   ar: 'السنة 4 أساسي',   fr: '4ème Primaire' },
      g5: { en: '5th Primary',   ar: 'السنة 5 أساسي',   fr: '5ème Primaire' },
      g6: { en: '6th (6ème)',    ar: 'السنة 6 (سيزيام)', fr: '6ème (Sixième)' }
    },
    rules: {
      kg: { pmMax: 10, mul: null, div: false, frac: false, pv: 'none', clock: 'hour', moneyTier: 'tnd_kg', ooo: false, pct: false },
      g1: { pmMax: 20, mul: null, div: false, frac: false, pv: 'tens', clock: 'half', moneyTier: 'tnd_g1', ooo: false, pct: false },
      g2: { pmMax: 50, mul: [2,3,5], mulMaxB: 5, div: false, frac: false, pv: 'tens', clock: 'quarter', moneyTier: 'tnd_g2', ooo: false, pct: false },
      g3: { pmMax: 100, mul: [2,3,4,5,6,7,8,9], mulMaxB: 9, div: true, divTables: [2,3,4,5], divMax: 5, frac: false, pv: 'hundreds', clock: 'five', moneyTier: 'tnd_g3', ooo: false, pct: false },
      g4: { pmMax: 200, mul: [2,3,4,5,6,7,8,9,10], mulMaxB: 10, div: true, divTables: [2,3,4,5,6,7,8,9], divMax: 9, frac: 'basic', pv: 'hundreds', clock: 'five', moneyTier: 'tnd_g4', ooo: false, pct: false },
      g5: { pmMax: 300, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 10, div: true, divTables: [2,3,4,5,6,7,8,9,10], divMax: 10, frac: 'mid', pv: 'hundreds', clock: 'h24', moneyTier: 'tnd_g5', ooo: true, pct: false },
      g6: { pmMax: 500, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divTables: [2,3,4,5,6,7,8,9,10,11,12], divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'tnd_g6', ooo: true, pct: true }
    }
  },

  qa: {
    id: 'qa', flag: '🇶🇦', defaultCurr: 'QAR',
    name: { en: 'Qatari', ar: 'القطري', fr: 'Qatari' },
    fullName: { en: 'Qatari Official Curriculum', ar: 'المنهج القطري الرسمي', fr: 'Programme Officiel Qatari' },
    ministry: {
      en: 'Ministry of Education & Higher Education (MEHE) — Qatar',
      ar: 'وزارة التربية والتعليم والتعليم العالي — قطر',
      fr: 'Ministère de l’Éducation et de l’Enseignement Supérieur — Qatar'
    },
    pedagogyNote: 'Qatar MEHE primary syllabus (الروضة to الصف السادس, QAR). Grade 1: add/sub ≤20, tens/ones, NO ×/÷. Grade 2: add/sub ≤50, simple halves/quarters, NO ×/÷. Grade 3: × & ÷ start (Unit 1), unit fractions. Grade 4–6: multi-digit, equivalent fractions, order of ops (G5), ratios & percentages (G6).',
    grades: {
      kg: { en: 'KG',      ar: 'الروضة',     fr: 'KG (Mat.)' },
      g1: { en: 'Grade 1', ar: 'الصف 1',     fr: 'Année 1' },
      g2: { en: 'Grade 2', ar: 'الصف 2',     fr: 'Année 2' },
      g3: { en: 'Grade 3', ar: 'الصف 3',     fr: 'Année 3' },
      g4: { en: 'Grade 4', ar: 'الصف 4',     fr: 'Année 4' },
      g5: { en: 'Grade 5', ar: 'الصف 5',     fr: 'Année 5' },
      g6: { en: 'Grade 6', ar: 'الصف 6',     fr: 'Année 6' }
    },
    rules: {
      kg: { pmMax: 10, mul: null, div: false, frac: false, pv: 'none', clock: 'hour', moneyTier: 'std_kg', ooo: false, pct: false },
      g1: { pmMax: 20, mul: null, div: false, frac: false, pv: 'tens', clock: 'half', moneyTier: 'std_g1', ooo: false, pct: false },
      g2: { pmMax: 50, mul: null, div: false, frac: 'halves', pv: 'tens', clock: 'quarter', moneyTier: 'std_g2', ooo: false, pct: false },
      g3: { pmMax: 100, mul: [2,3,4,5,6,7,8,9,10], mulMaxB: 9, div: true, divTables: [2,3,4,5,6,7,8,9], divMax: 9, frac: 'basic', pv: 'hundreds', clock: 'five', moneyTier: 'std_g3', ooo: false, pct: false },
      g4: { pmMax: 200, mul: [2,3,4,5,6,7,8,9,10,12], mulMaxB: 10, div: true, divTables: [2,3,4,5,6,7,8,9,10], divMax: 10, frac: 'mid', pv: 'hundreds', clock: 'five', moneyTier: 'std_g4', ooo: false, pct: false },
      g5: { pmMax: 300, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divTables: [2,3,4,5,6,7,8,9,10,11,12], divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g5', ooo: true, pct: false },
      g6: { pmMax: 500, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divTables: [2,3,4,5,6,7,8,9,10,11,12], divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g6', ooo: true, pct: true }
    }
  },

  sa: {
    id: 'sa', flag: '🇸🇦', defaultCurr: 'SAR',
    name: { en: 'Saudi', ar: 'السعودي', fr: 'Saoudien' },
    fullName: { en: 'Saudi Official Curriculum', ar: 'المنهج السعودي الرسمي', fr: 'Programme Officiel Saoudien' },
    ministry: {
      en: 'Ministry of Education — Kingdom of Saudi Arabia',
      ar: 'وزارة التعليم — المملكة العربية السعودية',
      fr: 'Ministère de l’Éducation — Arabie Saoudite'
    },
    pedagogyNote: 'Saudi Ministry of Education syllabus (الأول إلى السادس الابتدائي, SAR). Grade 1: add/sub ≤20, no ×/÷. Grade 2: add/sub ≤50, simple halves/quarters, no ×/÷. Grade 3: × & ÷ introduced + fractions. Grade 4–6: decimals, order of ops, percentages.',
    grades: {
      kg: { en: 'KG',       ar: 'الروضة',       fr: 'KG (Mat.)' },
      g1: { en: 'Grade 1',  ar: 'الأول ابتدائي',  fr: '1ère Prim.' },
      g2: { en: 'Grade 2',  ar: 'الثاني ابتدائي', fr: '2ème Prim.' },
      g3: { en: 'Grade 3',  ar: 'الثالث ابتدائي', fr: '3ème Prim.' },
      g4: { en: 'Grade 4',  ar: 'الرابع ابتدائي', fr: '4ème Prim.' },
      g5: { en: 'Grade 5',  ar: 'الخامس ابتدائي', fr: '5ème Prim.' },
      g6: { en: 'Grade 6',  ar: 'السادس ابتدائي', fr: '6ème Prim.' }
    },
    rules: {
      kg: { pmMax: 10, mul: null, div: false, frac: false, pv: 'none', clock: 'hour', moneyTier: 'std_kg', ooo: false, pct: false },
      g1: { pmMax: 20, mul: null, div: false, frac: false, pv: 'tens', clock: 'half', moneyTier: 'std_g1', ooo: false, pct: false },
      g2: { pmMax: 50, mul: null, div: false, frac: 'halves', pv: 'tens', clock: 'quarter', moneyTier: 'std_g2', ooo: false, pct: false },
      g3: { pmMax: 100, mul: [2,3,4,5,6,7,8,9,10], mulMaxB: 9, div: true, divTables: [2,3,4,5,6,7,8,9], divMax: 9, frac: 'basic', pv: 'hundreds', clock: 'five', moneyTier: 'std_g3', ooo: false, pct: false },
      g4: { pmMax: 200, mul: [2,3,4,5,6,7,8,9,10,12], mulMaxB: 10, div: true, divTables: [2,3,4,5,6,7,8,9,10], divMax: 10, frac: 'mid', pv: 'hundreds', clock: 'five', moneyTier: 'std_g4', ooo: false, pct: false },
      g5: { pmMax: 300, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divTables: [2,3,4,5,6,7,8,9,10,11,12], divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g5', ooo: true, pct: false },
      g6: { pmMax: 500, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divTables: [2,3,4,5,6,7,8,9,10,11,12], divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g6', ooo: true, pct: true }
    }
  },

  eg: {
    id: 'eg', flag: '🇪🇬', defaultCurr: 'EGP',
    name: { en: 'Egyptian', ar: 'المصري', fr: 'Égyptien' },
    fullName: { en: 'Egyptian Education 2.0', ar: 'المنهج المصري الرسمي', fr: 'Programme Officiel Égyptien' },
    ministry: {
      en: 'Ministry of Education & Technical Education — Egypt (Education 2.0)',
      ar: 'وزارة التربية والتعليم المصرية (منظومة التعليم 2.0)',
      fr: 'Ministère de l’Éducation — Égypte (Éducation 2.0)'
    },
    pedagogyNote: 'Egyptian Education 2.0 syllabus (KG to Primary 6, EGP). Primary 1: add/sub ≤20, no ×/÷. Primary 2: add/sub ≤50, tens/ones & simple 1/2 & 1/4, no ×/÷. Primary 3: × & ÷ + fractions. Primary 4: Order of Operations (ترتيب العمليات) officially starts! Primary 5–6: decimals, 24h time, percentages.',
    grades: {
      kg: { en: 'KG1–KG2',    ar: 'رياض أطفال KG', fr: 'KG1–KG2' },
      g1: { en: 'Primary 1',  ar: 'أولى ابتدائي',   fr: 'Primaire 1' },
      g2: { en: 'Primary 2',  ar: 'ثانية ابتدائي',  fr: 'Primaire 2' },
      g3: { en: 'Primary 3',  ar: 'ثالثة ابتدائي',  fr: 'Primaire 3' },
      g4: { en: 'Primary 4',  ar: 'رابعة ابتدائي',  fr: 'Primaire 4' },
      g5: { en: 'Primary 5',  ar: 'خامسة ابتدائي',  fr: 'Primaire 5' },
      g6: { en: 'Primary 6',  ar: 'سادسة ابتدائي',  fr: 'Primaire 6' }
    },
    rules: {
      kg: { pmMax: 10, mul: null, div: false, frac: false, pv: 'none', clock: 'hour', moneyTier: 'std_kg', ooo: false, pct: false },
      g1: { pmMax: 20, mul: null, div: false, frac: false, pv: 'tens', clock: 'half', moneyTier: 'std_g1', ooo: false, pct: false },
      g2: { pmMax: 50, mul: null, div: false, frac: 'halves', pv: 'tens', clock: 'quarter', moneyTier: 'std_g2', ooo: false, pct: false },
      g3: { pmMax: 100, mul: [2,3,4,5,6,7,8,9,10], mulMaxB: 9, div: true, divTables: [2,3,4,5,6,7,8,9], divMax: 9, frac: 'basic', pv: 'hundreds', clock: 'five', moneyTier: 'std_g3', ooo: false, pct: false },
      g4: { pmMax: 200, mul: [2,3,4,5,6,7,8,9,10,12], mulMaxB: 10, div: true, divTables: [2,3,4,5,6,7,8,9,10], divMax: 10, frac: 'mid', pv: 'hundreds', clock: 'five', moneyTier: 'std_g4', ooo: true, pct: false },
      g5: { pmMax: 300, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divTables: [2,3,4,5,6,7,8,9,10,11,12], divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g5', ooo: true, pct: false },
      g6: { pmMax: 500, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divTables: [2,3,4,5,6,7,8,9,10,11,12], divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g6', ooo: true, pct: true }
    }
  },

  ma: {
    id: 'ma', flag: '🇲🇦', defaultCurr: 'MAD',
    name: { en: 'Moroccan', ar: 'المغربي', fr: 'Marocain' },
    fullName: { en: 'Moroccan Official Curriculum', ar: 'المنهج المغربي الرسمي', fr: 'Programme Officiel Marocain' },
    ministry: {
      en: 'Ministry of National Education, Preschool & Sports — Morocco',
      ar: 'وزارة التربية الوطنية والتعليم الأولي والرياضة — المغرب (المنهاج المنقّح)',
      fr: 'Ministère de l’Éducation Nationale — Maroc (Curriculum Révisé)'
    },
    pedagogyNote: 'Moroccan revised primary syllabus (التعليم الأولي to 6ème AEP, MAD). Level 1: add/sub ≤20, no ×/÷. Level 2: add/sub ≤50, tables ×2/×3/×4/×5 (فضاء الرياضيات). Level 3: ×2–9, intro ÷ & intro fractions (الأعداد الكسرية). Level 4–6: decimals, order of ops, proportionality & percentages.',
    grades: {
      kg: { en: 'Preschool', ar: 'التعليم الأولي', fr: 'Préscolaire' },
      g1: { en: 'Level 1',   ar: 'المستوى 1',      fr: '1ère AEP' },
      g2: { en: 'Level 2',   ar: 'المستوى 2',      fr: '2ème AEP' },
      g3: { en: 'Level 3',   ar: 'المستوى 3',      fr: '3ème AEP' },
      g4: { en: 'Level 4',   ar: 'المستوى 4',      fr: '4ème AEP' },
      g5: { en: 'Level 5',   ar: 'المستوى 5',      fr: '5ème AEP' },
      g6: { en: 'Level 6',   ar: 'المستوى 6',      fr: '6ème AEP' }
    },
    rules: {
      kg: { pmMax: 10, mul: null, div: false, frac: false, pv: 'none', clock: 'hour', moneyTier: 'std_kg', ooo: false, pct: false },
      g1: { pmMax: 20, mul: null, div: false, frac: false, pv: 'tens', clock: 'half', moneyTier: 'std_g1', ooo: false, pct: false },
      g2: { pmMax: 50, mul: [2,3,4,5], mulMaxB: 5, div: false, frac: false, pv: 'tens', clock: 'quarter', moneyTier: 'std_g2', ooo: false, pct: false },
      g3: { pmMax: 100, mul: [2,3,4,5,6,7,8,9], mulMaxB: 9, div: true, divTables: [2,3,4,5,6], divMax: 6, frac: 'halves', pv: 'hundreds', clock: 'five', moneyTier: 'std_g3', ooo: false, pct: false },
      g4: { pmMax: 200, mul: [2,3,4,5,6,7,8,9,10], mulMaxB: 10, div: true, divTables: [2,3,4,5,6,7,8,9], divMax: 9, frac: 'mid', pv: 'hundreds', clock: 'five', moneyTier: 'std_g4', ooo: false, pct: false },
      g5: { pmMax: 300, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 10, div: true, divTables: [2,3,4,5,6,7,8,9,10], divMax: 10, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g5', ooo: true, pct: false },
      g6: { pmMax: 500, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divTables: [2,3,4,5,6,7,8,9,10,11,12], divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g6', ooo: true, pct: true }
    }
  },

  dz: {
    id: 'dz', flag: '🇩🇿', defaultCurr: 'DZD',
    name: { en: 'Algerian', ar: 'الجزائري', fr: 'Algérien' },
    fullName: { en: 'Algerian Official Curriculum', ar: 'المنهج الجزائري الرسمي', fr: 'Programme Officiel Algérien' },
    ministry: {
      en: 'Ministry of National Education — Algeria (1AP–5AP & 1AM)',
      ar: 'وزارة التربية الوطنية الجزائرية (الابتدائي 1–5 + الأولى متوسط)',
      fr: 'Ministère de l’Éducation Nationale — Algérie (1AP–5AP & 1AM)'
    },
    pedagogyNote: 'Algerian Ministry of National Education syllabus (التحضيري, 1AP–5AP, 1AM, DZD). 1AP: add/sub ≤20, no ×/÷. 2AP: add/sub ≤50, gentle ×2/×3/×5. 3AP: ×2–9 (formal division & fractions officially begin in 4AP!). 4AP: division (القسمة) & fractions (الكسور). 5AP: percentages (النسبة المئوية) & decimals. 1AM: middle school arithmetic.',
    grades: {
      kg: { en: 'Prep',      ar: 'التحضيري',      fr: 'Préparatoire' },
      g1: { en: '1st Prim.', ar: 'سنة 1 ابتدائي',  fr: '1ère AP' },
      g2: { en: '2nd Prim.', ar: 'سنة 2 ابتدائي',  fr: '2ème AP' },
      g3: { en: '3rd Prim.', ar: 'سنة 3 ابتدائي',  fr: '3ème AP' },
      g4: { en: '4th Prim.', ar: 'سنة 4 ابتدائي',  fr: '4ème AP' },
      g5: { en: '5th Prim.', ar: 'سنة 5 ابتدائي',  fr: '5ème AP' },
      g6: { en: '1st Mid.',  ar: 'سنة 1 متوسط',   fr: '1ère AM' }
    },
    rules: {
      kg: { pmMax: 10, mul: null, div: false, frac: false, pv: 'none', clock: 'hour', moneyTier: 'std_kg', ooo: false, pct: false },
      g1: { pmMax: 20, mul: null, div: false, frac: false, pv: 'tens', clock: 'half', moneyTier: 'std_g1', ooo: false, pct: false },
      g2: { pmMax: 50, mul: [2,3,5], mulMaxB: 5, div: false, frac: false, pv: 'tens', clock: 'quarter', moneyTier: 'std_g2', ooo: false, pct: false },
      g3: { pmMax: 100, mul: [2,3,4,5,6,7,8,9], mulMaxB: 9, div: false, frac: false, pv: 'hundreds', clock: 'five', moneyTier: 'std_g3', ooo: false, pct: false },
      g4: { pmMax: 200, mul: [2,3,4,5,6,7,8,9,10], mulMaxB: 10, div: true, divTables: [2,3,4,5,6,7,8,9], divMax: 9, frac: 'basic', pv: 'hundreds', clock: 'five', moneyTier: 'std_g4', ooo: false, pct: false },
      g5: { pmMax: 300, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 10, div: true, divTables: [2,3,4,5,6,7,8,9,10], divMax: 10, frac: 'mid', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g5', ooo: true, pct: true },
      g6: { pmMax: 500, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divTables: [2,3,4,5,6,7,8,9,10,11,12], divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g6', ooo: true, pct: true }
    }
  },

  fr: {
    id: 'fr', flag: '🇫🇷', defaultCurr: 'EUR',
    name: { en: 'French', ar: 'الفرنسي', fr: 'Français' },
    fullName: { en: 'French Éducation Nationale', ar: 'المنهج الفرنسي الرسمي', fr: 'Éducation Nationale (France)' },
    ministry: {
      en: 'Ministère de l’Éducation Nationale — France (Éduscol 2025/2026)',
      ar: 'وزارة التربية الوطنية الفرنسية (برامج 2025/2026 الرسمية)',
      fr: 'Ministère de l’Éducation Nationale — France (Programmes 2025/2026)'
    },
    pedagogyNote: 'French Éducation Nationale 2025/2026 revised syllabus (Maternelle GS, Cycle 2 CP/CE1/CE2, Cycle 3 CM1/CM2/6ème, EUR). CP: add/sub ≤20, no ×/÷. CE1: add/sub ≤50, tables 2–5 & intro unit fractions (1/2, 1/4, 1/3). CE2: tables 2–9, intro ÷ & fractions ≤1. CM1: decimals & fractions. CM2 & 6ème: order of ops, 24h clock & percentages.',
    grades: {
      kg: { en: 'Maternelle', ar: 'Maternelle', fr: 'Maternelle GS' },
      g1: { en: 'CP',         ar: 'CP (صف 1)',  fr: 'CP' },
      g2: { en: 'CE1',        ar: 'CE1 (صف 2)', fr: 'CE1' },
      g3: { en: 'CE2',        ar: 'CE2 (صف 3)', fr: 'CE2' },
      g4: { en: 'CM1',        ar: 'CM1 (صف 4)', fr: 'CM1' },
      g5: { en: 'CM2',        ar: 'CM2 (صف 5)', fr: 'CM2' },
      g6: { en: '6ème',       ar: '6ème (صف 6)', fr: '6ème' }
    },
    rules: {
      kg: { pmMax: 10, mul: null, div: false, frac: false, pv: 'none', clock: 'hour', moneyTier: 'std_kg', ooo: false, pct: false },
      g1: { pmMax: 20, mul: null, div: false, frac: false, pv: 'tens', clock: 'half', moneyTier: 'std_g1', ooo: false, pct: false },
      g2: { pmMax: 50, mul: [2,3,4,5], mulMaxB: 6, div: false, frac: 'halves', pv: 'tens', clock: 'quarter', moneyTier: 'std_g2', ooo: false, pct: false },
      g3: { pmMax: 100, mul: [2,3,4,5,6,7,8,9], mulMaxB: 9, div: true, divTables: [2,3,4,5,6], divMax: 6, frac: 'basic', pv: 'hundreds', clock: 'five', moneyTier: 'std_g3', ooo: false, pct: false },
      g4: { pmMax: 200, mul: [2,3,4,5,6,7,8,9,10], mulMaxB: 10, div: true, divTables: [2,3,4,5,6,7,8,9], divMax: 9, frac: 'mid', pv: 'hundreds', clock: 'five', moneyTier: 'std_g4', ooo: false, pct: false },
      g5: { pmMax: 300, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 10, div: true, divTables: [2,3,4,5,6,7,8,9,10], divMax: 10, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g5', ooo: true, pct: false },
      g6: { pmMax: 500, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divTables: [2,3,4,5,6,7,8,9,10,11,12], divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g6', ooo: true, pct: true }
    }
  },

  uk: {
    id: 'uk', flag: '🇬🇧', defaultCurr: 'GBP',
    name: { en: 'British (UK)', ar: 'البريطاني', fr: 'Britannique' },
    fullName: { en: 'UK National Curriculum', ar: 'المنهج البريطاني (UK)', fr: 'UK National Curriculum' },
    ministry: {
      en: 'Department for Education (DfE) — England National Curriculum (KS1–KS2)',
      ar: 'وزارة التعليم البريطانية — المنهج الوطني لإنجلترا (KS1–KS2)',
      fr: 'Department for Education (DfE) — Programme National Anglais (KS1–KS2)'
    },
    pedagogyNote: 'UK National Curriculum (Reception EYFS, KS1 Year 1–2, KS2 Year 3–6, GBP £). Year 1: add/sub ≤20, no ×/÷. Year 2: × & ÷ for 2, 5, 10 tables + halves/quarters. Year 3: × & ÷ for 2, 3, 4, 5, 8, 10 + fractions. Year 4: full 12×12 MTC + 24h clock. Year 5: percentages & advanced fractions. Year 6: BODMAS order of operations & percentages.',
    grades: {
      kg: { en: 'Reception', ar: 'Reception', fr: 'Reception' },
      g1: { en: 'Year 1',    ar: 'Year 1',    fr: 'Year 1' },
      g2: { en: 'Year 2',    ar: 'Year 2',    fr: 'Year 2' },
      g3: { en: 'Year 3',    ar: 'Year 3',    fr: 'Year 3' },
      g4: { en: 'Year 4',    ar: 'Year 4',    fr: 'Year 4' },
      g5: { en: 'Year 5',    ar: 'Year 5',    fr: 'Year 5' },
      g6: { en: 'Year 6',    ar: 'Year 6',    fr: 'Year 6' }
    },
    rules: {
      kg: { pmMax: 10, mul: null, div: false, frac: false, pv: 'none', clock: 'hour', moneyTier: 'std_kg', ooo: false, pct: false },
      g1: { pmMax: 20, mul: null, div: false, frac: false, pv: 'tens', clock: 'half', moneyTier: 'std_g1', ooo: false, pct: false },
      g2: { pmMax: 50, mul: [2,5,10], mulMaxB: 6, div: true, divTables: [2,5,10], divMax: 6, frac: 'halves', pv: 'tens', clock: 'quarter', moneyTier: 'std_g2', ooo: false, pct: false },
      g3: { pmMax: 100, mul: [2,3,4,5,8,10], mulMaxB: 10, div: true, divTables: [2,3,4,5,8,10], divMax: 10, frac: 'basic', pv: 'hundreds', clock: 'five', moneyTier: 'std_g3', ooo: false, pct: false },
      g4: { pmMax: 200, mul: [2,3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divTables: [2,3,4,5,6,7,8,9,10,11,12], divMax: 12, frac: 'mid', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g4', ooo: false, pct: false },
      g5: { pmMax: 300, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divTables: [2,3,4,5,6,7,8,9,10,11,12], divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g5', ooo: false, pct: true },
      g6: { pmMax: 500, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divTables: [2,3,4,5,6,7,8,9,10,11,12], divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g6', ooo: true, pct: true }
    }
  },

  us: {
    id: 'us', flag: '🇺🇸', defaultCurr: 'USD',
    name: { en: 'American (US)', ar: 'الأمريكي', fr: 'Américain' },
    fullName: { en: 'US Common Core K–6', ar: 'المنهج الأمريكي (US)', fr: 'US Common Core K–6' },
    ministry: {
      en: 'Common Core State Standards (CCSS) & NGSS — United States (K–6)',
      ar: 'المعايير الأمريكية المشتركة (Common Core K–6 و NGSS)',
      fr: 'Common Core State Standards (CCSS) — États-Unis (K–6)'
    },
    pedagogyNote: 'US Common Core K–6 syllabus (Kindergarten through Grade 6, USD $). Grade 1: add/sub ≤20, tens/ones, no ×/÷. Grade 2: add/sub ≤50, halves/quarters, no ×/÷. Grade 3: × & ÷ up to 10×10, fractions (3.OA & 3.NF). Grade 4: multi-digit & equivalent fractions. Grade 5: order of operations (5.OA). Grade 6: ratios & percentages (6.RP).',
    grades: {
      kg: { en: 'Kinder (K)', ar: 'Kindergarten', fr: 'Kindergarten' },
      g1: { en: 'Grade 1',    ar: 'Grade 1',      fr: 'Grade 1' },
      g2: { en: 'Grade 2',    ar: 'Grade 2',      fr: 'Grade 2' },
      g3: { en: 'Grade 3',    ar: 'Grade 3',      fr: 'Grade 3' },
      g4: { en: 'Grade 4',    ar: 'Grade 4',      fr: 'Grade 4' },
      g5: { en: 'Grade 5',    ar: 'Grade 5',      fr: 'Grade 5' },
      g6: { en: 'Grade 6',    ar: 'Grade 6',      fr: 'Grade 6' }
    },
    rules: {
      kg: { pmMax: 10, mul: null, div: false, frac: false, pv: 'none', clock: 'hour', moneyTier: 'std_kg', ooo: false, pct: false },
      g1: { pmMax: 20, mul: null, div: false, frac: false, pv: 'tens', clock: 'half', moneyTier: 'std_g1', ooo: false, pct: false },
      g2: { pmMax: 50, mul: null, div: false, frac: 'halves', pv: 'tens', clock: 'quarter', moneyTier: 'std_g2', ooo: false, pct: false },
      g3: { pmMax: 100, mul: [2,3,4,5,6,7,8,9,10], mulMaxB: 10, div: true, divTables: [2,3,4,5,6,7,8,9,10], divMax: 10, frac: 'basic', pv: 'hundreds', clock: 'five', moneyTier: 'std_g3', ooo: false, pct: false },
      g4: { pmMax: 200, mul: [2,3,4,5,6,7,8,9,10,12], mulMaxB: 12, div: true, divTables: [2,3,4,5,6,7,8,9,10,12], divMax: 12, frac: 'mid', pv: 'hundreds', clock: 'five', moneyTier: 'std_g4', ooo: false, pct: false },
      g5: { pmMax: 300, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divTables: [2,3,4,5,6,7,8,9,10,11,12], divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g5', ooo: true, pct: false },
      g6: { pmMax: 500, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divTables: [2,3,4,5,6,7,8,9,10,11,12], divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g6', ooo: true, pct: true }
    }
  }
};

/* Official Ministry Subject Tracks per Pedagogical School × Class (KG – Grade 6) for Parent Verification */
window.SCHOOL_COURSE_TRACKS = {
  tn: {
    kg: { en: 'Arabic letters & stories · Scientific awakening (senses, nature) · Short Surahs & manners', ar: 'الحروف العربية والقصص · الإيقاظ العلمي (الحواس والطبيعة) · قصار السور والآداب', fr: 'Lettres arabes & contes · Éveil scientifique (sens, nature) · Courtes sourates & morale' },
    g1: { en: 'Arabic reading & writing · Scientific awakening (living things) · Islamic education · NO French yet', ar: 'القراءة والكتابة العربية · الإيقاظ العلمي (الكائنات الحية) · التربية الإسلامية (الفرنسية تبدأ في السنة 2/3)', fr: 'Lecture & écriture arabe · Éveil scientifique · Éducation islamique' },
    g2: { en: 'Arabic comprehension & dictation · French oral intro · Scientific awakening (water, seasons) · Islamic (Wudu & Duas)', ar: 'القراءة والإنتاج الكتابي · مبادئ الفرنسية الشفوية · الإيقاظ العلمي · التربية الإسلامية (الوضوء والأدعية)', fr: 'Arabe & production écrite · Initiation orale au français · Éveil scientifique · Éducation islamique' },
    g3: { en: 'Arabic grammar · Official French reading/writing starts · Scientific awakening · Islamic (Prayer & pillars) · Tunisia heritage', ar: 'قواعد اللغة العربية · بداية تدريس الفرنسية رسمياً · الإيقاظ العلمي · الصلاة وأركان الإسلام · التراث التونسي', fr: 'Grammaire arabe · Début officiel du français écrit · Éveil scientifique · Prière · Patrimoine tunisien' },
    g4: { en: 'Arabic syntax · French grammar & stories · English starts (4th Primary) · Science & Tunisia geography · Islamic', ar: 'النحو والصرف · الفرنسية (قواعد وقصص) · بداية اللغة الإنجليزية · الإيقاظ العلمي وجغرافيا تونس · التربية الإسلامية', fr: 'Grammaire arabe & française · Début officiel de l’anglais · Sciences & géographie de Tunisie · Islam' },
    g5: { en: 'Arabic, French & English · Science (human body, energy) · History & Geography · Islamic (Seerah, fasting, manners)', ar: 'العربية والفرنسية والإنجليزية · الإيقاظ العلمي (جسم الإنسان والطاقة) · التاريخ والجغرافيا · السيرة والصيام', fr: 'Arabe, Français & Anglais · Sciences (corps humain, énergie) · Histoire-Géo · Éducation islamique' },
    g6: { en: '6ème Concours prep: Arabic, French, English, Science (matter, electricity), World Geography & Islamic Studies', ar: 'التحضير لمناظرة السيزيام: العربية، الفرنسية، الإنجليزية، الإيقاظ العلمي، التاريخ والجغرافيا والتربية الإسلامية', fr: 'Préparation Concours 6ème : Arabe, Français, Anglais, Sciences, Histoire-Géo & Éducation islamique' }
  },
  qa: {
    kg: { en: 'Arabic & English phonics · Nature & animals · Islamic manners & short Surahs', ar: 'الحروف العربية والإنجليزية · الطبيعة والحيوانات · الآداب الإسلامية وقصار السور', fr: 'Alphabet arabe & anglais · Nature & animaux · Morale islamique' },
    g1: { en: 'Arabic literacy · English phonics & sight words · General Science (senses, plants) · Islamic (Aqidah, Wudu) · Qatar identity', ar: 'اللغة العربية · الإنجليزية (أصوات وكلمات) · العلوم (الحواس والنبات) · التربية الإسلامية · قطر وهويتنا', fr: 'Arabe · Anglais (phonétique) · Sciences · Éducation islamique · Qatar' },
    g2: { en: 'Arabic reading & dictation · English sentences · Science (habitats, matter) · Islamic (Prayer, Hadith) · Social Studies', ar: 'اللغة العربية والإملاء · اللغة الإنجليزية · العلوم (المواطن والمادة) · الصلاة والحديث · الدراسات الاجتماعية', fr: 'Arabe & dictée · Anglais · Sciences · Prière & Hadith · Études sociales' },
    g3: { en: 'Arabic grammar · English reading & spelling · Science (forces, life cycles) · Islamic (Pillars, Seerah) · Qatar geography', ar: 'القواعد العربية · الإنجليزية · العلوم (القوى ودورات الحياة) · أركان الإسلام والسيرة · جغرافيا قطر', fr: 'Grammaire arabe · Anglais · Sciences · Islam & Sira · Géographie du Qatar' },
    g4: { en: 'Arabic syntax · English comprehension · Science (human body, electricity, solar system) · Computing & Logic · Islamic', ar: 'النحو والإملاء · الإنجليزية · العلوم (الجسم والكهرباء والفضاء) · الحوسبة والبرمجة · التربية الإسلامية', fr: 'Arabe · Anglais · Sciences (corps, espace) · Informatique & logique · Islam' },
    g5: { en: 'Arabic & English grammar · Science (ecosystems, energy) · World & Gulf Geography · Computing · Islamic (Fasting, Umrah)', ar: 'العربية والإنجليزية · العلوم (الأنظمة البيئية والطاقة) · الجغرافيا والتاريخ · الحوسبة · الصيام والعمرة', fr: 'Arabe & Anglais · Sciences · Géographie · Informatique · Jeûne & Omra' },
    g6: { en: 'Full Primary Mastery: Arabic, English, Science (cells, Earth & space), World Geography, Coding Logic & Islamic (Hajj, Fiqh)', ar: 'إتقان المرحلة الابتدائية: العربية، الإنجليزية، العلوم، الدراسات الاجتماعية، البرمجة والتربية الإسلامية (الحج والفقه)', fr: 'Maîtrise primaire : Arabe, Anglais, Sciences, Monde, Logique & Hajj/Fiqh' }
  },
  sa: {
    kg: { en: 'Arabic letters · Early English · Nature discovery · Short Surahs, Duas & manners', ar: 'الحروف العربية · مبادئ الإنجليزية · اكتشاف الطبيعة · قصار السور والأدعية', fr: 'Lettres arabes · Éveil anglais · Nature · Sourates & Douas' },
    g1: { en: 'Loghati (Arabic) · Early English · Science (living things, weather) · Islamic Studies (Tawhid, Fiqh of Wudu)', ar: 'لغتي (العربية) · الإنجليزية · العلوم (المخلوقات والطقس) · الدراسات الإسلامية (التوحيد وفقه الوضوء)', fr: 'Arabe (Loghati) · Anglais · Sciences · Études islamiques (Tawhid, Wudu)' },
    g2: { en: 'Loghati (Arabic reading/dictation) · English · Science (habitats, matter) · Islamic (Prayer steps, Adab)', ar: 'لغتي (قراءة وإملاء) · الإنجليزية · العلوم (المواطن والمادة) · الدراسات الإسلامية (صفة الصلاة والآداب)', fr: 'Arabe · Anglais · Sciences · Prière & comportement' },
    g3: { en: 'Loghati grammar · English · Science (ecosystems, forces) · Islamic (Quran, Hadith, Pillars)', ar: 'لغتي (قواعد وإملاء) · الإنجليزية · العلوم (الأنظمة البيئية والقوى) · القرآن والحديث والفقه', fr: 'Arabe · Anglais · Sciences · Coran, Hadith & Fiqh' },
    g4: { en: 'Loghati · English · Science (cells, electricity, space) · Social Studies (Saudi geography) · Digital Skills · Islamic', ar: 'لغتي · الإنجليزية · العلوم (الخلايا والفضاء) · الدراسات الاجتماعية · المهارات الرقمية · الدراسات الإسلامية', fr: 'Arabe · Anglais · Sciences · Géographie saoudienne · Numérique · Islam' },
    g5: { en: 'Loghati · English · Science (Earth systems, matter) · Social Studies & History · Digital Logic · Islamic (Fasting, Seerah)', ar: 'لغتي · الإنجليزية · العلوم (أنظمة الأرض والمادة) · الاجتماعيات والتاريخ · المهارات الرقمية · الصيام والسيرة', fr: 'Arabe · Anglais · Sciences · Histoire-Géo · Logique numérique · Islam' },
    g6: { en: 'Loghati · English · Science (body systems, chemistry basics) · World & Islamic Geography · Coding · Islamic (Hajj & Umrah)', ar: 'لغتي · الإنجليزية · العلوم (أجهزة الجسم والمادة) · الاجتماعيات · البرمجة · الحج والعمرة والحديث', fr: 'Arabe · Anglais · Sciences · Géographie · Code · Hajj & Omra' }
  },
  eg: {
    kg: { en: 'Arabic & English (Connect KG) · Discover (اكتشف) · Values & manners', ar: 'العربية والإنجليزية (Connect) · منهج اكتشف · القيم والآداب', fr: 'Arabe & Anglais (Connect) · Découverte · Valeurs' },
    g1: { en: 'Arabic · Connect English · Discover (body, family, Egypt) · Religious Education', ar: 'اللغة العربية · الإنجليزية (Connect 1) · اكتشف · التربية الدينية', fr: 'Arabe · Anglais Connect 1 · Découverte · Éducation religieuse' },
    g2: { en: 'Arabic reading & writing · Connect 2 English · Discover (Nile, weather, animals) · Islamic Studies', ar: 'العربية · الإنجليزية (Connect 2) · اكتشف (النيل والطقس والحيوانات) · التربية الدينية', fr: 'Arabe · Anglais Connect 2 · Découverte (Nil, météo) · Éducation religieuse' },
    g3: { en: 'Arabic grammar · Connect 3 English · Discover (science & health) · Religious Education', ar: 'العربية والأساليب · الإنجليزية (Connect 3) · اكتشف (العلوم والصحة) · التربية الدينية', fr: 'Arabe · Anglais Connect 3 · Découverte (sciences) · Éducation religieuse' },
    g4: { en: 'Education 2.0: Arabic · Connect 4 · Science · Social Studies (Egypt) · ICT & Logic · Religious Education', ar: 'التعليم 2.0: العربية · Connect 4 · العلوم · الدراسات الاجتماعية · تكنولوجيا المعلومات ICT · التربية الدينية', fr: 'Éducation 2.0 : Arabe · Anglais · Sciences · Histoire-Géo · ICT · Religion' },
    g5: { en: 'Arabic · Connect 5 · Science (plants, ecosystems, gravity) · Social Studies · ICT · Islamic Studies', ar: 'العربية · Connect 5 · العلوم (النبات والجاذبية) · الدراسات الاجتماعية · تكنولوجيا المعلومات · التربية الدينية', fr: 'Arabe · Anglais · Sciences · Études sociales · ICT · Religion' },
    g6: { en: 'Arabic · Connect 6 · Science (cells, thermal energy, circuits) · Arab World Geography · ICT · Religious Education', ar: 'العربية · Connect 6 · العلوم (الخلية والكهرباء) · جغرافيا الوطن العربي · ICT · التربية الدينية', fr: 'Arabe · Anglais · Sciences · Géographie arabe · ICT · Religion' }
  },
  ma: {
    kg: { en: 'Arabic & French oral awakening · Nature & hygiene · Short Surahs & manners', ar: 'التعليم الأولي: تفتح لغوي (عربية وفرنسية) · استكشاف الطبيعة · قصار السور والآداب', fr: 'Préscolaire : éveil arabe & français · Nature · Courtes sourates' },
    g1: { en: 'Arabic reading · French oral discovery (1AEP) · Scientific Activity (النشاط العلمي) · Islamic Education', ar: 'القراءة العربية · التواصل الشفهي بالفرنسية · النشاط العلمي · التربية الإسلامية', fr: 'Lecture arabe · Oral français (1AEP) · Éveil scientifique · Éducation islamique' },
    g2: { en: 'Arabic reading/writing · French reading intro (2AEP) · Scientific Activity · Islamic Education (Wudu, Prayer)', ar: 'العربية · مبادئ القراءة بالفرنسية · النشاط العلمي · التربية الإسلامية (الوضوء والصلاة)', fr: 'Arabe · Début lecture français (2AEP) · Activité scientifique · Islam' },
    g3: { en: 'Arabic · French reading & grammar (3AEP) · Scientific Activity (matter, animals) · Islamic Education', ar: 'العربية · الفرنسية (قراءة وتراكيب) · النشاط العلمي (المادة والحيوانات) · التربية الإسلامية', fr: 'Arabe · Français (lecture & grammaire) · Sciences · Éducation islamique' },
    g4: { en: 'Arabic grammar · French conjugation & stories (4AEP) · Science · Morocco History & Geography · Islamic Education', ar: 'التراكيب والصرف · الفرنسية (صرف وحكايات) · النشاط العلمي · الاجتماعيات (تاريخ وجغرافيا المغرب) · التربية الإسلامية', fr: 'Arabe · Français (conjugaison) · Sciences · Histoire-Géo du Maroc · Islam' },
    g5: { en: 'Arabic · French (5AEP) · Science (human body, energy, space) · Social Studies · Islamic Education', ar: 'العربية · الفرنسية (5AEP) · النشاط العلمي (جسم الإنسان والطاقة والفضاء) · الاجتماعيات · التربية الإسلامية', fr: 'Arabe · Français (5AEP) · Sciences (corps, espace) · Histoire-Géo · Islam' },
    g6: { en: 'Certificat 6AEP: Arabic, French, Science (electricity, Earth), World Geography & Islamic Studies', ar: 'التحضير للامتحان الموحّد (6AEP): العربية، الفرنسية، النشاط العلمي، الاجتماعيات والتربية الإسلامية', fr: 'Examen 6ème AEP : Arabe, Français, Sciences, Géographie & Éducation islamique' }
  },
  dz: {
    kg: { en: 'Arabic letters & stories · Scientific awakening · Short Surahs & manners', ar: 'التحضيري: الحروف العربية والقصص · التربية العلمية · قصار السور والآداب', fr: 'Préparatoire : lettres arabes · Éveil scientifique · Sourates & morale' },
    g1: { en: 'Arabic literacy · Scientific & Technological Ed. · Islamic Education (1AP)', ar: 'اللغة العربية · التربية العلمية والتكنولوجية · التربية الإسلامية (سنة 1 ابتدائي)', fr: 'Arabe · Éducation scientifique · Éducation islamique (1AP)' },
    g2: { en: 'Arabic reading & expression · Scientific Education (plants, animals, time) · Islamic Education (2AP)', ar: 'اللغة العربية والتعبير · التربية العلمية (النبات والحيوان والزمن) · التربية الإسلامية (سنة 2 ابتدائي)', fr: 'Arabe · Éducation scientifique · Éducation islamique (2AP)' },
    g3: { en: 'Arabic grammar · French & English officially start in 3AP! · Science · History/Geo · Islamic Education', ar: 'قواعد العربية · بداية الفرنسية والإنجليزية رسمياً في 3AP · التربية العلمية · التاريخ والجغرافيا · الإسلامية', fr: 'Arabe · Début officiel du français & de l’anglais (3AP) · Sciences · Histoire-Géo · Islam' },
    g4: { en: 'Arabic · French & English · Science (water, electricity, body) · Algeria History & Geography · Islamic (4AP)', ar: 'العربية · الفرنسية والإنجليزية · التربية العلمية (الماء والكهرباء والجسم) · تاريخ وجغرافيا الجزائر · الإسلامية (4AP)', fr: 'Arabe · Français & Anglais · Sciences · Histoire-Géo d’Algérie · Islam (4AP)' },
    g5: { en: 'Primary Cycle Completion (5AP): Arabic, French, English, Science, History/Geo & Islamic Studies', ar: 'نهاية التعليم الابتدائي (5AP): العربية، الفرنسية، الإنجليزية، التربية العلمية، التاريخ والجغرافيا والإسلامية', fr: 'Fin du primaire (5AP) : Arabe, Français, Anglais, Sciences, Histoire-Géo & Islam' },
    g6: { en: '1st Year Middle School (1AM): Arabic, French, English, Natural Sciences & Physics, World Geo & Islamic', ar: 'السنة 1 متوسط (1AM): العربية، الفرنسية، الإنجليزية، علوم الطبيعة والفيزياء، الجغرافيا والتربية الإسلامية', fr: '1ère Année Moyenne (1AM) : Arabe, Français, Anglais, Sciences & Physique, Géo & Islam' }
  },
  fr: {
    kg: { en: 'Maternelle GS: French phonics & vocabulary · Exploring the world (time, living things, shapes)', ar: 'Maternelle GS: أصوات وكلمات الفرنسية · استكشاف العالم والزمن والأشكال', fr: 'Maternelle GS : Mobiliser le langage · Explorer le monde (temps, vivant, formes)' },
    g1: { en: 'Cycle 2 CP: French reading & spelling · Questioning the World (time, space, living things) · Early English', ar: 'Cycle 2 CP: القراءة والإملاء بالفرنسية · استكشاف العالم (الزمن والفضاء والكائنات) · مبادئ الإنجليزية', fr: 'Cycle 2 CP : Lecture, écriture & dictée · Questionner le monde · Éveil anglais' },
    g2: { en: 'Cycle 2 CE1: French grammar & conjugation · English · Questioning the World (matter, animals, seasons)', ar: 'Cycle 2 CE1: قواعد وتصريف الفرنسية · الإنجليزية · استكشاف العالم (المادة والحيوانات والفصول)', fr: 'Cycle 2 CE1 : Grammaire, conjugaison & orthographe · Anglais · Questionner le monde' },
    g3: { en: 'Cycle 2 CE2: French reading & verbs · English · Questioning the World (maps, France, life cycles)', ar: 'Cycle 2 CE2: القراءة والأفعال بالفرنسية · الإنجليزية · استكشاف العالم (الخرائط وفرنسا ودورات الحياة)', fr: 'Cycle 2 CE2 : Lecture, verbes & dictée · Anglais · Espace, cartes & vivant' },
    g4: { en: 'Cycle 3 CM1: French syntax · English · Science & Tech (energy, solar system) · History & Geography', ar: 'Cycle 3 CM1: النحو الفرنسي · الإنجليزية · العلوم والتكنولوجيا (الطاقة والفضاء) · التاريخ والجغرافيا', fr: 'Cycle 3 CM1 : Grammaire & récits · Anglais · Sciences & technologie · Histoire-Géographie' },
    g5: { en: 'Cycle 3 CM2: French mastery · English · Science (matter, living organisms, coding) · Europe & World Geo', ar: 'Cycle 3 CM2: إتقان الفرنسية · الإنجليزية · العلوم والبرمجة · جغرافيا أوروبا والعالم', fr: 'Cycle 3 CM2 : Maîtrise du français · Anglais · Sciences & initiation code · Géographie' },
    g6: { en: 'Collège 6ème: French literature & grammar · English · SVT & Physics-Chemistry · World Geography · Algorithms', ar: 'Collège 6ème: الأدب والقواعد الفرنسية · الإنجليزية · علوم الحياة والفيزياء · الجغرافيا والخوارزميات', fr: 'Collège 6ème : Français · Anglais · SVT & Physique-Chimie · Géographie · Algorithmique' }
  },
  uk: {
    kg: { en: 'EYFS Reception: English phonics · Understanding the World (seasons, animals, community)', ar: 'EYFS Reception: أصوات الإنجليزية · فهم العالم (الفصول والحيوانات والمجتمع)', fr: 'EYFS Reception : Phonétique anglaise · Découverte du monde' },
    g1: { en: 'KS1 Year 1: English phonics & spelling · Science (plants, animals, seasons, materials) · UK Geography', ar: 'KS1 Year 1: الإملاء والقراءة بالإنجليزية · العلوم (النبات والحيوان والمواد) · جغرافيا بريطانيا', fr: 'KS1 Year 1 : Lecture & orthographe anglaise · Sciences (plantes, matériaux) · Géographie UK' },
    g2: { en: 'KS1 Year 2: English grammar & comprehension · Science (habitats, living things) · Continents & Oceans · Computing', ar: 'KS1 Year 2: قواعد الإنجليزية · العلوم (المواطن والكائنات) · القارات والمحيطات · الحوسبة', fr: 'KS1 Year 2 : Grammaire anglaise · Sciences (habitats) · Continents & océans · Code' },
    g3: { en: 'KS2 Year 3: English SPaG · Science (rocks, light, forces, skeleton) · French/Languages · Computing', ar: 'KS2 Year 3: قواعد الإنجليزية · العلوم (الصخور والضوء والقوى) · لغة ثانية (فرنسية) · البرمجة', fr: 'KS2 Year 3 : Anglais SPaG · Sciences (roches, lumière, forces) · Français · Informatique' },
    g4: { en: 'KS2 Year 4: English reading & grammar · Science (states of matter, sound, electricity) · French · Computing', ar: 'KS2 Year 4: الإنجليزية · العلوم (حالات المادة والصوت والكهرباء) · الفرنسية · البرمجة', fr: 'KS2 Year 4 : Anglais · Sciences (matière, son, électricité) · Français · Code' },
    g5: { en: 'KS2 Year 5: English · Science (Earth & space, forces, life cycles) · World Geography · French · Algorithms', ar: 'KS2 Year 5: الإنجليزية · العلوم (الأرض والفضاء والقوى) · جغرافيا العالم · الفرنسية · الخوارزميات', fr: 'KS2 Year 5 : Anglais · Sciences (Terre & espace, forces) · Géographie · Français · Code' },
    g6: { en: 'KS2 Year 6 SATs: English SPaG · Science (evolution, light, circulation, circuits) · World Geo · Computing', ar: 'KS2 Year 6 (SATs): إتقان الإنجليزية · العلوم (الدوائر الكهربائية والجسم والضوء) · الجغرافيا والبرمجة', fr: 'KS2 Year 6 (SATs) : Anglais · Sciences (lumière, circuits, corps) · Monde & Code' }
  },
  us: {
    kg: { en: 'Kindergarten (CCSS): ELA phonics & sight words · NGSS Science (weather, plants, pushes/pulls)', ar: 'Kindergarten: أصوات وكلمات الإنجليزية · علوم NGSS (الطقس والنبات والقوى)', fr: 'Kindergarten : Phonétique anglaise · Sciences NGSS (météo, plantes)' },
    g1: { en: 'Grade 1: ELA reading & spelling · NGSS Science (sound, light, sky patterns) · Community & Maps', ar: 'Grade 1: القراءة والإملاء الإنجليزي · علوم NGSS (الصوت والضوء والسماء) · الخرائط والمجتمع', fr: 'Grade 1 : Lecture anglaise · Sciences NGSS (son, lumière, ciel) · Cartes' },
    g2: { en: 'Grade 2: ELA stories & grammar · NGSS Science (matter properties, ecosystems, landforms) · US Geography', ar: 'Grade 2: قصص وقواعد الإنجليزية · علوم NGSS (خصائص المادة والبيئة) · جغرافيا أمريكا', fr: 'Grade 2 : Récits & grammaire anglaise · Sciences NGSS (matière, écosystèmes) · Géo US' },
    g3: { en: 'Grade 3: ELA reading comprehension · NGSS Science (forces, magnetism, weather, fossils) · World Regions', ar: 'Grade 3: فهم المقروء بالإنجليزية · علوم NGSS (القوى والمغناطيس والطقس) · مناطق العالم', fr: 'Grade 3 : Compréhension anglaise · Sciences NGSS (forces, météo) · Monde' },
    g4: { en: 'Grade 4: ELA writing & grammar · NGSS Science (energy, waves, Earth processes) · US States & Logic', ar: 'Grade 4: الكتابة والقواعد الإنجليزية · علوم NGSS (الطاقة والموجات والأرض) · الولايات والمنطق', fr: 'Grade 4 : Grammaire anglaise · Sciences NGSS (énergie, ondes) · États US & Logique' },
    g5: { en: 'Grade 5: ELA analysis · NGSS Science (matter structure, gravity, stars & ecosystems) · World Geo & Code', ar: 'Grade 5: تحليل النصوص الإنجليزية · علوم NGSS (المادة والجاذبية والنجوم) · الجغرافيا والبرمجة', fr: 'Grade 5 : Anglais · Sciences NGSS (gravité, étoiles, matière) · Géo & Code' },
    g6: { en: 'Grade 6 Middle School: ELA · NGSS Science (cells, Earth systems, thermal energy) · World Geography & Coding', ar: 'Grade 6: الإنجليزية · علوم NGSS (الخلايا وأنظمة الأرض والطاقة) · جغرافيا العالم والبرمجة', fr: 'Grade 6 : Anglais · Sciences NGSS (cellules, énergie thermique) · Monde & Code' }
  }
};

/* Official Verified Ministry & Curriculum Framework Reference Sources (All 9 Pedagogical Systems) */
window.SCHOOL_SOURCES = {
  tn: {
    authority: { en: 'Ministry of Education — Tunisia (CNP)', ar: 'وزارة التربية التونسية — المركز الوطني البيداغوجي', fr: 'Ministère de l’Éducation — Tunisie (CNP)' },
    document: { en: 'Official Basic Education Cycle 1 Programs (Grades 1–6) & CNP Textbooks', ar: 'البرامج الرسمية للتعليم الأساسي – المرحلة الابتدائية (السنوات 1–6) والكتب المدرسية', fr: 'Programmes officiels de l’Enseignement de Base (1ère–6ème) & manuels CNP' },
    url: 'https://www.education.gov.tn',
    domain: 'education.gov.tn'
  },
  qa: {
    authority: { en: 'Ministry of Education & Higher Education (MOEHE) — Qatar', ar: 'وزارة التربية والتعليم والتعليم العالي — دولة قطر', fr: 'Ministère de l’Éducation et de l’Enseignement Supérieur — Qatar' },
    document: { en: 'Qatar National Curriculum Framework (QNCF) & Curriculum Standards (KG–Grade 6)', ar: 'الإطار الوطني للمنهج التعليمي لدولة قطر ومعايير المناهج (الروضة – الصف 6)', fr: 'Cadre National du Curriculum du Qatar (QNCF) & Normes (KG–Année 6)' },
    url: 'https://www.edu.gov.qa/en/Content/CurriculumSection',
    domain: 'edu.gov.qa'
  },
  sa: {
    authority: { en: 'Ministry of Education — Kingdom of Saudi Arabia', ar: 'وزارة التعليم — المملكة العربية السعودية', fr: 'Ministère de l’Éducation — Arabie Saoudite' },
    document: { en: 'Developed Study Plans & National Primary Curriculum (Grades 1–6 · IEN)', ar: 'الخطط الدراسية المطوّرة ومناهج المرحلة الابتدائية (الأول – السادس · عين)', fr: 'Plans d’études développés & Programme primaire national (1ère–6ème · IEN)' },
    url: 'https://www.moe.gov.sa/en/education/general-education/studyplans',
    domain: 'moe.gov.sa'
  },
  eg: {
    authority: { en: 'Ministry of Education & Technical Education — Egypt', ar: 'وزارة التربية والتعليم والتعليم الفني — مصر', fr: 'Ministère de l’Éducation et de l’Enseignement Technique — Égypte' },
    document: { en: 'Education 2.0 Primary Curriculum Framework (KG1–Primary 6)', ar: 'إطار منظومة التعليم الجديدة 2.0 للمرحلة الابتدائية (رياض الأطفال – سادسة ابتدائي)', fr: 'Cadre Éducation 2.0 du cycle primaire (KG1–Primaire 6)' },
    url: 'https://moe.gov.eg/en/educationalplatform',
    domain: 'moe.gov.eg'
  },
  ma: {
    authority: { en: 'Ministry of National Education, Preschool & Sports — Morocco', ar: 'وزارة التربية الوطنية والتعليم الأولي والرياضة — المغرب', fr: 'Ministère de l’Éducation Nationale, du Préscolaire et des Sports — Maroc' },
    document: { en: 'Revised Primary Curriculum Document (2020/2021 · 1AEP–6AEP · TelmidTICE)', ar: 'وثيقة مستجدات المنهاج الدراسي للتعليم الابتدائي المنقّح (المستويات 1–6 · TelmidTICE)', fr: 'Curriculum révisé de l’enseignement primaire (1AEP–6AEP · TelmidTICE)' },
    url: 'https://telmidtice.men.gov.ma',
    domain: 'telmidtice.men.gov.ma'
  },
  dz: {
    authority: { en: 'Ministry of National Education — Algeria (ONPS)', ar: 'وزارة التربية الوطنية الجزائرية — الديوان الوطني للمطبوعات المدرسية', fr: 'Ministère de l’Éducation Nationale — Algérie (ONPS)' },
    document: { en: 'Second Generation Primary & Middle Curricula (1AP–5AP & 1AM)', ar: 'مناهج الجيل الثاني للتعليم الابتدائي (1–5 ابتدائي) والأولى متوسط (1AM)', fr: 'Programmes de 2e génération du primaire (1AP–5AP) et 1ère AM' },
    url: 'https://www.education.gov.dz',
    domain: 'education.gov.dz'
  },
  fr: {
    authority: { en: 'Ministère de l’Éducation Nationale — France (Éduscol)', ar: 'وزارة التربية الوطنية الفرنسية — بوابة Éduscol الرسمية', fr: 'Ministère de l’Éducation Nationale — France (éduscol)' },
    document: { en: 'Official Cycle 1, Cycle 2 (CP–CE2) & Cycle 3 (CM1–6ème) Programmes 2025/2026', ar: 'البرامج الرسمية الفرنسية للأطوار 1 و2 (CP–CE2) و3 (CM1–6ème) إصدار 2025/2026', fr: 'Programmes officiels 2025/2026 — Cycles 1, 2 (CP–CE2) et 3 (CM1–6ème)' },
    url: 'https://eduscol.education.gouv.fr/4347/enseigner-au-cycle-2',
    domain: 'eduscol.education.gouv.fr'
  },
  uk: {
    authority: { en: 'Department for Education (DfE) — England', ar: 'وزارة التعليم البريطانية (DfE) — إنجلترا', fr: 'Department for Education (DfE) — Angleterre' },
    document: { en: 'National Curriculum in England: Primary Framework (EYFS, KS1 & KS2, Years 1–6)', ar: 'المنهج الوطني لإنجلترا: إطار التعليم الابتدائي (Reception و KS1–KS2)', fr: 'National Curriculum in England : Programme Primaire (EYFS, KS1 & KS2)' },
    url: 'https://www.gov.uk/government/publications/national-curriculum-in-england-primary-curriculum',
    domain: 'gov.uk'
  },
  us: {
    authority: { en: 'Common Core State Standards (CCSS) & NGSS — USA', ar: 'المعايير الأمريكية المشتركة (CCSS) ومعايير العلوم (NGSS)', fr: 'Common Core State Standards (CCSS) & NGSS — États-Unis' },
    document: { en: 'CCSS Mathematics & ELA + Next Generation Science Standards (Grades K–6)', ar: 'معايير Common Core للرياضيات والإنجليزية ومعايير NGSS للعلوم (K–6)', fr: 'Normes CCSS Maths & Anglais + Sciences NGSS (Kindergarten–Grade 6)' },
    url: 'https://www.thecorestandards.org/Math/',
    domain: 'thecorestandards.org'
  }
};

/* Official Mandatory Subjects per School System × Grade Level (remaining subjects appear on Page 2: Other / Enrichment) */
window.ALL_APP_SUBJECTS = ['math', 'islamic', 'english', 'arabic', 'french', 'science', 'world', 'logic', 'timemoney'];

window.SCHOOL_MANDATORY_SUBJECTS = {
  tn: {
    kg: ['math', 'arabic', 'islamic', 'timemoney'],
    g1: ['math', 'arabic', 'science', 'islamic', 'timemoney'],
    g2: ['math', 'arabic', 'french', 'science', 'islamic', 'timemoney'],
    g3: ['math', 'arabic', 'french', 'science', 'islamic', 'timemoney'],
    g4: ['math', 'arabic', 'french', 'english', 'science', 'world', 'islamic', 'timemoney'],
    g5: ['math', 'arabic', 'french', 'english', 'science', 'world', 'islamic', 'timemoney'],
    g6: ['math', 'arabic', 'french', 'english', 'science', 'world', 'islamic', 'timemoney']
  },
  qa: {
    kg: ['math', 'arabic', 'english', 'islamic', 'timemoney'],
    g1: ['math', 'arabic', 'english', 'science', 'islamic', 'timemoney'],
    g2: ['math', 'arabic', 'english', 'science', 'islamic', 'timemoney'],
    g3: ['math', 'arabic', 'english', 'science', 'world', 'islamic', 'timemoney'],
    g4: ['math', 'arabic', 'english', 'science', 'world', 'logic', 'islamic', 'timemoney'],
    g5: ['math', 'arabic', 'english', 'science', 'world', 'logic', 'islamic', 'timemoney'],
    g6: ['math', 'arabic', 'english', 'science', 'world', 'logic', 'islamic', 'timemoney']
  },
  sa: {
    kg: ['math', 'arabic', 'english', 'islamic', 'timemoney'],
    g1: ['math', 'arabic', 'english', 'science', 'islamic', 'timemoney'],
    g2: ['math', 'arabic', 'english', 'science', 'islamic', 'timemoney'],
    g3: ['math', 'arabic', 'english', 'science', 'islamic', 'timemoney'],
    g4: ['math', 'arabic', 'english', 'science', 'world', 'logic', 'islamic', 'timemoney'],
    g5: ['math', 'arabic', 'english', 'science', 'world', 'logic', 'islamic', 'timemoney'],
    g6: ['math', 'arabic', 'english', 'science', 'world', 'logic', 'islamic', 'timemoney']
  },
  eg: {
    kg: ['math', 'arabic', 'english', 'islamic', 'timemoney'],
    g1: ['math', 'arabic', 'english', 'science', 'islamic', 'timemoney'],
    g2: ['math', 'arabic', 'english', 'science', 'islamic', 'timemoney'],
    g3: ['math', 'arabic', 'english', 'science', 'islamic', 'timemoney'],
    g4: ['math', 'arabic', 'english', 'science', 'world', 'logic', 'islamic', 'timemoney'],
    g5: ['math', 'arabic', 'english', 'science', 'world', 'logic', 'islamic', 'timemoney'],
    g6: ['math', 'arabic', 'english', 'science', 'world', 'logic', 'islamic', 'timemoney']
  },
  ma: {
    kg: ['math', 'arabic', 'french', 'islamic', 'timemoney'],
    g1: ['math', 'arabic', 'french', 'science', 'islamic', 'timemoney'],
    g2: ['math', 'arabic', 'french', 'science', 'islamic', 'timemoney'],
    g3: ['math', 'arabic', 'french', 'science', 'islamic', 'timemoney'],
    g4: ['math', 'arabic', 'french', 'science', 'world', 'islamic', 'timemoney'],
    g5: ['math', 'arabic', 'french', 'science', 'world', 'islamic', 'timemoney'],
    g6: ['math', 'arabic', 'french', 'science', 'world', 'islamic', 'timemoney']
  },
  dz: {
    kg: ['math', 'arabic', 'islamic', 'timemoney'],
    g1: ['math', 'arabic', 'science', 'islamic', 'timemoney'],
    g2: ['math', 'arabic', 'science', 'islamic', 'timemoney'],
    g3: ['math', 'arabic', 'french', 'english', 'science', 'world', 'islamic', 'timemoney'],
    g4: ['math', 'arabic', 'french', 'english', 'science', 'world', 'islamic', 'timemoney'],
    g5: ['math', 'arabic', 'french', 'english', 'science', 'world', 'islamic', 'timemoney'],
    g6: ['math', 'arabic', 'french', 'english', 'science', 'world', 'islamic', 'timemoney']
  },
  fr: {
    kg: ['math', 'french', 'timemoney'],
    g1: ['math', 'french', 'english', 'science', 'timemoney'],
    g2: ['math', 'french', 'english', 'science', 'timemoney'],
    g3: ['math', 'french', 'english', 'science', 'world', 'timemoney'],
    g4: ['math', 'french', 'english', 'science', 'world', 'logic', 'timemoney'],
    g5: ['math', 'french', 'english', 'science', 'world', 'logic', 'timemoney'],
    g6: ['math', 'french', 'english', 'science', 'world', 'logic', 'timemoney']
  },
  uk: {
    kg: ['math', 'english', 'timemoney'],
    g1: ['math', 'english', 'science', 'world', 'logic', 'timemoney'],
    g2: ['math', 'english', 'science', 'world', 'logic', 'timemoney'],
    g3: ['math', 'english', 'science', 'french', 'world', 'logic', 'timemoney'],
    g4: ['math', 'english', 'science', 'french', 'world', 'logic', 'timemoney'],
    g5: ['math', 'english', 'science', 'french', 'world', 'logic', 'timemoney'],
    g6: ['math', 'english', 'science', 'french', 'world', 'logic', 'timemoney']
  },
  us: {
    kg: ['math', 'english', 'science', 'timemoney'],
    g1: ['math', 'english', 'science', 'world', 'timemoney'],
    g2: ['math', 'english', 'science', 'world', 'timemoney'],
    g3: ['math', 'english', 'science', 'world', 'timemoney'],
    g4: ['math', 'english', 'science', 'world', 'logic', 'timemoney'],
    g5: ['math', 'english', 'science', 'world', 'logic', 'timemoney'],
    g6: ['math', 'english', 'science', 'world', 'logic', 'timemoney']
  }
};

window.getMandatorySubjects = function(schoolId, gradeKey) {
  const s = window.SCHOOL_MANDATORY_SUBJECTS[schoolId] || window.SCHOOL_MANDATORY_SUBJECTS.qa;
  return (s[gradeKey] && s[gradeKey].length) ? s[gradeKey] : s.g1;
};

window.getOtherSubjects = function(schoolId, gradeKey) {
  const mand = new Set(window.getMandatorySubjects(schoolId, gradeKey));
  return window.ALL_APP_SUBJECTS.filter(sub => !mand.has(sub));
};

/* Helper: Structured Official Course Verification Report per School × Class (EN / AR / FR) */
window.getSchoolCourseReport = function(schoolId, gradeKey, lang) {
  const sch = window.SCHOOL_SYSTEMS[schoolId] || window.SCHOOL_SYSTEMS.qa;
  const g = (sch.rules && sch.rules[gradeKey]) ? gradeKey : 'g1';
  const r = sch.rules[g];
  const L = (lang === 'ar' || lang === 'fr') ? lang : 'en';
  const track = (window.SCHOOL_COURSE_TRACKS[sch.id] && window.SCHOOL_COURSE_TRACKS[sch.id][g] && window.SCHOOL_COURSE_TRACKS[sch.id][g][L]) || '';
  const srcObj = window.SCHOOL_SOURCES[sch.id] || window.SCHOOL_SOURCES.qa;

  const mulText = !r.mul
    ? (L === 'ar' ? 'بدون ضرب (تُدرس لاحقاً)' : L === 'fr' ? 'Pas encore de multiplication' : 'No multiplication yet')
    : (L === 'ar' ? `جداول: ${r.mul.join('، ')} (حتى ×${r.mulMaxB || 9})` : L === 'fr' ? `Tables : ${r.mul.join(', ')} (jusqu’à ×${r.mulMaxB || 9})` : `Tables: ${r.mul.join(', ')} (up to ×${r.mulMaxB || 9})`);

  const divText = !r.div
    ? (L === 'ar' ? 'بدون قسمة' : L === 'fr' ? 'Pas encore de division' : 'No division yet')
    : (L === 'ar' ? `قسمة على ${(r.divTables || r.mul || []).join('، ')}` : L === 'fr' ? `Division par ${(r.divTables || r.mul || []).join(', ')}` : `Division by ${(r.divTables || r.mul || []).join(', ')}`);

  const fracMap = {
    false: { en: 'No fractions yet', ar: 'بدون كسور', fr: 'Pas encore de fractions' },
    halves: { en: 'Simple fractions (1/2, 1/4, 3/4)', ar: 'كسور بسيطة (نصف، ربع، ثلاثة أرباع)', fr: 'Fractions simples (1/2, 1/4, 3/4)' },
    basic: { en: 'Unit & basic fractions (1/2–3/4, thirds)', ar: 'الكسور الأساسية (نصف، ثلث، ربع)', fr: 'Fractions ≤ 1 (demi, tiers, quart)' },
    mid: { en: 'Fractions & decimals (thirds, fifths, sixths)', ar: 'الكسور والأعداد العشرية', fr: 'Fractions & nombres décimaux' },
    adv: { en: 'Advanced fractions & equivalents (fifths, eighths)', ar: 'كسور متقدمة ومكافئة', fr: 'Fractions avancées & équivalentes' }
  };
  const clockMap = {
    hour: { en: 'O’clock hours', ar: 'الساعة التامة', fr: 'Heures piles' },
    half: { en: 'Hours & half-past', ar: 'الساعة والنصف', fr: 'Heures & demi-heures' },
    quarter: { en: 'Quarter past / to', ar: 'والربع وإلا ربع', fr: 'Quarts d’heure' },
    five: { en: '5-minute intervals', ar: 'كل 5 دقائق', fr: 'De 5 en 5 minutes' },
    h24: { en: '24-hour clock & elapsed time', ar: 'نظام 24 ساعة', fr: 'Format 24 heures' }
  };
  let moneyText = '';
  if (r.moneyTier === 'tnd_kg') moneyText = L === 'ar' ? 'قطع نقدية ≤ 10 مليم (بدون دينار)' : L === 'fr' ? 'Pièces ≤ 10 millimes (sans DT)' : 'Coins ≤ 10 millimes (no DT)';
  else if (r.moneyTier === 'tnd_g1') moneyText = L === 'ar' ? 'قطع نقدية ≤ 50 مليم (بدون 1 د.ت)' : L === 'fr' ? 'Millimes ≤ 50 (sans 1 DT)' : 'Millimes ≤ 50 (no 1 DT)';
  else if (r.moneyTier === 'tnd_g2') moneyText = L === 'ar' ? 'مليمات < 500 مليم (بدون 1 د.ت)' : L === 'fr' ? 'Millimes < 500 (sans 1 DT)' : 'Millimes < 500 (no 1 DT)';
  else if (r.moneyTier && r.moneyTier.startsWith('tnd_')) moneyText = L === 'ar' ? 'الدينار والمليم (1 د.ت = 1000 مليم) وحساب الباقي' : L === 'fr' ? 'Dinars & Millimes (1 DT = 1000 mil) + monnaie rendue' : 'Dinars & Millimes (1 DT = 1000 mil) & making change';
  else if (g === 'kg' || g === 'g1') moneyText = L === 'ar' ? `عدّ النقود الصغيرة (${sch.defaultCurr})` : L === 'fr' ? `Compter les petites pièces (${sch.defaultCurr})` : `Counting small coins (${sch.defaultCurr})`;
  else moneyText = L === 'ar' ? `حساب النقود والباقي (${sch.defaultCurr})` : L === 'fr' ? `Monnaie & achats (${sch.defaultCurr})` : `Money & making change (${sch.defaultCurr})`;

  const extras = [];
  if (r.pv === 'tens') extras.push(L === 'ar' ? 'العشرات والآحاد' : L === 'fr' ? 'Dizaines & Unités' : 'Tens & Ones');
  if (r.pv === 'hundreds') extras.push(L === 'ar' ? 'المئات والعشرات والآحاد' : L === 'fr' ? 'Centaines, Dizaines & Unités' : 'Hundreds, Tens & Ones');
  if (r.ooo) extras.push(L === 'ar' ? 'ترتيب العمليات' : L === 'fr' ? 'Priorités de calcul' : 'Order of Operations');
  if (r.pct) extras.push(L === 'ar' ? 'النسبة المئوية %' : L === 'fr' ? 'Pourcentages %' : 'Percentages %');

  return {
    schoolId: sch.id,
    gradeKey: g,
    gradeName: (sch.grades[g] && (sch.grades[g][L] || sch.grades[g].en)) || g,
    age: (window.GRADE_META[g] && window.GRADE_META[g].age) || '',
    ministry: (sch.ministry && (sch.ministry[L] || sch.ministry.en)) || sch.fullName.en,
    source: {
      authority: srcObj.authority[L] || srcObj.authority.en,
      document: srcObj.document[L] || srcObj.document.en,
      url: srcObj.url,
      domain: srcObj.domain
    },
    mandatorySubjects: window.getMandatorySubjects(sch.id, g),
    otherSubjects: window.getOtherSubjects(sch.id, g),
    mathRange: L === 'ar' ? `الجمع والطرح حتى ${r.pmMax}` : L === 'fr' ? `Additions & soustractions ≤ ${r.pmMax}` : `Add & Subtract ≤ ${r.pmMax}`,
    mulText,
    divText,
    fracText: (fracMap[r.frac || 'false'] || fracMap.false)[L],
    extrasText: extras.join(' · '),
    clockText: (clockMap[r.clock] || clockMap.hour)[L],
    moneyText,
    subjectsTrack: track
  };
};

/* Helper: Human-readable syllabus badge summarizing exact active grade rules (EN / AR / FR) */
window.describeGradeRule = function(schoolId, gradeKey, lang) {
  const sch = window.SCHOOL_SYSTEMS[schoolId] || window.SCHOOL_SYSTEMS.qa;
  const r = (sch.rules && sch.rules[gradeKey]) || sch.rules.g1;
  const parts = [];
  if (lang === 'ar') {
    parts.push(`جمع وطرح ≤ ${r.pmMax}`);
    if (r.mul) parts.push(`ضرب (${r.mul.length <= 4 ? r.mul.map(n => '×' + n).join('/') : '×' + Math.max(...r.mul)})`); else parts.push('بدون ضرب');
    if (r.div) parts.push('قسمة');
    if (r.frac) parts.push('كسور');
    if (r.pct) parts.push('نسبة %');
    if (r.moneyTier === 'tnd_kg') parts.push('مليمات ≤ 10 مليم');
    else if (r.moneyTier === 'tnd_g1') parts.push('مليمات ≤ 50 مليم (بدون دينار)');
    else if (r.moneyTier === 'tnd_g2') parts.push('مليمات < 500 مليم (بدون دينار)');
    else if (r.moneyTier && r.moneyTier.startsWith('tnd_')) parts.push('دينار ومليم (1 د.ت = 1000 مليم)');
    return `📘 برنامج ${sch.grades[gradeKey].ar}: ${parts.join(' · ')}`;
  }
  if (lang === 'fr') {
    parts.push(`+/− ≤ ${r.pmMax}`);
    if (r.mul) parts.push(`tables ${r.mul.length <= 4 ? r.mul.join('/') : 'jusqu’à ×' + Math.max(...r.mul)}`); else parts.push('sans ×/÷');
    if (r.div) parts.push('division');
    if (r.frac) parts.push('fractions');
    if (r.pct) parts.push('%');
    if (r.moneyTier === 'tnd_kg') parts.push('millimes ≤ 10');
    else if (r.moneyTier === 'tnd_g1') parts.push('millimes ≤ 50 (sans DT)');
    else if (r.moneyTier === 'tnd_g2') parts.push('millimes < 500 (sans DT)');
    else if (r.moneyTier && r.moneyTier.startsWith('tnd_')) parts.push('Dinars & Millimes');
    return `📘 Programme ${sch.grades[gradeKey].fr} : ${parts.join(' · ')}`;
  }
  parts.push(`+/− ≤ ${r.pmMax}`);
  if (r.mul) parts.push(`× ${r.mul.length <= 4 ? r.mul.join('/') : 'up to ' + Math.max(...r.mul)}`); else parts.push('no ×/÷');
  if (r.div) parts.push('division');
  if (r.frac) parts.push('fractions');
  if (r.pct) parts.push('%');
  if (r.moneyTier === 'tnd_kg') parts.push('millimes ≤ 10');
  else if (r.moneyTier === 'tnd_g1') parts.push('millimes ≤ 50 (no DT)');
  else if (r.moneyTier === 'tnd_g2') parts.push('millimes < 500 (no DT)');
  else if (r.moneyTier && r.moneyTier.startsWith('tnd_')) parts.push('Dinars & Millimes');
  return `📘 ${sch.grades[gradeKey].en} Syllabus: ${parts.join(' · ')}`;
};

/* Curriculum-Aligned Local Geography, Heritage & Units Question Packs (All 9 Schools × EN / AR / FR, tagged with minGrade!) */
window.CURRICULUM_BANKS = {
  tn: {
    en: [
      { sub: '🇹🇳 Tunisia', minGrade: 'kg', q: '🇹🇳 What is the capital city of Tunisia?', ans: 'Tunis', opts: ['Tunis', 'Sfax', 'Sousse', 'Kairouan'], hint: 'It shares its name with the country!' },
      { sub: '🇹🇳 Tunisia', minGrade: 'g3', q: '💰 How many millimes make 1 Tunisian Dinar (1 DT)?', ans: '1000 millimes', opts: ['1000 millimes', '100 millimes', '500 millimes', '10 millimes'], hint: 'Studied from 3rd Primary: 1 DT = 1000 millimes!' },
      { sub: '🇹🇳 Tunisia', minGrade: 'g2', q: '🕌 Which historic Tunisian city is home to the Great Mosque of Uqba ibn Nafi?', ans: 'Kairouan', opts: ['Kairouan', 'Djerba', 'Bizerte', 'Gabès'], hint: 'Famous historic city of learning in Tunisia!' },
      { sub: '🇹🇳 Tunisia', minGrade: 'g1', q: '🏝️ Which famous sunny island belongs to southern Tunisia?', ans: 'Djerba', opts: ['Djerba', 'Cyprus', 'Malta', 'Crete'], hint: 'Known as the Island of Dreams!' },
      { sub: '🇹🇳 Tunisia', minGrade: 'g3', q: '🏛️ Which ancient city near Tunis was home to Hannibal?', ans: 'Carthage', opts: ['Carthage', 'Athens', 'Rome', 'Babylon'], hint: 'Historic Phoenician city by the Mediterranean!' },
      { sub: '🇹🇳 Tunisia', minGrade: 'g2', q: '🌊 Which sea borders Tunisia to the north and east?', ans: 'Mediterranean Sea', opts: ['Mediterranean Sea', 'Red Sea', 'Baltic Sea', 'Black Sea'], hint: 'Tunisia sits at the heart of the Mediterranean!' }
    ],
    ar: [
      { sub: '🇹🇳 تونس', minGrade: 'kg', q: '🇹🇳 ما هي عاصمة الجمهورية التونسية؟', ans: 'تونس', opts: ['تونس', 'صفاقس', 'سوسة', 'القيروان'], hint: 'تحمل نفس اسم البلد!' },
      { sub: '🇹🇳 تونس', minGrade: 'g3', q: '💰 كم مليماً يساوي الدينار التونسي الواحد (1 د.ت)؟', ans: '1000 مليم', opts: ['1000 مليم', '100 مليم', '500 مليم', '10 مليمات'], hint: 'نصف الدينار = 500 مليم، والدينار = 1000 مليم!' },
      { sub: '🇹🇳 تونس', minGrade: 'g2', q: '🕌 في أي مدينة تونسية يقع جامع عقبة بن نافع التاريخي؟', ans: 'القيروان', opts: ['القيروان', 'جربة', 'بنزرت', 'قابس'], hint: 'عاصمة الأغالبة ومدينة العلم التاريخية!' },
      { sub: '🇹🇳 تونس', minGrade: 'g1', q: '🏝️ ما اسم الجزيرة التونسية الجميلة في الجنوب؟', ans: 'جزيرة جربة', opts: ['جزيرة جربة', 'قبرص', 'مالطا', 'سقطرى'], hint: 'تُعرف بجزيرة الأحلام!' },
      { sub: '🇹🇳 تونس', minGrade: 'g3', q: '🏛️ ما اسم المدينة الأثرية التاريخية الشهيرة قرب تونس العاصمة؟', ans: 'قرطاج', opts: ['قرطاج', 'بابل', 'تدمر', 'البتراء'], hint: 'موطن القائد الشهير حنبعل!' },
      { sub: '🇹🇳 تونس', minGrade: 'g2', q: '🌊 على أي بحر تطلّ تونس من الشمال والشرق؟', ans: 'البحر الأبيض المتوسط', opts: ['البحر الأبيض المتوسط', 'البحر الأحمر', 'بحر العرب', 'المحيط الهادئ'], hint: 'تونس لؤلؤة المتوسط!' }
    ],
    fr: [
      { sub: '🇹🇳 Tunisie', minGrade: 'kg', q: '🇹🇳 Quelle est la capitale de la Tunisie ?', ans: 'Tunis', opts: ['Tunis', 'Sfax', 'Sousse', 'Kairouan'], hint: 'Elle porte le nom du pays !' },
      { sub: '🇹🇳 Tunisie', minGrade: 'g3', q: '💰 Combien de millimes font 1 Dinar tunisien (1 DT) ?', ans: '1000 millimes', opts: ['1000 millimes', '100 millimes', '500 millimes', '10 millimes'], hint: 'Un demi-dinar vaut 500 millimes !' },
      { sub: '🇹🇳 Tunisie', minGrade: 'g2', q: '🕌 Quelle ville tunisienne abrite la Grande Mosquée de Kairouan ?', ans: 'Kairouan', opts: ['Kairouan', 'Djerba', 'Bizerte', 'Tozeur'], hint: 'Une célèbre ville historique !' },
      { sub: '🇹🇳 Tunisie', minGrade: 'g1', q: '🏝️ Quelle célèbre île ensoleillée se trouve au sud de la Tunisie ?', ans: 'Djerba', opts: ['Djerba', 'Corse', 'Malte', 'Sicile'], hint: 'Surnommée l’île des rêves !' },
      { sub: '🇹🇳 Tunisie', minGrade: 'g3', q: '🏛️ Quelle célèbre cité antique se trouve près de Tunis ?', ans: 'Carthage', opts: ['Carthage', 'Athènes', 'Pompéi', 'Babylone'], hint: 'La patrie d’Hannibal !' },
      { sub: '🇹🇳 Tunisie', minGrade: 'g2', q: '🌊 Quelle mer borde la Tunisie au nord et à l’est ?', ans: 'La mer Méditerranée', opts: ['La mer Méditerranée', 'La mer Rouge', 'La mer Noire', 'La mer du Nord'], hint: 'Au cœur du bassin méditerranéen !' }
    ]
  },

  qa: {
    en: [
      { sub: '🇶🇦 Qatar', minGrade: 'kg', q: '🇶🇦 What is the capital city of Qatar?', ans: 'Doha', opts: ['Doha', 'Al Wakrah', 'Al Khor', 'Dukhan'], hint: 'Famous for the Corniche and Museum of Islamic Art!' },
      { sub: '🇶🇦 Qatar', minGrade: 'g1', q: '🦌 What is the national animal of Qatar?', ans: 'Arabian Oryx', opts: ['Arabian Oryx', 'Polar Bear', 'Kangaroo', 'Penguin'], hint: 'A graceful white desert antelope (Al-Maha)!' },
      { sub: '🇶🇦 Qatar', minGrade: 'g2', q: '🎉 On which date does Qatar celebrate National Day?', ans: 'December 18', opts: ['December 18', 'January 1', 'July 4', 'May 1'], hint: 'Every year in December!' },
      { sub: '🇶🇦 Qatar', minGrade: 'g2', q: '🏛️ Which famous traditional market is in the heart of Doha?', ans: 'Souq Waqif', opts: ['Souq Waqif', 'Times Square', 'Grand Bazaar', 'Covent Garden'], hint: 'Full of heritage, spices, and falcons!' }
    ],
    ar: [
      { sub: '🇶🇦 قطر', minGrade: 'kg', q: '🇶🇦 ما هي عاصمة دولة قطر؟', ans: 'الدوحة', opts: ['الدوحة', 'الوكرة', 'الخور', 'دخان'], hint: 'تشتهر بالكورنيش ومتحف الفن الإسلامي!' },
      { sub: '🇶🇦 قطر', minGrade: 'g1', q: '🦌 ما هو الحيوان الوطني لدولة قطر؟', ans: 'المها العربي', opts: ['المها العربي', 'الدب القطبي', 'الكنغر', 'البطريق'], hint: 'يُعرف بجماله في الصحراء!' },
      { sub: '🇶🇦 قطر', minGrade: 'g2', q: '🎉 في أي يوم تحتفل دولة قطر باليوم الوطني؟', ans: '18 ديسمبر', opts: ['18 ديسمبر', '1 يناير', '4 يوليو', '1 مايو'], hint: 'في شهر ديسمبر من كل عام!' },
      { sub: '🇶🇦 قطر', minGrade: 'g2', q: '🏛️ ما اسم السوق التراثي الشهير في قلب الدوحة؟', ans: 'سوق واقف', opts: ['سوق واقف', 'خان الخليلي', 'السوق الأخضر', 'برج إيفل'], hint: 'سوق جميل يضم التراث والصقور!' }
    ],
    fr: [
      { sub: '🇶🇦 Qatar', minGrade: 'kg', q: '🇶🇦 Quelle est la capitale du Qatar ?', ans: 'Doha', opts: ['Doha', 'Al Khor', 'Al Wakrah', 'Lusail'], hint: 'Célèbre pour sa Corniche !' },
      { sub: '🇶🇦 Qatar', minGrade: 'g1', q: '🦌 Quel est l’animal national du Qatar ?', ans: 'L’Oryx d’Arabie', opts: ['L’Oryx d’Arabie', 'Le panda', 'Le kangourou', 'Le pingouin'], hint: 'Une antilope blanche du désert !' },
      { sub: '🇶🇦 Qatar', minGrade: 'g2', q: '🎉 Quel jour le Qatar célèbre-t-il sa fête nationale ?', ans: '18 décembre', opts: ['18 décembre', '14 juillet', '1er janvier', '1er mai'], hint: 'En décembre chaque année !' }
    ]
  },

  sa: {
    en: [
      { sub: '🇸🇦 Saudi Arabia', minGrade: 'kg', q: '🇸🇦 What is the capital city of Saudi Arabia?', ans: 'Riyadh', opts: ['Riyadh', 'Jeddah', 'Dammam', 'Abha'], hint: 'Located in the center of the Kingdom!' },
      { sub: '🇸🇦 Saudi Arabia', minGrade: 'g1', q: '🕋 Which two holiest cities of Islam are in Saudi Arabia?', ans: 'Makkah & Madinah', opts: ['Makkah & Madinah', 'Doha & Dubai', 'Cairo & Luxor', 'Tunis & Sfax'], hint: 'Home of the Kaaba and the Prophet’s Mosque!' },
      { sub: '🇸🇦 Saudi Arabia', minGrade: 'g2', q: '🌴 What is the official currency of Saudi Arabia?', ans: 'Saudi Riyal (SAR)', opts: ['Saudi Riyal (SAR)', 'Euro', 'Pound', 'Dollar'], hint: '1 Riyal = 100 Halalas!' },
      { sub: '🇸🇦 Saudi Arabia', minGrade: 'g3', q: '🏜️ What is the name of the vast desert in southern Saudi Arabia?', ans: 'Rub’ al Khali (Empty Quarter)', opts: ['Rub’ al Khali (Empty Quarter)', 'Gobi Desert', 'Atacama', 'Kalahari'], hint: 'The largest continuous sand desert in the world!' }
    ],
    ar: [
      { sub: '🇸🇦 السعودية', minGrade: 'kg', q: '🇸🇦 ما هي عاصمة المملكة العربية السعودية؟', ans: 'الرياض', opts: ['الرياض', 'جدة', 'الدمام', 'أبها'], hint: 'تقع في قلب المملكة!' },
      { sub: '🇸🇦 السعودية', minGrade: 'g1', q: '🕋 ما هما أطهر مدينتين في المملكة العربية السعودية؟', ans: 'مكة المكرمة والمدينة المنورة', opts: ['مكة المكرمة والمدينة المنورة', 'الدوحة ودبي', 'القاهرة والأقصر', 'تونس وصفاقس'], hint: 'فيهما الحرمان الشريفان!' },
      { sub: '🇸🇦 السعودية', minGrade: 'g2', q: '💰 ما هي العملة الرسمية للمملكة العربية السعودية؟', ans: 'الريال السعودي', opts: ['الريال السعودي', 'اليورو', 'الجنيه', 'الدولار'], hint: 'الريال = 100 هللة!' },
      { sub: '🇸🇦 السعودية', minGrade: 'g3', q: '🏜️ ما اسم الصحراء الرملية الكبرى في جنوب السعودية؟', ans: 'صحراء الربع الخالي', opts: ['صحراء الربع الخالي', 'صحراء جوبي', 'أتاكاما', 'كالاهاري'], hint: 'أكبر صحراء رملية متصلة في العالم!' }
    ],
    fr: [
      { sub: '🇸🇦 Arabie Saoudite', minGrade: 'kg', q: '🇸🇦 Quelle est la capitale de l’Arabie saoudite ?', ans: 'Riyad', opts: ['Riyad', 'Djeddah', 'Dammam', 'Taïf'], hint: 'Au centre du royaume !' },
      { sub: '🇸🇦 Arabie Saoudite', minGrade: 'g1', q: '🕋 Quelles sont les deux villes saintes situées en Arabie saoudite ?', ans: 'La Mecque et Médine', opts: ['La Mecque et Médine', 'Le Caire et Louxor', 'Doha et Dubaï', 'Tunis et Sfax'], hint: 'La Kaaba et la Mosquée du Prophète !' },
      { sub: '🇸🇦 Arabie Saoudite', minGrade: 'g2', q: '💰 Quelle est la monnaie de l’Arabie saoudite ?', ans: 'Le Riyal saoudien (SAR)', opts: ['Le Riyal saoudien (SAR)', 'L’Euro', 'La Livre', 'Le Dollar'], hint: '1 Riyal = 100 Halalas !' }
    ]
  },

  eg: {
    en: [
      { sub: '🇪🇬 Egypt', minGrade: 'kg', q: '🇪🇬 What is the capital city of Egypt?', ans: 'Cairo', opts: ['Cairo', 'Alexandria', 'Luxor', 'Aswan'], hint: 'Located near the Giza Pyramids!' },
      { sub: '🇪🇬 Egypt', minGrade: 'g1', q: '🌊 Which mighty river flows north through Egypt?', ans: 'The Nile River', opts: ['The Nile River', 'The Amazon', 'The Thames', 'The Danube'], hint: 'Known as the Gift of Egypt!' },
      { sub: '🇪🇬 Egypt', minGrade: 'g2', q: '🔺 Where are the Great Pyramids and the Sphinx located?', ans: 'Giza', opts: ['Giza', 'Sharm El-Sheikh', 'Port Said', 'Siwa'], hint: 'Right next to Cairo!' },
      { sub: '🇪🇬 Egypt', minGrade: 'g3', q: '🚢 Which famous canal in Egypt connects the Mediterranean and Red Seas?', ans: 'Suez Canal', opts: ['Suez Canal', 'Panama Canal', 'Erie Canal', 'Kiel Canal'], hint: 'A vital waterway for ships worldwide!' }
    ],
    ar: [
      { sub: '🇪🇬 مصر', minGrade: 'kg', q: '🇪🇬 ما هي عاصمة جمهورية مصر العربية؟', ans: 'القاهرة', opts: ['القاهرة', 'الإسكندرية', 'الأقصر', 'أسوان'], hint: 'مدينة الألف مئذنة!' },
      { sub: '🇪🇬 مصر', minGrade: 'g1', q: '🌊 ما اسم النهر العظيم الذي يمر في مصر من الجنوب للشمال؟', ans: 'نهر النيل', opts: ['نهر النيل', 'نهر الأمازون', 'نهر التايمز', 'نهر السين'], hint: 'مصر هبة النيل!' },
      { sub: '🇪🇬 مصر', minGrade: 'g2', q: '🔺 أين تقع الأهرامات الثلاثة وتمثال أبو الهول؟', ans: 'الجيزة', opts: ['الجيزة', 'أسوان', 'بورسعيد', 'سيوة'], hint: 'قرب القاهرة!' },
      { sub: '🇪🇬 مصر', minGrade: 'g3', q: '🚢 ما اسم القناة المصرية الشهيرة التي تربط البحر المتوسط بالبحر الأحمر؟', ans: 'قناة السويس', opts: ['قناة السويس', 'قناة بنما', 'مضيق جبل طارق', 'نهر دجلة'], hint: 'ممر ملاحي عالمي شهير في مصر!' }
    ],
    fr: [
      { sub: '🇪🇬 Égypte', minGrade: 'kg', q: '🇪🇬 Quelle est la capitale de l’Égypte ?', ans: 'Le Caire', opts: ['Le Caire', 'Alexandrie', 'Louxor', 'Assouan'], hint: 'Près des pyramides de Gizeh !' },
      { sub: '🇪🇬 Égypte', minGrade: 'g1', q: '🌊 Quel grand fleuve traverse l’Égypte ?', ans: 'Le Nil', opts: ['Le Nil', 'La Seine', 'L’Amazone', 'La Loire'], hint: 'L’Égypte est un don du Nil !' },
      { sub: '🇪🇬 Égypte', minGrade: 'g2', q: '🔺 Où se trouvent les Grandes Pyramides et le Sphinx ?', ans: 'À Gizeh', opts: ['À Gizeh', 'À Assouan', 'À Port-Saïd', 'À Siwa'], hint: 'Juste à côté du Caire !' }
    ]
  },

  ma: {
    en: [
      { sub: '🇲🇦 Morocco', minGrade: 'kg', q: '🇲🇦 What is the capital city of Morocco?', ans: 'Rabat', opts: ['Rabat', 'Casablanca', 'Marrakech', 'Fes'], hint: 'A coastal city on the Atlantic Ocean!' },
      { sub: '🇲🇦 Morocco', minGrade: 'g2', q: '🏔️ What is the famous mountain range stretching across Morocco?', ans: 'Atlas Mountains', opts: ['Atlas Mountains', 'Alps', 'Andes', 'Rockies'], hint: 'Home of Mount Toubkal!' },
      { sub: '🇲🇦 Morocco', minGrade: 'g3', q: '📚 Which city in Morocco is home to Al-Qarawiyyin, the world’s oldest university?', ans: 'Fes', opts: ['Fes', 'Tangier', 'Agadir', 'Oujda'], hint: 'Founded by Fatima al-Fihri!' }
    ],
    ar: [
      { sub: '🇲🇦 المغرب', minGrade: 'kg', q: '🇲🇦 ما هي عاصمة المملكة المغربية؟', ans: 'الرباط', opts: ['الرباط', 'الدار البيضاء', 'مراكش', 'فاس'], hint: 'تطل على المحيط الأطلسي!' },
      { sub: '🇲🇦 المغرب', minGrade: 'g2', q: '🏔️ ما اسم سلسلة الجبال الشهيرة التي تمتد في المغرب؟', ans: 'جبال الأطلس', opts: ['جبال الأطلس', 'جبال الألب', 'جبال الأنديز', 'جبال الهيمالايا'], hint: 'تضم قمة توبقال!' },
      { sub: '🇲🇦 المغرب', minGrade: 'g3', q: '📚 في أي مدينة مغربية توجد جامعة القرويين، أقدم جامعة في العالم؟', ans: 'فاس', opts: ['فاس', 'طنجة', 'أكادير', 'وجدة'], hint: 'أسستها فاطمة الفهرية!' }
    ],
    fr: [
      { sub: '🇲🇦 Maroc', minGrade: 'kg', q: '🇲🇦 Quelle est la capitale du Maroc ?', ans: 'Rabat', opts: ['Rabat', 'Casablanca', 'Marrakech', 'Fès'], hint: 'Au bord de l’océan Atlantique !' },
      { sub: '🇲🇦 Maroc', minGrade: 'g2', q: '🏔️ Quelle grande chaîne de montagnes traverse le Maroc ?', ans: 'Les montagnes de l’Atlas', opts: ['Les montagnes de l’Atlas', 'Les Alpes', 'Les Pyrénées', 'Les Andes'], hint: 'Avec le mont Toubkal !' },
      { sub: '🇲🇦 Maroc', minGrade: 'g3', q: '📚 Dans quelle ville marocaine se trouve l’université Al Quaraouiyine ?', ans: 'Fès', opts: ['Fès', 'Tanger', 'Agadir', 'Oujda'], hint: 'La plus ancienne université au monde !' }
    ]
  },

  dz: {
    en: [
      { sub: '🇩🇿 Algeria', minGrade: 'kg', q: '🇩🇿 What is the capital city of Algeria?', ans: 'Algiers', opts: ['Algiers', 'Oran', 'Constantine', 'Annaba'], hint: 'Known as El-Bahdja (Algiers the White)!' },
      { sub: '🇩🇿 Algeria', minGrade: 'g2', q: '🌍 Algeria is the largest country by area on which continent?', ans: 'Africa', opts: ['Africa', 'Europe', 'Asia', 'South America'], hint: 'Over 2.3 million square kilometers!' },
      { sub: '🇩🇿 Algeria', minGrade: 'g3', q: '🌉 Which Algerian city is famous as the "City of Bridges"?', ans: 'Constantine', opts: ['Constantine', 'Oran', 'Tlemcen', 'Biskra'], hint: 'Built atop dramatic rocky gorges!' }
    ],
    ar: [
      { sub: '🇩🇿 الجزائر', minGrade: 'kg', q: '🇩🇿 ما هي عاصمة الجمهورية الجزائرية؟', ans: 'الجزائر العاصمة', opts: ['الجزائر العاصمة', 'وهران', 'قسنطينة', 'عنابة'], hint: 'تُعرف بالجزائر البيضاء والبهجة!' },
      { sub: '🇩🇿 الجزائر', minGrade: 'g2', q: '🌍 الجزائر هي أكبر دولة من حيث المساحة في قارة...', ans: 'أفريقيا', opts: ['أفريقيا', 'أوروبا', 'آسيا', 'أمريكا الجنوبية'], hint: 'مساحتها تفوق 2.3 مليون كيلومتر مربع!' },
      { sub: '🇩🇿 الجزائر', minGrade: 'g3', q: '🌉 أي مدينة جزائرية تُعرف بمدينة الجسور المعلّقة؟', ans: 'قسنطينة', opts: ['قسنطينة', 'وهران', 'تلمسان', 'بسكرة'], hint: 'مدينة العلم والتاريخ في الشرق الجزائري!' }
    ],
    fr: [
      { sub: '🇩🇿 Algérie', minGrade: 'kg', q: '🇩🇿 Quelle est la capitale de l’Algérie ?', ans: 'Alger', opts: ['Alger', 'Oran', 'Constantine', 'Annaba'], hint: 'Surnommée Alger la Blanche !' },
      { sub: '🇩🇿 Algérie', minGrade: 'g2', q: '🌍 L’Algérie est le plus grand pays de quel continent ?', ans: 'L’Afrique', opts: ['L’Afrique', 'L’Europe', 'L’Asie', 'L’Amérique'], hint: 'Plus de 2,3 millions de km² !' },
      { sub: '🇩🇿 Algérie', minGrade: 'g3', q: '🌉 Quelle ville algérienne est surnommée la « ville des ponts suspendus » ?', ans: 'Constantine', opts: ['Constantine', 'Oran', 'Tlemcen', 'Béjaïa'], hint: 'Célèbre pour ses grands ponts !' }
    ]
  },

  fr: {
    en: [
      { sub: '🇫🇷 France', minGrade: 'kg', q: '🇫🇷 Which river flows right through Paris?', ans: 'The Seine', opts: ['The Seine', 'The Nile', 'The Thames', 'The Rhine'], hint: 'You can see the Eiffel Tower from its banks!' },
      { sub: '🇫🇷 France', minGrade: 'g2', q: '🏔️ What is the highest mountain in France and the Alps?', ans: 'Mont Blanc', opts: ['Mont Blanc', 'Mount Fuji', 'Everest', 'Kilimanjaro'], hint: 'It means "White Mountain"!' },
      { sub: '🇫🇷 France', minGrade: 'g3', q: '💰 How many cents (centimes) make 1 Euro (€1)?', ans: '100 cents', opts: ['100 cents', '10 cents', '50 cents', '1000 cents'], hint: '1 € = 100 centimes!' }
    ],
    ar: [
      { sub: '🇫🇷 فرنسا', minGrade: 'kg', q: '🇫🇷 ما اسم النهر الذي يمر في قلب باريس؟', ans: 'نهر السين', opts: ['نهر السين', 'نهر النيل', 'نهر التايمز', 'نهر دجلة'], hint: 'يمر قرب برج إيفل!' },
      { sub: '🇫🇷 فرنسا', minGrade: 'g2', q: '🏔️ ما هي أعلى قمة جبلية في فرنسا وجبال الألب؟', ans: 'مون بلان', opts: ['مون بلان', 'إيفرست', 'فوجي', 'أطلس'], hint: 'معناها الجبل الأبيض!' },
      { sub: '🇫🇷 فرنسا', minGrade: 'g3', q: '💰 كم سنتاً يوجد في اليورو الواحد (1€)؟', ans: '100 سنت', opts: ['100 سنت', '10 سنتات', '50 سنتاً', '1000 سنت'], hint: '1 يورو = 100 سنتيم!' }
    ],
    fr: [
      { sub: '🇫🇷 France', minGrade: 'kg', q: '🇫🇷 Quel fleuve traverse la ville de Paris ?', ans: 'La Seine', opts: ['La Seine', 'La Loire', 'Le Rhône', 'Le Nil'], hint: 'Elle passe au pied de la tour Eiffel !' },
      { sub: '🇫🇷 France', minGrade: 'g2', q: '🏔️ Quel est le plus haut sommet de France ?', ans: 'Le Mont Blanc', opts: ['Le Mont Blanc', 'L’Everest', 'Le Mont Fuji', 'Le Vésuve'], hint: 'Dans les Alpes, à 4 808 mètres !' },
      { sub: '🇫🇷 France', minGrade: 'g3', q: '💰 Combien de centimes font 1 Euro (1 €) ?', ans: '100 centimes', opts: ['100 centimes', '10 centimes', '50 centimes', '1000 centimes'], hint: '1 € = 100 centimes !' }
    ]
  },

  uk: {
    en: [
      { sub: '🇬🇧 UK', minGrade: 'kg', q: '🇬🇧 Which river flows through London past Big Ben?', ans: 'River Thames', opts: ['River Thames', 'River Seine', 'River Nile', 'Amazon River'], hint: 'Tower Bridge crosses over it!' },
      { sub: '🇬🇧 UK', minGrade: 'g3', q: '💰 How many pence (p) make 1 British Pound (£1)?', ans: '100 pence', opts: ['100 pence', '10 pence', '50 pence', '1000 pence'], hint: '£1 = 100p!' },
      { sub: '🇬🇧 UK', minGrade: 'g2', q: '🗺️ How many countries make up the United Kingdom?', ans: '4 (England, Scotland, Wales, N. Ireland)', opts: ['4 (England, Scotland, Wales, N. Ireland)', '2', '6', '10'], hint: 'Four nations united together!' }
    ],
    ar: [
      { sub: '🇬🇧 بريطانيا', minGrade: 'kg', q: '🇬🇧 ما اسم النهر الذي يمر في لندن بجانب ساعة بيغ بن؟', ans: 'نهر التايمز', opts: ['نهر التايمز', 'نهر السين', 'نهر النيل', 'نهر الفرات'], hint: 'يمر تحت جسر البرج الشهير!' },
      { sub: '🇬🇧 بريطانيا', minGrade: 'g3', q: '💰 كم بنساً يساوي الجنيه الإسترليني الواحد (£1)؟', ans: '100 بنس', opts: ['100 بنس', '10 بنسات', '50 بنساً', '1000 بنس'], hint: 'الجنيه = 100 بنس!' },
      { sub: '🇬🇧 بريطانيا', minGrade: 'g1', q: '🗺️ ما هي عاصمة المملكة المتحدة؟', ans: 'لندن', opts: ['لندن', 'باريس', 'روما', 'دبلن'], hint: 'مدينة ساعة بيغ بن!' }
    ],
    fr: [
      { sub: '🇬🇧 Royaume-Uni', minGrade: 'kg', q: '🇬🇧 Quel fleuve traverse Londres près de Big Ben ?', ans: 'La Tamise', opts: ['La Tamise', 'La Seine', 'Le Nil', 'Le Rhin'], hint: 'En anglais : River Thames !' },
      { sub: '🇬🇧 Royaume-Uni', minGrade: 'g3', q: '💰 Combien de pence font 1 Livre sterling (1 £) ?', ans: '100 pence', opts: ['100 pence', '10 pence', '50 pence', '1000 pence'], hint: '1 £ = 100p !' },
      { sub: '🇬🇧 Royaume-Uni', minGrade: 'g2', q: '🗺️ Combien de nations composent le Royaume-Uni ?', ans: '4 nations', opts: ['4 nations', '2 nations', '6 nations', '8 nations'], hint: 'Angleterre, Écosse, Pays de Galles et Irlande du Nord !' }
    ]
  },

  us: {
    en: [
      { sub: '🇺🇸 USA', minGrade: 'g2', q: '🇺🇸 How many states are in the United States of America?', ans: '50 states', opts: ['50 states', '13 states', '25 states', '100 states'], hint: 'Count the stars on the US flag!' },
      { sub: '🇺🇸 USA', minGrade: 'kg', q: '🏛️ What is the capital city of the United States?', ans: 'Washington, D.C.', opts: ['Washington, D.C.', 'New York', 'Los Angeles', 'Chicago'], hint: 'Home of the White House!' },
      { sub: '🇺🇸 USA', minGrade: 'g3', q: '💰 How many cents make 1 US Dollar ($1)?', ans: '100 cents', opts: ['100 cents', '25 cents', '50 cents', '1000 cents'], hint: '4 quarters = 100 cents = $1!' }
    ],
    ar: [
      { sub: '🇺🇸 أمريكا', minGrade: 'g2', q: '🇺🇸 كم عدد الولايات في الولايات المتحدة الأمريكية؟', ans: '50 ولاية', opts: ['50 ولاية', '13 ولاية', '25 ولاية', '100 ولاية'], hint: 'بعدد النجوم على العلم الأمريكي!' },
      { sub: '🇺🇸 أمريكا', minGrade: 'kg', q: '🏛️ ما هي عاصمة الولايات المتحدة الأمريكية؟', ans: 'واشنطن العاصمة', opts: ['واشنطن العاصمة', 'نيويورك', 'لوس أنجلوس', 'شيكاغو'], hint: 'فيها البيت الأبيض!' },
      { sub: '🇺🇸 أمريكا', minGrade: 'g3', q: '💰 كم سنتاً يساوي الدولار الأمريكي الواحد ($1)؟', ans: '100 سنت', opts: ['100 سنت', '25 سنتاً', '50 سنتاً', '1000 سنت'], hint: '1 دولار = 100 سنت!' }
    ],
    fr: [
      { sub: '🇺🇸 États-Unis', minGrade: 'g2', q: '🇺🇸 Combien d’États comptent les États-Unis ?', ans: '50 États', opts: ['50 États', '13 États', '25 États', '100 États'], hint: 'Autant que d’étoiles sur le drapeau !' },
      { sub: '🇺🇸 États-Unis', minGrade: 'kg', q: '🏛️ Quelle est la capitale des États-Unis ?', ans: 'Washington, D.C.', opts: ['Washington, D.C.', 'New York', 'Miami', 'Chicago'], hint: 'La ville de la Maison-Blanche !' },
      { sub: '🇺🇸 États-Unis', minGrade: 'g3', q: '💰 Combien de cents font 1 Dollar américain (1 $) ?', ans: '100 cents', opts: ['100 cents', '25 cents', '50 cents', '1000 cents'], hint: '4 quarters = 100 cents !' }
    ]
  }
};
