/* Official 9 Pedagogical School Systems × 7 Individual Grade Levels (KG + Grades 1–6) for Kids Brain Quest v6.0.0 */
/* Schools: tn (Tunisian), qa (Qatari), sa (Saudi), eg (Egyptian), ma (Moroccan), dz (Algerian), fr (French), uk (British), us (American) */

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
    pedagogyNote: 'Tunisian Ministry of Education primary syllabus (التحضيري to السنة السادسة/السيزيام). Grade 1: add/sub ≤20, coins ≤50 millimes (NO 1 DT, NO ×/÷). Grade 2: add/sub ≤50, gentle ×2/×3/×5, coins <500 millimes (NO 1 DT). Grade 3: 1 DT = 1000 millimes introduced, ×2-9 & intro ÷. Grade 4+: fractions & Dinars.',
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
      kg: { pmMax: 10, mul: null, div: false, frac: false, pv: 'none', clock: 'hour',    moneyTier: 'tnd_kg',  ooo: false, pct: false },
      g1: { pmMax: 20, mul: null, div: false, frac: false, pv: 'tens', clock: 'half',    moneyTier: 'tnd_g1',  ooo: false, pct: false },
      g2: { pmMax: 50, mul: [2,3,5], mulMaxB: 5, div: false, frac: false, pv: 'tens', clock: 'quarter', moneyTier: 'tnd_g2', ooo: false, pct: false },
      g3: { pmMax: 100, mul: [2,3,4,5,6,7,8,9], mulMaxB: 9, div: true, divMax: 5, frac: false, pv: 'hundreds', clock: 'five', moneyTier: 'tnd_g3', ooo: false, pct: false },
      g4: { pmMax: 200, mul: [2,3,4,5,6,7,8,9,10], mulMaxB: 10, div: true, divMax: 9, frac: 'basic', pv: 'hundreds', clock: 'five', moneyTier: 'tnd_g4', ooo: false, pct: false },
      g5: { pmMax: 300, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 10, div: true, divMax: 10, frac: 'mid', pv: 'hundreds', clock: 'h24', moneyTier: 'tnd_g5', ooo: true, pct: false },
      g6: { pmMax: 500, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'tnd_g6', ooo: true, pct: true }
    }
  },

  qa: {
    id: 'qa', flag: '🇶🇦', defaultCurr: 'QAR',
    name: { en: 'Qatari', ar: 'القطري', fr: 'Qatari' },
    fullName: { en: 'Qatari Official Curriculum', ar: 'المنهج القطري الرسمي', fr: 'Programme Officiel Qatari' },
    pedagogyNote: 'Qatar Ministry of Education syllabus (الروضة to الصف السادس). Grade 1: add/sub ≤20, tens/ones, NO ×/÷. Grade 2: add/sub ≤50, simple 1/2 & 1/4, NO ×/÷. Grade 3: × & ÷ start (Unit 1), fractions. Grade 4-6: full 12×12, order of operations, percentages.',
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
      g3: { pmMax: 100, mul: [2,3,4,5,6,7,8,9,10], mulMaxB: 9, div: true, divMax: 9, frac: 'basic', pv: 'hundreds', clock: 'five', moneyTier: 'std_g3', ooo: false, pct: false },
      g4: { pmMax: 200, mul: [2,3,4,5,6,7,8,9,10,12], mulMaxB: 10, div: true, divMax: 10, frac: 'mid', pv: 'hundreds', clock: 'five', moneyTier: 'std_g4', ooo: false, pct: false },
      g5: { pmMax: 300, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g5', ooo: true, pct: false },
      g6: { pmMax: 500, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g6', ooo: true, pct: true }
    }
  },

  sa: {
    id: 'sa', flag: '🇸🇦', defaultCurr: 'SAR',
    name: { en: 'Saudi', ar: 'السعودي', fr: 'Saoudien' },
    fullName: { en: 'Saudi Official Curriculum', ar: 'المنهج السعودي الرسمي', fr: 'Programme Officiel Saoudien' },
    pedagogyNote: 'Saudi Ministry of Education syllabus (الأول إلى السادس الابتدائي, Saudi Riyal SAR). Grade 1: add/sub ≤20, no ×/÷. Grade 2: add/sub ≤50, simple halves/quarters, no ×/÷. Grade 3: × & ÷ introduced. Grade 4-6: fractions, order of operations, percentages.',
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
      g3: { pmMax: 100, mul: [2,3,4,5,6,7,8,9,10], mulMaxB: 9, div: true, divMax: 9, frac: 'basic', pv: 'hundreds', clock: 'five', moneyTier: 'std_g3', ooo: false, pct: false },
      g4: { pmMax: 200, mul: [2,3,4,5,6,7,8,9,10,12], mulMaxB: 10, div: true, divMax: 10, frac: 'mid', pv: 'hundreds', clock: 'five', moneyTier: 'std_g4', ooo: false, pct: false },
      g5: { pmMax: 300, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g5', ooo: true, pct: false },
      g6: { pmMax: 500, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g6', ooo: true, pct: true }
    }
  },

  eg: {
    id: 'eg', flag: '🇪🇬', defaultCurr: 'EGP',
    name: { en: 'Egyptian', ar: 'المصري', fr: 'Égyptien' },
    fullName: { en: 'Egyptian Education 2.0', ar: 'المنهج المصري الرسمي', fr: 'Programme Officiel Égyptien' },
    pedagogyNote: 'Egyptian Ministry of Education (Education 2.0) syllabus (KG to Primary 6, EGP). Grade 1: add/sub ≤20, no ×/÷. Grade 2: add/sub ≤50, tens/ones & 1/2, no ×/÷. Grade 3: × & ÷ start, fractions. Grade 4-6: multi-digit ops, order of ops, percentages.',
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
      g3: { pmMax: 100, mul: [2,3,4,5,6,7,8,9,10], mulMaxB: 9, div: true, divMax: 9, frac: 'basic', pv: 'hundreds', clock: 'five', moneyTier: 'std_g3', ooo: false, pct: false },
      g4: { pmMax: 200, mul: [2,3,4,5,6,7,8,9,10,12], mulMaxB: 10, div: true, divMax: 10, frac: 'mid', pv: 'hundreds', clock: 'five', moneyTier: 'std_g4', ooo: true, pct: false },
      g5: { pmMax: 300, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g5', ooo: true, pct: false },
      g6: { pmMax: 500, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g6', ooo: true, pct: true }
    }
  },

  ma: {
    id: 'ma', flag: '🇲🇦', defaultCurr: 'MAD',
    name: { en: 'Moroccan', ar: 'المغربي', fr: 'Marocain' },
    fullName: { en: 'Moroccan Official Curriculum', ar: 'المنهج المغربي الرسمي', fr: 'Programme Officiel Marocain' },
    pedagogyNote: 'Moroccan Ministry of National Education syllabus (التعليم الأولي to المستوى السادس ابتدائي, Moroccan Dirham MAD). Grade 1: add/sub ≤20, no ×/÷. Grade 2: add/sub ≤50, gentle ×2/×3/×5. Grade 3: ×2-9 & intro ÷. Grade 4-6: fractions, order of ops, percentages.',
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
      g2: { pmMax: 50, mul: [2,3,5], mulMaxB: 5, div: false, frac: false, pv: 'tens', clock: 'quarter', moneyTier: 'std_g2', ooo: false, pct: false },
      g3: { pmMax: 100, mul: [2,3,4,5,6,7,8,9], mulMaxB: 9, div: true, divMax: 6, frac: 'halves', pv: 'hundreds', clock: 'five', moneyTier: 'std_g3', ooo: false, pct: false },
      g4: { pmMax: 200, mul: [2,3,4,5,6,7,8,9,10], mulMaxB: 10, div: true, divMax: 9, frac: 'mid', pv: 'hundreds', clock: 'five', moneyTier: 'std_g4', ooo: false, pct: false },
      g5: { pmMax: 300, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 10, div: true, divMax: 10, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g5', ooo: true, pct: false },
      g6: { pmMax: 500, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g6', ooo: true, pct: true }
    }
  },

  dz: {
    id: 'dz', flag: '🇩🇿', defaultCurr: 'DZD',
    name: { en: 'Algerian', ar: 'الجزائري', fr: 'Algérien' },
    fullName: { en: 'Algerian Official Curriculum', ar: 'المنهج الجزائري الرسمي', fr: 'Programme Officiel Algérien' },
    pedagogyNote: 'Algerian Ministry of National Education syllabus (التحضيري, 1AP–5AP, 1AM, Algerian Dinar DZD). Grade 1: add/sub ≤20, no ×/÷. Grade 2: add/sub ≤50, gentle ×2/×3/×5. Grade 3: × & intro ÷. Grade 4-5 & 1AM: fractions, order of ops, percentages.',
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
      g3: { pmMax: 100, mul: [2,3,4,5,6,7,8,9], mulMaxB: 9, div: true, divMax: 6, frac: false, pv: 'hundreds', clock: 'five', moneyTier: 'std_g3', ooo: false, pct: false },
      g4: { pmMax: 200, mul: [2,3,4,5,6,7,8,9,10], mulMaxB: 10, div: true, divMax: 9, frac: 'basic', pv: 'hundreds', clock: 'five', moneyTier: 'std_g4', ooo: false, pct: false },
      g5: { pmMax: 300, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 10, div: true, divMax: 10, frac: 'mid', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g5', ooo: true, pct: false },
      g6: { pmMax: 500, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g6', ooo: true, pct: true }
    }
  },

  fr: {
    id: 'fr', flag: '🇫🇷', defaultCurr: 'EUR',
    name: { en: 'French', ar: 'الفرنسي', fr: 'Français' },
    fullName: { en: 'French Éducation Nationale', ar: 'المنهج الفرنسي الرسمي', fr: 'Éducation Nationale (France)' },
    pedagogyNote: 'French Éducation Nationale syllabus (Maternelle GS, Cycle 2 CP/CE1/CE2, Cycle 3 CM1/CM2/6ème, Euros €). CP: add/sub ≤20, no ×/÷/fractions. CE1: add/sub ≤50, tables 2-5. CE2: tables 2-9 & intro ÷. CM1: fractions introduced. CM2 & 6ème: order of ops, 24h clock, percentages.',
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
      g2: { pmMax: 50, mul: [2,3,4,5], mulMaxB: 6, div: false, frac: false, pv: 'tens', clock: 'quarter', moneyTier: 'std_g2', ooo: false, pct: false },
      g3: { pmMax: 100, mul: [2,3,4,5,6,7,8,9], mulMaxB: 9, div: true, divMax: 6, frac: false, pv: 'hundreds', clock: 'five', moneyTier: 'std_g3', ooo: false, pct: false },
      g4: { pmMax: 200, mul: [2,3,4,5,6,7,8,9,10], mulMaxB: 10, div: true, divMax: 9, frac: 'basic', pv: 'hundreds', clock: 'five', moneyTier: 'std_g4', ooo: false, pct: false },
      g5: { pmMax: 300, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 10, div: true, divMax: 10, frac: 'mid', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g5', ooo: true, pct: false },
      g6: { pmMax: 500, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g6', ooo: true, pct: true }
    }
  },

  uk: {
    id: 'uk', flag: '🇬🇧', defaultCurr: 'GBP',
    name: { en: 'British (UK)', ar: 'البريطاني', fr: 'Britannique' },
    fullName: { en: 'UK National Curriculum', ar: 'المنهج البريطاني (UK)', fr: 'UK National Curriculum' },
    pedagogyNote: 'UK National Curriculum (Reception EYFS, KS1 Year 1-2, KS2 Year 3-6, Pounds £). Year 1: add/sub ≤20, simple halves, no ×/÷. Year 2: ×2/×5/×10, halves/quarters. Year 3: ×3/×4/×8 & ÷. Year 4: full 12×12 MTC standard! Year 5-6: fractions, order of ops, percentages.',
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
      g2: { pmMax: 50, mul: [2,5,10], mulMaxB: 6, div: false, frac: 'halves', pv: 'tens', clock: 'quarter', moneyTier: 'std_g2', ooo: false, pct: false },
      g3: { pmMax: 100, mul: [2,3,4,5,8,10], mulMaxB: 10, div: true, divMax: 8, frac: 'basic', pv: 'hundreds', clock: 'five', moneyTier: 'std_g3', ooo: false, pct: false },
      g4: { pmMax: 200, mul: [2,3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divMax: 12, frac: 'mid', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g4', ooo: false, pct: false },
      g5: { pmMax: 300, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g5', ooo: true, pct: true },
      g6: { pmMax: 500, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g6', ooo: true, pct: true }
    }
  },

  us: {
    id: 'us', flag: '🇺🇸', defaultCurr: 'USD',
    name: { en: 'American (US)', ar: 'الأمريكي', fr: 'Américain' },
    fullName: { en: 'US Common Core K–6', ar: 'المنهج الأمريكي (US)', fr: 'US Common Core K–6' },
    pedagogyNote: 'US Common Core K-6 syllabus (Kindergarten through Grade 6, Dollars $). Grade 1: add/sub ≤20, no ×/÷. Grade 2: add/sub ≤50, tens/ones, simple halves/quarters, no ×/÷. Grade 3: × & ÷ up to 10×10, fractions. Grade 4-6: multi-digit, order of ops, percentages.',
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
      g3: { pmMax: 100, mul: [2,3,4,5,6,7,8,9,10], mulMaxB: 10, div: true, divMax: 10, frac: 'basic', pv: 'hundreds', clock: 'five', moneyTier: 'std_g3', ooo: false, pct: false },
      g4: { pmMax: 200, mul: [2,3,4,5,6,7,8,9,10,12], mulMaxB: 12, div: true, divMax: 12, frac: 'mid', pv: 'hundreds', clock: 'five', moneyTier: 'std_g4', ooo: false, pct: false },
      g5: { pmMax: 300, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g5', ooo: true, pct: false },
      g6: { pmMax: 500, mul: [3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divMax: 12, frac: 'adv', pv: 'hundreds', clock: 'h24', moneyTier: 'std_g6', ooo: true, pct: true }
    }
  }
};

/* Helper: Human-readable syllabus badge summarizing exact active grade rules (EN / AR / FR) */
window.describeGradeRule = function(schoolId, gradeKey, lang) {
  const sch = window.SCHOOL_SYSTEMS[schoolId] || window.SCHOOL_SYSTEMS.qa;
  const r = (sch.rules && sch.rules[gradeKey]) || sch.rules.g1;
  const parts = [];
  if (lang === 'ar') {
    parts.push(`جمع وطرح ≤ ${r.pmMax}`);
    if (r.mul) parts.push(`ضرب (×${Math.max(...r.mul)})`); else parts.push('بدون ضرب');
    if (r.div) parts.push('قسمة');
    if (r.frac) parts.push('كسور');
    if (r.moneyTier === 'tnd_kg') parts.push('مليمات ≤ 10 مليم');
    else if (r.moneyTier === 'tnd_g1') parts.push('مليمات ≤ 50 مليم (بدون دينار)');
    else if (r.moneyTier === 'tnd_g2') parts.push('مليمات < 500 مليم (بدون دينار)');
    else if (r.moneyTier && r.moneyTier.startsWith('tnd_')) parts.push('دينار ومليم (1 د.ت = 1000 مليم)');
    return `📘 برنامج ${sch.grades[gradeKey].ar}: ${parts.join(' · ')}`;
  }
  if (lang === 'fr') {
    parts.push(`+/− ≤ ${r.pmMax}`);
    if (r.mul) parts.push(`tables jusqu’à ×${Math.max(...r.mul)}`); else parts.push('sans ×/÷');
    if (r.div) parts.push('division');
    if (r.frac) parts.push('fractions');
    if (r.moneyTier === 'tnd_kg') parts.push('millimes ≤ 10');
    else if (r.moneyTier === 'tnd_g1') parts.push('millimes ≤ 50 (sans DT)');
    else if (r.moneyTier === 'tnd_g2') parts.push('millimes < 500 (sans DT)');
    else if (r.moneyTier && r.moneyTier.startsWith('tnd_')) parts.push('Dinars & Millimes');
    return `📘 Programme ${sch.grades[gradeKey].fr} : ${parts.join(' · ')}`;
  }
  parts.push(`+/− ≤ ${r.pmMax}`);
  if (r.mul) parts.push(`× up to ${Math.max(...r.mul)}`); else parts.push('no ×/÷');
  if (r.div) parts.push('division');
  if (r.frac) parts.push('fractions');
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
