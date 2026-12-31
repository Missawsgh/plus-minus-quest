/* Kids Brain Quest v7.0.0 — Official Trimester-Based Pedagogical Curriculum Engine
 * Splits every grade (KG – Grade 6) across all 9 official school pedagogies into
 * Trimester 1 (T1), Trimester 2 (T2), and Trimester 3 (T3) (+ Full Year) with:
 *   1. Authentic progressive math, multiplication, division, fractions, clock & money rules (T1 <= T2 <= T3 == Full Year)
 *   2. Dedicated playable Trimester Classes tailored to each pedagogy (EN / AR / FR)
 *   3. Trimester-specific mandatory subjects & Islamic section progression
 */
(function () {
  'use strict';

  window.TRIMESTER_ORDER = ['all', 't1', 't2', 't3'];

  /* Official localized term names & calendar months for all 9 pedagogical systems */
  window.SCHOOL_TERM_LABELS = {
    tn: {
      systemNote: { en: '3 Official Trimesters (Sep–Jun)', ar: '3 ثلاثيات رسمية (سبتمبر – جوان)', fr: '3 Trimestres officiels (Sept–Juin)' },
      all: { short: { en: 'Full Year', ar: 'السنة كاملة', fr: 'Année' }, name: { en: 'Full School Year', ar: 'السنة الدراسية كاملة', fr: 'Année scolaire complète' }, icon: '📅' },
      t1:  { short: { en: 'T1', ar: 'الثلاثي 1', fr: 'Trim. 1' }, name: { en: 'Trimester 1 (Sep–Dec)', ar: 'الثلاثي الأول (سبتمبر–ديسمبر)', fr: 'Trimestre 1 (Sept–Déc)' }, icon: '🍂' },
      t2:  { short: { en: 'T2', ar: 'الثلاثي 2', fr: 'Trim. 2' }, name: { en: 'Trimester 2 (Jan–Mar)', ar: 'الثلاثي الثاني (جانفي–مارس)', fr: 'Trimestre 2 (Jan–Mars)' }, icon: '❄️' },
      t3:  { short: { en: 'T3', ar: 'الثلاثي 3', fr: 'Trim. 3' }, name: { en: 'Trimester 3 (Apr–Jun)', ar: 'الثلاثي الثالث (أفريل–جوان)', fr: 'Trimestre 3 (Avr–Juin)' }, icon: '🌸' }
    },
    dz: {
      systemNote: { en: '3 Official Trimesters (Sep–Jun)', ar: '3 فصول رسمية (سبتمبر – جوان)', fr: '3 Trimestres officiels (Sept–Juin)' },
      all: { short: { en: 'Full Year', ar: 'السنة كاملة', fr: 'Année' }, name: { en: 'Full School Year', ar: 'السنة الدراسية كاملة', fr: 'Année scolaire complète' }, icon: '📅' },
      t1:  { short: { en: 'T1', ar: 'الفصل 1', fr: 'Trim. 1' }, name: { en: 'Trimester 1 (Sep–Dec)', ar: 'الفصل الأول (سبتمبر–ديسمبر)', fr: 'Trimestre 1 (Sept–Déc)' }, icon: '🍂' },
      t2:  { short: { en: 'T2', ar: 'الفصل 2', fr: 'Trim. 2' }, name: { en: 'Trimester 2 (Jan–Mar)', ar: 'الفصل الثاني (جانفي–مارس)', fr: 'Trimestre 2 (Jan–Mars)' }, icon: '❄️' },
      t3:  { short: { en: 'T3', ar: 'الفصل 3', fr: 'Trim. 3' }, name: { en: 'Trimester 3 (Apr–Jun)', ar: 'الفصل الثالث (أفريل–جوان)', fr: 'Trimestre 3 (Avr–Juin)' }, icon: '🌸' }
    },
    sa: {
      systemNote: { en: '3 Official Academic Terms (Aug–Jun)', ar: '3 فصول دراسية رسمية', fr: '3 Trimestres officiels' },
      all: { short: { en: 'Full Year', ar: 'العام كاملاً', fr: 'Année' }, name: { en: 'Full Academic Year', ar: 'العام الدراسي كاملاً', fr: 'Année scolaire complète' }, icon: '📅' },
      t1:  { short: { en: 'Term 1', ar: 'الفصل 1', fr: 'Trim. 1' }, name: { en: 'Term 1 (Foundations)', ar: 'الفصل الدراسي الأول', fr: 'Trimestre 1 (Bases)' }, icon: '🍂' },
      t2:  { short: { en: 'Term 2', ar: 'الفصل 2', fr: 'Trim. 2' }, name: { en: 'Term 2 (Core Skills)', ar: 'الفصل الدراسي الثاني', fr: 'Trimestre 2 (Consolidation)' }, icon: '❄️' },
      t3:  { short: { en: 'Term 3', ar: 'الفصل 3', fr: 'Trim. 3' }, name: { en: 'Term 3 (Mastery)', ar: 'الفصل الدراسي الثالث', fr: 'Trimestre 3 (Maîtrise)' }, icon: '🌸' }
    },
    fr: {
      systemNote: { en: '3 Official Trimesters (Éduscol)', ar: '3 ثلاثيات رسمية (فرنسا)', fr: '3 Trimestres officiels (Éduscol)' },
      all: { short: { en: 'Full Year', ar: 'السنة كاملة', fr: 'Année' }, name: { en: 'Full School Year', ar: 'السنة الدراسية كاملة', fr: 'Année scolaire complète' }, icon: '📅' },
      t1:  { short: { en: 'T1', ar: 'Trim. 1', fr: 'Trim. 1' }, name: { en: 'Trimestre 1 (Sep–Nov)', ar: 'الثلاثي 1 (سبتمبر–نوفمبر)', fr: 'Trimestre 1 (Sept–Nov)' }, icon: '🍂' },
      t2:  { short: { en: 'T2', ar: 'Trim. 2', fr: 'Trim. 2' }, name: { en: 'Trimestre 2 (Dec–Mar)', ar: 'الثلاثي 2 (ديسمبر–مارس)', fr: 'Trimestre 2 (Déc–Mars)' }, icon: '❄️' },
      t3:  { short: { en: 'T3', ar: 'Trim. 3', fr: 'Trim. 3' }, name: { en: 'Trimestre 3 (Apr–Jun)', ar: 'الثلاثي 3 (أفريل–جوان)', fr: 'Trimestre 3 (Avr–Juin)' }, icon: '🌸' }
    },
    uk: {
      systemNote: { en: '3 Official UK Terms (Autumn · Spring · Summer)', ar: '3 فصول بريطانية (خريف · ربيع · صيف)', fr: '3 Trimestres UK (Automne · Printemps · Été)' },
      all: { short: { en: 'Full Year', ar: 'السنة كاملة', fr: 'Année' }, name: { en: 'Full Academic Year', ar: 'السنة الدراسية كاملة', fr: 'Année complète' }, icon: '📅' },
      t1:  { short: { en: 'Autumn', ar: 'الخريف T1', fr: 'Automne' }, name: { en: 'Autumn Term (Sep–Dec)', ar: 'فصل الخريف (سبتمبر–ديسمبر)', fr: 'Trimestre d’Automne (Sept–Déc)' }, icon: '🍂' },
      t2:  { short: { en: 'Spring', ar: 'الربيع T2', fr: 'Printemps' }, name: { en: 'Spring Term (Jan–Mar)', ar: 'فصل الربيع (يناير–مارس)', fr: 'Trimestre de Printemps (Jan–Mars)' }, icon: '❄️' },
      t3:  { short: { en: 'Summer', ar: 'الصيف T3', fr: 'Été' }, name: { en: 'Summer Term (Apr–Jul)', ar: 'فصل الصيف (أبريل–يوليو)', fr: 'Trimestre d’Été (Avr–Juil)' }, icon: '☀️' }
    },
    us: {
      systemNote: { en: '3 Trimesters (Fall · Winter · Spring)', ar: '3 فترات (خريف · شتاء · ربيع)', fr: '3 Trimestres (Automne · Hiver · Printemps)' },
      all: { short: { en: 'Full Year', ar: 'السنة كاملة', fr: 'Année' }, name: { en: 'Full School Year', ar: 'السنة الدراسية كاملة', fr: 'Année complète' }, icon: '📅' },
      t1:  { short: { en: 'Fall T1', ar: 'الخريف 1', fr: 'Automne T1' }, name: { en: 'Trimester 1 · Fall (Sep–Nov)', ar: 'الفترة 1 · الخريف', fr: 'Trimestre 1 · Automne' }, icon: '🍂' },
      t2:  { short: { en: 'Winter T2', ar: 'الشتاء 2', fr: 'Hiver T2' }, name: { en: 'Trimester 2 · Winter (Dec–Feb)', ar: 'الفترة 2 · الشتاء', fr: 'Trimestre 2 · Hiver' }, icon: '❄️' },
      t3:  { short: { en: 'Spring T3', ar: 'الربيع 3', fr: 'Printemps T3' }, name: { en: 'Trimester 3 · Spring (Mar–Jun)', ar: 'الفترة 3 · الربيع', fr: 'Trimestre 3 · Printemps' }, icon: '🌸' }
    },
    qa: {
      systemNote: { en: '3 Progressive Term Blocks (QNCF Year)', ar: '3 فترات دراسية متدرجة (قطر)', fr: '3 Trimestres progressifs (Qatar QNCF)' },
      all: { short: { en: 'Full Year', ar: 'العام كاملاً', fr: 'Année' }, name: { en: 'Full Academic Year', ar: 'العام الدراسي كاملاً', fr: 'Année complète' }, icon: '📅' },
      t1:  { short: { en: 'T1', ar: 'الفترة 1', fr: 'Trim. 1' }, name: { en: 'Trimester 1 (Sep–Nov · Sem 1 Foundations)', ar: 'الفترة الأولى (سبتمبر–نوفمبر · أساسيات)', fr: 'Trimestre 1 (Sept–Nov · Bases)' }, icon: '🍂' },
      t2:  { short: { en: 'T2', ar: 'الفترة 2', fr: 'Trim. 2' }, name: { en: 'Trimester 2 (Dec–Feb · Core Units)', ar: 'الفترة الثانية (ديسمبر–فبراير · الوحدات الأساسية)', fr: 'Trimestre 2 (Déc–Fév · Consolidation)' }, icon: '❄️' },
      t3:  { short: { en: 'T3', ar: 'الفترة 3', fr: 'Trim. 3' }, name: { en: 'Trimester 3 (Mar–Jun · Sem 2 Mastery)', ar: 'الفترة الثالثة (مارس–يونيو · الإتقان)', fr: 'Trimestre 3 (Mars–Juin · Maîtrise)' }, icon: '🌸' }
    },
    eg: {
      systemNote: { en: '3 Progressive Term Blocks (Education 2.0)', ar: '3 فترات دراسية متدرجة (التعليم 2.0)', fr: '3 Trimestres progressifs (Éducation 2.0)' },
      all: { short: { en: 'Full Year', ar: 'العام كاملاً', fr: 'Année' }, name: { en: 'Full Academic Year', ar: 'العام الدراسي كاملاً', fr: 'Année complète' }, icon: '📅' },
      t1:  { short: { en: 'T1', ar: 'الفترة 1', fr: 'Trim. 1' }, name: { en: 'Trimester 1 (Oct–Dec · Term 1)', ar: 'الفترة الأولى (أكتوبر–ديسمبر · ترم 1)', fr: 'Trimestre 1 (Oct–Déc)' }, icon: '🍂' },
      t2:  { short: { en: 'T2', ar: 'الفترة 2', fr: 'Trim. 2' }, name: { en: 'Trimester 2 (Jan–Mar · Mid-Year Core)', ar: 'الفترة الثانية (يناير–مارس · متوسط العام)', fr: 'Trimestre 2 (Jan–Mars)' }, icon: '❄️' },
      t3:  { short: { en: 'T3', ar: 'الفترة 3', fr: 'Trim. 3' }, name: { en: 'Trimester 3 (Apr–May · Term 2 Finals)', ar: 'الفترة الثالثة (أبريل–مايو · إتقان ترم 2)', fr: 'Trimestre 3 (Avr–Mai)' }, icon: '🌸' }
    },
    ma: {
      systemNote: { en: '3 Progressive Trimesters (6 Units · 2 per Term)', ar: '3 ثلاثيات (6 وحدات · وحدتان لكل ثلاثي)', fr: '3 Trimestres (6 Unités · 2 par trimestre)' },
      all: { short: { en: 'Full Year', ar: 'السنة كاملة', fr: 'Année' }, name: { en: 'Full Year (Units 1–6)', ar: 'السنة كاملة (الوحدات 1–6)', fr: 'Année complète (Unités 1–6)' }, icon: '📅' },
      t1:  { short: { en: 'T1 (U1–2)', ar: 'الثلاثي 1', fr: 'Trim. 1' }, name: { en: 'Trimester 1 (Units 1–2)', ar: 'الثلاثي الأول (الوحدتان 1 و 2)', fr: 'Trimestre 1 (Unités 1–2)' }, icon: '🍂' },
      t2:  { short: { en: 'T2 (U3–4)', ar: 'الثلاثي 2', fr: 'Trim. 2' }, name: { en: 'Trimester 2 (Units 3–4)', ar: 'الثلاثي الثاني (الوحدتان 3 و 4)', fr: 'Trimestre 2 (Unités 3–4)' }, icon: '❄️' },
      t3:  { short: { en: 'T3 (U5–6)', ar: 'الثلاثي 3', fr: 'Trim. 3' }, name: { en: 'Trimester 3 (Units 5–6)', ar: 'الثلاثي الثالث (الوحدتان 5 و 6)', fr: 'Trimestre 3 (Unités 5–6)' }, icon: '🌸' }
    }
  };

  window.getTermMeta = function (schoolId, trimester, lang) {
    const L = (lang === 'ar' || lang === 'fr') ? lang : 'en';
    const tri = ['all', 't1', 't2', 't3'].includes(trimester) ? trimester : 'all';
    const tbl = window.SCHOOL_TERM_LABELS[schoolId] || window.SCHOOL_TERM_LABELS.qa;
    const item = tbl[tri] || tbl.all;
    return {
      key: tri,
      icon: item.icon,
      short: item.short[L] || item.short.en,
      name: item.name[L] || item.name.en,
      systemNote: (tbl.systemNote && (tbl.systemNote[L] || tbl.systemNote.en)) || ''
    };
  };

  /* Explicit per-school pedagogical Trimester Overrides (exact ministry pacing for T1 & T2; T3 achieves full grade mastery) */
  const TRIMESTER_RULE_OVERRIDES = {
    tn: {
      kg: {
        t1: { pmMax: 5,  clock: 'hour', moneyTier: 'tnd_kg' },
        t2: { pmMax: 8,  clock: 'hour', moneyTier: 'tnd_kg' }
      },
      g1: {
        t1: { pmMax: 9,  pv: 'none', clock: 'hour', moneyTier: 'tnd_kg' },
        t2: { pmMax: 15, pv: 'tens', clock: 'half', moneyTier: 'tnd_g1' }
      },
      g2: {
        t1: { pmMax: 30, mul: null,      mulMaxB: null, clock: 'half',    moneyTier: 'tnd_g1' },
        t2: { pmMax: 40, mul: [2, 3],    mulMaxB: 5,    clock: 'quarter', moneyTier: 'tnd_g2' }
      },
      g3: {
        t1: { pmMax: 70, mul: [2, 3, 4, 5],       mulMaxB: 6, div: false, divTables: null,   clock: 'quarter', moneyTier: 'tnd_g2' },
        t2: { pmMax: 85, mul: [2, 3, 4, 5, 6, 7], mulMaxB: 8, div: true,  divTables: [2, 3], divMax: 5, clock: 'five', moneyTier: 'tnd_g3' }
      },
      g4: {
        t1: { pmMax: 140, mul: [2,3,4,5,6,7,8,9], mulMaxB: 9, div: true, divTables: [2,3,4,5,6], divMax: 7, frac: false,    moneyTier: 'tnd_g3' },
        t2: { pmMax: 175, mul: [2,3,4,5,6,7,8,9,10], mulMaxB: 10, div: true, divTables: [2,3,4,5,6,7,8], divMax: 8, frac: 'halves', moneyTier: 'tnd_g4' }
      },
      g5: {
        t1: { pmMax: 230, frac: 'basic', clock: 'five', ooo: false, pct: false, moneyTier: 'tnd_g4' },
        t2: { pmMax: 270, frac: 'mid',   clock: 'h24',  ooo: true,  pct: false, moneyTier: 'tnd_g5' }
      },
      g6: {
        t1: { pmMax: 380, frac: 'mid', ooo: true, pct: false, moneyTier: 'tnd_g5' },
        t2: { pmMax: 450, frac: 'adv', ooo: true, pct: true,  moneyTier: 'tnd_g6' }
      }
    },
    fr: {
      kg: {
        t1: { pmMax: 5, clock: 'hour' },
        t2: { pmMax: 8, clock: 'hour' }
      },
      g1: {
        t1: { pmMax: 10, pv: 'none', clock: 'hour', moneyTier: 'std_kg' },
        t2: { pmMax: 15, pv: 'tens', clock: 'half', moneyTier: 'std_g1' }
      },
      g2: {
        t1: { pmMax: 30, mul: null,         mulMaxB: null, frac: false,    clock: 'half',    moneyTier: 'std_g1' },
        t2: { pmMax: 40, mul: [2, 3, 5],    mulMaxB: 5,    frac: false,    clock: 'quarter', moneyTier: 'std_g2' }
      },
      g3: {
        t1: { pmMax: 70, mul: [2,3,4,5,6],     mulMaxB: 7, div: false, divTables: null,     frac: 'halves', clock: 'quarter' },
        t2: { pmMax: 85, mul: [2,3,4,5,6,7,8], mulMaxB: 8, div: true,  divTables: [2,3,4],  divMax: 6, frac: 'basic', clock: 'five' }
      },
      g4: {
        t1: { pmMax: 140, frac: 'basic' },
        t2: { pmMax: 175, frac: 'mid' }
      },
      g5: {
        t1: { pmMax: 240, frac: 'mid', clock: 'five', ooo: false },
        t2: { pmMax: 275, frac: 'adv', clock: 'h24',  ooo: true }
      },
      g6: {
        t1: { pmMax: 380, frac: 'adv', ooo: true, pct: false },
        t2: { pmMax: 450, frac: 'adv', ooo: true, pct: true }
      }
    },
    uk: {
      kg: {
        t1: { pmMax: 5, clock: 'hour' },
        t2: { pmMax: 8, clock: 'hour' }
      },
      g1: {
        t1: { pmMax: 10, pv: 'none', clock: 'hour', moneyTier: 'std_kg' },
        t2: { pmMax: 15, pv: 'tens', clock: 'half', moneyTier: 'std_g1' }
      },
      g2: {
        t1: { pmMax: 30, mul: null,      mulMaxB: null, div: false, divTables: null,     frac: false,    clock: 'half',    moneyTier: 'std_g1' },
        t2: { pmMax: 40, mul: [2,5,10],  mulMaxB: 5,    div: true,  divTables: [2,5,10], divMax: 5, frac: false, clock: 'quarter', moneyTier: 'std_g2' }
      },
      g3: {
        t1: { pmMax: 70, mul: [2,3,5,10],     mulMaxB: 8,  div: true, divTables: [2,3,5,10],     divMax: 8,  frac: 'halves', clock: 'quarter' },
        t2: { pmMax: 85, mul: [2,3,4,5,8,10], mulMaxB: 10, div: true, divTables: [2,3,4,5,8,10], divMax: 10, frac: 'basic',  clock: 'five' }
      },
      g4: {
        t1: { pmMax: 140, mul: [2,3,4,5,6,7,8,9,10], mulMaxB: 10, div: true, divTables: [2,3,4,5,6,7,8,9,10], divMax: 10, frac: 'basic', clock: 'five' },
        t2: { pmMax: 175, mul: [2,3,4,5,6,7,8,9,10,11,12], mulMaxB: 12, div: true, divTables: [2,3,4,5,6,7,8,9,10,11,12], divMax: 12, frac: 'mid', clock: 'h24' }
      },
      g5: {
        t1: { pmMax: 240, frac: 'mid', pct: false },
        t2: { pmMax: 275, frac: 'adv', pct: false }
      },
      g6: {
        t1: { pmMax: 380, frac: 'adv', ooo: false, pct: true },
        t2: { pmMax: 450, frac: 'adv', ooo: true,  pct: true }
      }
    },
    dz: {
      kg: { t1: { pmMax: 5 }, t2: { pmMax: 8 } },
      g1: { t1: { pmMax: 10, pv: 'none', clock: 'hour' }, t2: { pmMax: 15, pv: 'tens', clock: 'half' } },
      g2: { t1: { pmMax: 30, mul: null, mulMaxB: null, clock: 'half' }, t2: { pmMax: 40, mul: [2, 3], mulMaxB: 5, clock: 'quarter' } },
      g3: { t1: { pmMax: 70, mul: [2,3,4,5], mulMaxB: 6, div: false, frac: false, clock: 'quarter' }, t2: { pmMax: 85, mul: [2,3,4,5,6,7], mulMaxB: 8, div: false, frac: false, clock: 'five' } },
      g4: { t1: { pmMax: 140, mul: [2,3,4,5,6,7,8,9], mulMaxB: 9, div: false, divTables: null, frac: false }, t2: { pmMax: 175, mul: [2,3,4,5,6,7,8,9,10], mulMaxB: 10, div: true, divTables: [2,3,4,5,6], divMax: 7, frac: 'halves' } },
      g5: { t1: { pmMax: 240, frac: 'basic', clock: 'five', ooo: false, pct: false }, t2: { pmMax: 275, frac: 'mid', clock: 'h24', ooo: true, pct: false } },
      g6: { t1: { pmMax: 380, frac: 'mid', ooo: true, pct: true }, t2: { pmMax: 450, frac: 'adv', ooo: true, pct: true } }
    },
    ma: {
      kg: { t1: { pmMax: 5 }, t2: { pmMax: 8 } },
      g1: { t1: { pmMax: 10, pv: 'none', clock: 'hour' }, t2: { pmMax: 15, pv: 'tens', clock: 'half' } },
      g2: { t1: { pmMax: 30, mul: null, mulMaxB: null, clock: 'half' }, t2: { pmMax: 40, mul: [2, 3], mulMaxB: 5, clock: 'quarter' } },
      g3: { t1: { pmMax: 70, mul: [2,3,4,5,6], mulMaxB: 7, div: false, divTables: null, frac: false, clock: 'quarter' }, t2: { pmMax: 85, mul: [2,3,4,5,6,7,8,9], mulMaxB: 9, div: true, divTables: [2,3,4,5], divMax: 5, frac: false, clock: 'five' } },
      g4: { t1: { pmMax: 140, frac: 'basic' }, t2: { pmMax: 175, frac: 'mid' } },
      g5: { t1: { pmMax: 240, frac: 'mid', clock: 'five', ooo: false }, t2: { pmMax: 275, frac: 'adv', clock: 'h24', ooo: true } },
      g6: { t1: { pmMax: 380, frac: 'adv', ooo: true, pct: false }, t2: { pmMax: 450, frac: 'adv', ooo: true, pct: true } }
    },
    eg: {
      kg: { t1: { pmMax: 5 }, t2: { pmMax: 8 } },
      g1: { t1: { pmMax: 10, pv: 'none', clock: 'hour' }, t2: { pmMax: 15, pv: 'tens', clock: 'half' } },
      g2: { t1: { pmMax: 30, frac: false, clock: 'half' }, t2: { pmMax: 40, frac: false, clock: 'quarter' } },
      g3: { t1: { pmMax: 70, mul: [2,3,4,5], mulMaxB: 7, div: false, divTables: null, frac: false, clock: 'quarter' }, t2: { pmMax: 85, mul: [2,3,4,5,6,7,8,9], mulMaxB: 9, div: true, divTables: [2,3,4,5,6], divMax: 7, frac: 'halves', clock: 'five' } },
      g4: { t1: { pmMax: 140, frac: 'basic', ooo: false }, t2: { pmMax: 175, frac: 'mid', ooo: true } },
      g5: { t1: { pmMax: 240, frac: 'mid', clock: 'five', ooo: true }, t2: { pmMax: 275, frac: 'adv', clock: 'h24', ooo: true } },
      g6: { t1: { pmMax: 380, frac: 'adv', ooo: true, pct: false }, t2: { pmMax: 450, frac: 'adv', ooo: true, pct: true } }
    }
  };

  /* Default progressive T1 / T2 rule builder for QA, SA, US (and any grade without an override) */
  function buildDefaultTrimesterRule(base, gradeKey, tri) {
    if (tri === 'all' || tri === 't3') return { ...base };
    const r = { ...base };
    if (gradeKey === 'kg') {
      r.pmMax = tri === 't1' ? 5 : 8;
      return r;
    }
    if (gradeKey === 'g1') {
      r.pmMax = tri === 't1' ? 10 : 15;
      if (tri === 't1') { r.pv = 'none'; r.clock = 'hour'; r.moneyTier = 'std_kg'; }
      return r;
    }
    if (gradeKey === 'g2') {
      r.pmMax = tri === 't1' ? 30 : 40;
      if (tri === 't1') { r.frac = false; r.clock = 'half'; r.moneyTier = 'std_g1'; }
      else { r.frac = false; }
      return r;
    }
    if (gradeKey === 'g3') {
      if (tri === 't1') {
        r.pmMax = 70;
        r.mul = [2, 3, 4, 5];
        r.mulMaxB = 7;
        r.div = false;
        r.divTables = null;
        r.frac = false;
        r.clock = 'quarter';
      } else {
        r.pmMax = 85;
        r.mul = [2, 3, 4, 5, 6, 7, 8, 9];
        r.mulMaxB = 9;
        r.div = true;
        r.divTables = [2, 3, 4, 5, 6];
        r.divMax = 7;
        r.frac = 'halves';
      }
      return r;
    }
    if (gradeKey === 'g4') {
      r.pmMax = tri === 't1' ? 140 : 175;
      if (tri === 't1') r.frac = 'basic';
      return r;
    }
    if (gradeKey === 'g5') {
      r.pmMax = tri === 't1' ? 240 : 275;
      if (tri === 't1') { r.frac = 'mid'; r.clock = 'five'; r.ooo = false; r.pct = false; }
      return r;
    }
    if (gradeKey === 'g6') {
      r.pmMax = tri === 't1' ? 380 : 450;
      if (tri === 't1') { r.pct = false; }
      return r;
    }
    return r;
  }

  window.getTrimesterRule = function (schoolId, gradeKey, trimester) {
    const sch = (window.SCHOOL_SYSTEMS && window.SCHOOL_SYSTEMS[schoolId]) || window.SCHOOL_SYSTEMS.qa;
    const g = (sch.rules && sch.rules[gradeKey]) ? gradeKey : 'g1';
    const base = sch.rules[g];
    const tri = ['all', 't1', 't2', 't3'].includes(trimester) ? trimester : 'all';
    if (tri === 'all' || tri === 't3') return { ...base };
    const ov = TRIMESTER_RULE_OVERRIDES[sch.id] && TRIMESTER_RULE_OVERRIDES[sch.id][g] && TRIMESTER_RULE_OVERRIDES[sch.id][g][tri];
    if (ov) return { ...base, ...ov };
    return buildDefaultTrimesterRule(base, g, tri);
  };

  /* Trimester-specific Mandatory Subject Adjustments (reflecting when new subjects start mid-year in real curricula) */
  window.getTrimesterMandatorySubjects = function (schoolId, gradeKey, trimester) {
    const base = typeof window.getMandatorySubjects === 'function'
      ? [...window.getMandatorySubjects(schoolId, gradeKey)]
      : ['math', 'english', 'science', 'timemoney'];
    const tri = ['all', 't1', 't2', 't3'].includes(trimester) ? trimester : 'all';
    if (tri === 'all' || tri === 't3') return base;

    // Tunisia G2: French oral initiation begins in T2–T3 (T1 focuses on Arabic/Math/Science/Islamic)
    if (schoolId === 'tn' && gradeKey === 'g2' && tri === 't1') {
      return base.filter(s => s !== 'french');
    }
    // Tunisia G4: Tunisia Geography ('world') ramps up in T2–T3 after T1 language & math ramp-up
    if (schoolId === 'tn' && gradeKey === 'g4' && tri === 't1') {
      return base.filter(s => s !== 'world');
    }
    // Algeria G3: World History/Geography begins formally in T2–T3 alongside French/English start
    if (schoolId === 'dz' && gradeKey === 'g3' && tri === 't1') {
      return base.filter(s => s !== 'world');
    }
    // France G1 (CP): Early English awakening intensifies in T2–T3 after CP French reading basics in T1
    if (schoolId === 'fr' && gradeKey === 'g1' && tri === 't1') {
      return base.filter(s => s !== 'english');
    }
    return base;
  };

  window.getTrimesterOtherSubjects = function (schoolId, gradeKey, trimester) {
    const mand = new Set(window.getTrimesterMandatorySubjects(schoolId, gradeKey, trimester));
    const all = window.ALL_APP_SUBJECTS || ['math', 'islamic', 'english', 'arabic', 'french', 'science', 'world', 'logic', 'timemoney'];
    return all.filter(s => !mand.has(s));
  };

  /* Dedicated Playable Trimester Classes Generator — tailored to School × Grade × Trimester in EN / AR / FR */
  function buildMathClass(schoolId, gradeKey, tri, r, L) {
    const parts = [];
    if (L === 'ar') {
      parts.push(`جمع وطرح ≤ ${r.pmMax}`);
      if (r.pv === 'tens') parts.push('العشرات والآحاد');
      if (r.pv === 'hundreds') parts.push('المئات');
      if (r.mul) parts.push(`الضرب (${r.mul.length <= 4 ? r.mul.map(n => '×' + n).join('، ') : 'حتى ×' + Math.max(...r.mul)})`);
      if (r.div) parts.push('القسمة');
      if (r.frac) parts.push(r.frac === 'halves' ? 'النصف والربع' : 'الكسور');
      if (r.ooo) parts.push('ترتيب العمليات');
      if (r.pct) parts.push('النسبة المئوية %');
    } else if (L === 'fr') {
      parts.push(`+/− ≤ ${r.pmMax}`);
      if (r.pv === 'tens') parts.push('Dizaines/Unités');
      if (r.pv === 'hundreds') parts.push('Centaines');
      if (r.mul) parts.push(`Tables ${r.mul.length <= 4 ? r.mul.join('/') : 'jusqu’à ×' + Math.max(...r.mul)}`);
      if (r.div) parts.push('Division');
      if (r.frac) parts.push(r.frac === 'halves' ? 'Demis & quarts' : 'Fractions');
      if (r.ooo) parts.push('Priorités');
      if (r.pct) parts.push('Pourcentages %');
    } else {
      parts.push(`Add/Sub ≤ ${r.pmMax}`);
      if (r.pv === 'tens') parts.push('Tens & Ones');
      if (r.pv === 'hundreds') parts.push('Hundreds');
      if (r.mul) parts.push(`Tables ${r.mul.length <= 4 ? r.mul.join('/') : 'up to ×' + Math.max(...r.mul)}`);
      if (r.div) parts.push('Division');
      if (r.frac) parts.push(r.frac === 'halves' ? '1/2 & 1/4' : 'Fractions');
      if (r.ooo) parts.push('Order of Ops');
      if (r.pct) parts.push('Percentages %');
    }

    const subFocus = (tri === 't1') ? 'plusminus' : (r.mul && tri === 't2' ? 'muldiv' : (r.frac || r.ooo || r.pct ? 'place' : 'mix'));
    const title = L === 'ar'
      ? (tri === 't1' ? 'الرياضيات · أساسيات العدد والحساب' : tri === 't2' ? 'الرياضيات · العمليات والتركيز' : 'الرياضيات · الإتقان والتطبيقات')
      : L === 'fr'
        ? (tri === 't1' ? 'Maths · Nombres & Bases' : tri === 't2' ? 'Maths · Calcul & Tables' : 'Maths · Maîtrise & Problèmes')
        : (tri === 't1' ? 'Math · Number Foundations' : tri === 't2' ? 'Math · Operations & Fluency' : 'Math · Mastery & Problem Solving');

    return { id: `math_${tri}`, subject: 'math', subFocus, icon: '🧮', title, topics: parts.join(' · ') };
  }

  function buildTimeMoneyClass(schoolId, gradeKey, tri, r, L) {
    const sch = (window.SCHOOL_SYSTEMS && window.SCHOOL_SYSTEMS[schoolId]) || window.SCHOOL_SYSTEMS.qa;
    const clockTxt = {
      hour:    { en: 'O’clock hours', ar: 'الساعة التامة', fr: 'Heures piles' },
      half:    { en: 'Hours & half-past', ar: 'الساعة والنصف', fr: 'Heures & demi-heures' },
      quarter: { en: 'Quarter past/to', ar: 'الربع وإلا ربع', fr: 'Quarts d’heure' },
      five:    { en: '5-min intervals', ar: 'كل 5 دقائق', fr: 'De 5 en 5 min' },
      h24:     { en: '24-hour time', ar: 'نظام 24 ساعة', fr: 'Format 24h' }
    }[r.clock || 'hour'][L];

    let moneyTxt = '';
    if (r.moneyTier === 'tnd_kg') moneyTxt = L === 'ar' ? 'مليمات ≤ 10 (بدون دينار)' : L === 'fr' ? 'Millimes ≤ 10 (sans DT)' : 'Millimes ≤ 10 (no DT)';
    else if (r.moneyTier === 'tnd_g1') moneyTxt = L === 'ar' ? 'مليمات ≤ 50 (بدون 1 د.ت)' : L === 'fr' ? 'Millimes ≤ 50 (sans 1 DT)' : 'Millimes ≤ 50 (no 1 DT)';
    else if (r.moneyTier === 'tnd_g2') moneyTxt = L === 'ar' ? 'مليمات < 500 (بدون 1 د.ت)' : L === 'fr' ? 'Millimes < 500 (sans 1 DT)' : 'Millimes < 500 (no 1 DT)';
    else if (r.moneyTier && r.moneyTier.startsWith('tnd_')) moneyTxt = L === 'ar' ? 'الدينار والمليم (1 د.ت = 1000 مليم)' : L === 'fr' ? 'Dinars & Millimes (1 DT = 1000 mil)' : 'Dinars & Millimes (1 DT = 1000 mil)';
    else moneyTxt = L === 'ar' ? `النقود (${sch.defaultCurr})` : L === 'fr' ? `Monnaie (${sch.defaultCurr})` : `Money (${sch.defaultCurr})`;

    const title = L === 'ar' ? 'الوقت والنقود والقياس' : L === 'fr' ? 'Heure, Monnaie & Mesures' : 'Time, Money & Measurement';
    return { id: `tm_${tri}`, subject: 'timemoney', icon: '🕐', title, topics: `${clockTxt} · ${moneyTxt}` };
  }

  function buildIslamicClass(schoolId, gradeKey, tri, L) {
    const map = {
      t1: {
        subFocus: 'aqidah',
        title: { en: 'Islamic · Aqidah, Quran & Wudu', ar: 'التربية الإسلامية · العقيدة والسور والوضوء', fr: 'Islam · Foi (Aqida), Coran & Wudu' },
        topics: {
          kg: { en: 'Allah the Creator · Bismillah · Short Surahs', ar: 'الله الخالق · البسملة · قصار السور', fr: 'Allah Créateur · Bismillah · Courtes sourates' },
          g1: { en: 'Pillars of Faith · Surah Al-Fatihah · Wudu basics', ar: 'أركان الإيمان · سورة الفاتحة · الوضوء', fr: 'Piliers de la Foi · Al-Fatiha · Wudu' },
          g2: { en: 'Pillars of Islam · Short Surahs · Cleanliness', ar: 'أركان الإسلام · قصار السور · الطهارة والوضوء', fr: 'Piliers de l’Islam · Sourates · Pureté' },
          g3: { en: 'Aqidah & Messengers · Quran facts · Wudu rules', ar: 'العقيدة والرسل · علوم القرآن · فروض الوضوء', fr: 'Aqida & Prophètes · Coran · Règles du Wudu' },
          g4: { en: '6 Articles of Faith · Makki/Madani Surahs · Tayammum', ar: 'أركان الإيمان الستة · السور المكية · التيمم', fr: '6 Piliers de la Foi · Coran · Tayammum' },
          g5: { en: 'Tawhid & Al-Asma al-Husna · Ayat al-Kursi', ar: 'التوحيد والأسماء الحسنى · آية الكرسي', fr: 'Tawhid & 99 Noms · Ayat al-Kursi' },
          g6: { en: 'Tawhid Mastery · 30 Juz & Quran Sciences', ar: 'إتقان العقيدة · أجزاء القرآن وأحكام الطهارة', fr: 'Maîtrise Aqida · 30 Juz & Sciences du Coran' }
        }
      },
      t2: {
        subFocus: 'pray',
        title: { en: 'Islamic · Prayer, Hadith & Daily Duas', ar: 'التربية الإسلامية · الصلاة والحديث والأدعية', fr: 'Islam · Prière, Hadith & Invocations' },
        topics: {
          kg: { en: 'Daily Duas (eating, sleeping) · Masjid · Smiling Hadith', ar: 'أدعية اليوم (الأكل والنوم) · المسجد · التبسم صدقة', fr: 'Invocations quotidiennes · Mosquée · Sourire' },
          g1: { en: '5 Daily Prayers · Morning/Evening Duas · Kindness Hadith', ar: 'الصلوات الخمس · أذكار الصباح · أحاديث الرحمة', fr: '5 Prières · Invocations · Hadiths de bonté' },
          g2: { en: 'How to Pray (Ruku & Sujud) · Duas · Honesty Hadith', ar: 'صفة الصلاة (الركوع والسجود) · الأدعية · حديث الصدق', fr: 'Comment prier (Ruku/Sujud) · Douas · Hadith' },
          g3: { en: 'Rak’ahs of 5 Prayers · Friday Prayer · Bukhari Hadiths', ar: 'عدد الركعات · صلاة الجمعة · أحاديث نبوية', fr: 'Rak’as des 5 prières · Jumu’a · Hadiths' },
          g4: { en: 'Prayer Conditions · Travel & Istikharah Duas · Seerah', ar: 'شروط الصلاة · دعاء السفر والاستخارة · أحاديث', fr: 'Conditions de prière · Istikhara · Hadiths' },
          g5: { en: 'Sujud as-Sahw & Tarawih · Authentic Hadith Collections', ar: 'سجود السهو والتراويح · الصحيحان (البخاري ومسلم)', fr: 'Sujud as-Sahw & Tarawih · Sahihayn' },
          g6: { en: 'Qasr & Fiqh of Prayer · Master Duas & Hadith Narrators', ar: 'صلاة المسافر وفقه الصلاة · سيد الاستغفار والصحابة', fr: 'Qasr & Fiqh de la prière · Grands Hadiths' }
        }
      },
      t3: {
        subFocus: 'manners',
        title: { en: 'Islamic · Ramadan, Umrah, Hajj & Manners', ar: 'التربية الإسلامية · الصيام والعمرة والحج والأخلاق', fr: 'Islam · Ramadan, Omra, Hajj & Morale' },
        topics: {
          kg: { en: 'Kaaba & Zamzam · Loving Parents · Ramadan Moon', ar: 'الكعبة وزمزم · بر الوالدين · هلال رمضان', fr: 'Kaaba & Zamzam · Respect des parents · Ramadan' },
          g1: { en: 'Ramadan Fasting & Iftar · Kaaba Tawaf · Good Manners', ar: 'رمضان والإفطار · الطواف بالكعبة · حسن الخلق', fr: 'Ramadan & Iftar · Tawaf · Bonnes manières' },
          g2: { en: 'Safa & Marwah · Eid al-Fitr & Adha · Sharing & Apology', ar: 'الصفا والمروة · عيدا الفطر والأضحى · الاعتذار والتعاون', fr: 'Safa & Marwa · Aïd · Partage & Politesse' },
          g3: { en: 'Umrah Steps & Ihram · Day of Arafah · Zakah & Charity', ar: 'خطوات العمرة والإحرام · يوم عرفة · الزكاة', fr: 'Étapes de l’Omra · Arafat · Zakat' },
          g4: { en: 'Miqat & Talbiyah · Mina & Muzdalifah · Suhoor & Fasting', ar: 'الميقات والتلبية · منى ومزدلفة · السحور والصيام', fr: 'Miqat & Talbiya · Mina & Muzdalifa · Jeûne' },
          g5: { en: 'Complete Umrah & Hajj Rituals · Zakat al-Fitr · Amanah', ar: 'مناسك العمرة والحج كاملة · زكاة الفطر والأمانة', fr: 'Rites complets Omra & Hajj · Zakat al-Fitr' },
          g6: { en: '3 Types of Hajj · Tawaf al-Ifadah · Islamic Ethics Mastery', ar: 'أنساك الحج الثلاثة · طواف الإفاضة · الأخلاق الإسلامية', fr: '3 Types de Hajj · Tawaf al-Ifada · Éthique' }
        }
      }
    };
    const cfg = map[tri] || map.t1;
    return {
      id: `islamic_${tri}`,
      subject: 'islamic',
      subFocus: cfg.subFocus,
      icon: '🕌',
      title: cfg.title[L],
      topics: (cfg.topics[gradeKey] || cfg.topics.g1)[L]
    };
  }

  function buildLanguageClass(sub, schoolId, gradeKey, tri, L) {
    const isAr = sub === 'arabic', isFr = sub === 'french';
    const icon = isAr ? '🇸🇦' : isFr ? '🇫🇷' : '📖';
    const schoolPrefix = (sub === 'arabic' && schoolId === 'sa')
      ? { en: 'Loghati (Arabic)', ar: 'لغتي (العربية)', fr: 'Loghati (Arabe)' }
      : (sub === 'english' && schoolId === 'eg')
        ? { en: 'Connect English', ar: 'الإنجليزية (Connect)', fr: 'Anglais (Connect)' }
        : (sub === 'english' && schoolId === 'us')
          ? { en: 'ELA (English)', ar: 'اللغة الإنجليزية (ELA)', fr: 'Anglais (ELA)' }
          : isAr ? { en: 'Arabic', ar: 'اللغة العربية', fr: 'Arabe' }
            : isFr ? { en: 'French', ar: 'اللغة الفرنسية', fr: 'Français' }
              : { en: 'English', ar: 'اللغة الإنجليزية', fr: 'Anglais' };

    const stage = (gradeKey === 'kg' || gradeKey === 'g1') ? 'early'
      : (gradeKey === 'g2' || gradeKey === 'g3') ? 'mid' : 'upper';

    const topicTable = {
      early: {
        t1: { en: 'Alphabet, phonics & starting sounds', ar: 'الحروف والأصوات وبدايات الكلمات', fr: 'Alphabet, sons & syllabes de base' },
        t2: { en: 'Core vocabulary, opposites & first words', ar: 'المفردات الأساسية والأضداد والكلمات', fr: 'Vocabulaire de base, contraires & mots' },
        t3: { en: 'Short sentences, spelling & mini-stories', ar: 'الجمل القصيرة والإملاء والقصص', fr: 'Courtes phrases, dictée & petits récits' }
      },
      mid: {
        t1: { en: 'Reading fluency, plurals & sentence structure', ar: 'القراءة والجمع وبناء الجملة', fr: 'Lecture fluide, pluriels & phrases' },
        t2: { en: 'Grammar basics, verbs & spelling patterns', ar: 'القواعد الأساسية والأفعال والإملاء', fr: 'Grammaire, conjugaison & orthographe' },
        t3: { en: 'Comprehension, synonyms & creative stories', ar: 'فهم المقروء والمرادفات والإنتاج الكتابي', fr: 'Compréhension, synonymes & récits' }
      },
      upper: {
        t1: { en: 'Syntax, parts of speech & rich vocabulary', ar: 'النحو والإعراب وتنمية الثروة اللغوية', fr: 'Grammaire avancée & vocabulaire riche' },
        t2: { en: 'Tenses, agreements, roots & morphology', ar: 'الأزمنة والصرف والهمزات والمشتقات', fr: 'Temps composés, accords & étymologie' },
        t3: { en: 'Figurative language, reading analysis & exam prep', ar: 'البلاغة وتحليل النصوص ومراجعة شاملة', fr: 'Figures de style, analyse & révision' }
      }
    };

    const phaseLbl = {
      t1: { en: 'Foundations', ar: 'التأسيس والقراءة', fr: 'Bases & Lecture' },
      t2: { en: 'Grammar & Usage', ar: 'القواعد والتراكيب', fr: 'Grammaire & Verbes' },
      t3: { en: 'Stories & Mastery', ar: 'الفهم والإتقان', fr: 'Récits & Maîtrise' }
    }[tri][L];

    return {
      id: `${sub}_${tri}`,
      subject: sub,
      icon,
      title: `${schoolPrefix[L]} · ${phaseLbl}`,
      topics: topicTable[stage][tri][L]
    };
  }

  function buildScienceClass(schoolId, gradeKey, tri, L) {
    const label = (schoolId === 'tn' || schoolId === 'ma')
      ? { en: 'Scientific Awakening', ar: schoolId === 'ma' ? 'النشاط العلمي' : 'الإيقاظ العلمي', fr: 'Éveil Scientifique' }
      : (schoolId === 'eg' && ['kg', 'g1', 'g2', 'g3'].includes(gradeKey))
        ? { en: 'Discover (Science)', ar: 'منهج اكتشف (العلوم)', fr: 'Découverte (Sciences)' }
        : (schoolId === 'fr' && ['kg', 'g1', 'g2', 'g3'].includes(gradeKey))
          ? { en: 'Questioning the World', ar: 'استكشاف العالم والعلوم', fr: 'Questionner le monde' }
          : { en: 'Science', ar: 'العلوم', fr: 'Sciences' };

    const stage = (gradeKey === 'kg' || gradeKey === 'g1') ? 'early'
      : (gradeKey === 'g2' || gradeKey === 'g3') ? 'mid' : 'upper';

    const topics = {
      early: {
        t1: { en: 'Five senses, body & healthy habits', ar: 'الحواس الخمس والجسم والنظافة', fr: 'Les 5 sens, corps humain & santé' },
        t2: { en: 'Animals, plants & living habitats', ar: 'الحيوانات والنباتات ومواطن العيش', fr: 'Animaux, plantes & habitats' },
        t3: { en: 'Weather, seasons, water & floating', ar: 'الطقس والفصول والماء والطفو', fr: 'Météo, saisons, eau & matières' }
      },
      mid: {
        t1: { en: 'Life cycles, food chains & ecosystems', ar: 'دورات الحياة والسلاسل الغذائية', fr: 'Cycles de vie & chaînes alimentaires' },
        t2: { en: 'States of matter, magnets & forces', ar: 'حالات المادة والمغناطيس والقوى', fr: 'États de la matière, aimants & forces' },
        t3: { en: 'Water cycle, light, sound & Solar System', ar: 'دورة الماء والضوء والصوت والفضاء', fr: 'Cycle de l’eau, lumière, son & espace' }
      },
      upper: {
        t1: { en: 'Cells, human body systems & photosynthesis', ar: 'الخلايا وأجهزة الجسم والبناء الضوئي', fr: 'Cellules, corps humain & photosynthèse' },
        t2: { en: 'Electricity circuits, energy & forces', ar: 'الدارات الكهربائية والطاقة والفيزياء', fr: 'Circuits électriques, énergie & forces' },
        t3: { en: 'Chemistry basics (H₂O, CO₂), Earth & astronomy', ar: 'مبادئ الكيمياء وعلوم الأرض والفلك', fr: 'Chimie (H₂O, CO₂), Terre & astronomie' }
      }
    };

    return {
      id: `science_${tri}`,
      subject: 'science',
      icon: '🔬',
      title: label[L],
      topics: topics[stage][tri][L]
    };
  }

  function buildWorldClass(schoolId, gradeKey, tri, L) {
    const sch = (window.SCHOOL_SYSTEMS && window.SCHOOL_SYSTEMS[schoolId]) || window.SCHOOL_SYSTEMS.qa;
    const countryName = sch.name[L] || sch.name.en;
    const topics = {
      t1: {
        en: `${countryName} heritage, flags & local landmarks`,
        ar: `تراث ورموز ومعالم المنهج ${countryName}`,
        fr: `Patrimoine, drapeaux & repères (${countryName})`
      },
      t2: {
        en: 'Maps, directions, rivers, deserts & capitals',
        ar: 'الخرائط والاتجاهات والأنهار والعواصم',
        fr: 'Cartes, directions, fleuves & capitales'
      },
      t3: {
        en: 'Continents, oceans, world history & civilizations',
        ar: 'القارات والمحيطات وتاريخ الحضارات',
        fr: 'Continents, océans & grandes civilisations'
      }
    };
    const title = L === 'ar' ? 'التاريخ والجغرافيا والعالم' : L === 'fr' ? 'Histoire, Géographie & Monde' : 'Geography, Heritage & World';
    return { id: `world_${tri}`, subject: 'world', icon: '🌍', title, topics: topics[tri][L] };
  }

  function buildLogicClass(schoolId, gradeKey, tri, L) {
    const title = L === 'ar' ? 'الحوسبة والمنطق والذكاء' : L === 'fr' ? 'Logique, Code & Réflexion' : 'Computing, Coding & Logic';
    const topics = {
      t1: { en: 'Patterns, shapes, odd-one-out & sequences', ar: 'الأنماط والأشكال والمختلف والمتتاليات', fr: 'Suites logiques, formes & intrus' },
      t2: { en: 'Riddles, analogies & algorithmic loops', ar: 'الألغاز والتشابه وحلقات التكرار البرمجية', fr: 'Devinettes, analogies & boucles de code' },
      t3: { en: 'Deduction, conditions (IF/ELSE) & binary code', ar: 'الاستنتاج والشروط البرمجية والنظام الثنائي', fr: 'Déduction, conditions (SI/SINON) & binaire' }
    };
    return { id: `logic_${tri}`, subject: 'logic', icon: '🧠', title, topics: topics[tri][L] };
  }

  window.getTrimesterClasses = function (schoolId, gradeKey, trimester, lang) {
    const L = (lang === 'ar' || lang === 'fr') ? lang : 'en';
    const tri = (trimester === 't1' || trimester === 't2' || trimester === 't3') ? trimester : 't1';
    const r = window.getTrimesterRule(schoolId, gradeKey, tri);
    const mand = window.getTrimesterMandatorySubjects(schoolId, gradeKey, tri);
    const classes = [];
    for (const sub of mand) {
      if (sub === 'math') classes.push(buildMathClass(schoolId, gradeKey, tri, r, L));
      else if (sub === 'timemoney') classes.push(buildTimeMoneyClass(schoolId, gradeKey, tri, r, L));
      else if (sub === 'islamic') classes.push(buildIslamicClass(schoolId, gradeKey, tri, L));
      else if (sub === 'arabic' || sub === 'french' || sub === 'english') classes.push(buildLanguageClass(sub, schoolId, gradeKey, tri, L));
      else if (sub === 'science') classes.push(buildScienceClass(schoolId, gradeKey, tri, L));
      else if (sub === 'world') classes.push(buildWorldClass(schoolId, gradeKey, tri, L));
      else if (sub === 'logic') classes.push(buildLogicClass(schoolId, gradeKey, tri, L));
    }
    return classes;
  };

  /* Human-readable Syllabus Badge for Home Card 1 including active Trimester! */
  window.describeTrimesterRule = function (schoolId, gradeKey, trimester, lang) {
    const sch = (window.SCHOOL_SYSTEMS && window.SCHOOL_SYSTEMS[schoolId]) || window.SCHOOL_SYSTEMS.qa;
    const g = (sch.rules && sch.rules[gradeKey]) ? gradeKey : 'g1';
    const tri = ['all', 't1', 't2', 't3'].includes(trimester) ? trimester : 'all';
    if (tri === 'all' && typeof window.describeGradeRule === 'function') {
      return window.describeGradeRule(schoolId, g, lang);
    }
    const r = window.getTrimesterRule(schoolId, g, tri);
    const tm = window.getTermMeta(schoolId, tri, lang);
    const parts = [];
    if (lang === 'ar') {
      parts.push(`جمع وطرح ≤ ${r.pmMax}`);
      if (r.mul) parts.push(`ضرب (${r.mul.length <= 4 ? r.mul.map(n => '×' + n).join('/') : '×' + Math.max(...r.mul)})`); else parts.push('بدون ضرب');
      if (r.div) parts.push('قسمة');
      if (r.frac) parts.push('كسور');
      if (r.pct) parts.push('نسبة %');
      if (r.moneyTier === 'tnd_kg') parts.push('مليمات ≤ 10');
      else if (r.moneyTier === 'tnd_g1') parts.push('مليمات ≤ 50 (بدون دينار)');
      else if (r.moneyTier === 'tnd_g2') parts.push('مليمات < 500 (بدون دينار)');
      else if (r.moneyTier && r.moneyTier.startsWith('tnd_')) parts.push('دينار ومليم');
      return `${tm.icon} ${sch.grades[g].ar} · ${tm.short}: ${parts.join(' · ')}`;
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
      return `${tm.icon} ${sch.grades[g].fr} · ${tm.short} : ${parts.join(' · ')}`;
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
    return `${tm.icon} ${sch.grades[g].en} · ${tm.short}: ${parts.join(' · ')}`;
  };

  /* Complete Trimester-Aware Course Verification Report (for Course Guide Dialog) */
  window.getTrimesterCourseReport = function (schoolId, gradeKey, trimester, lang) {
    const base = window.getSchoolCourseReport(schoolId, gradeKey, lang);
    const tri = ['all', 't1', 't2', 't3'].includes(trimester) ? trimester : 'all';
    const L = (lang === 'ar' || lang === 'fr') ? lang : 'en';
    const tm = window.getTermMeta(schoolId, tri, L);
    if (tri === 'all') {
      return {
        ...base,
        trimester: 'all',
        termMeta: tm,
        trimesterRoadmap: ['t1', 't2', 't3'].map(k => ({
          key: k,
          meta: window.getTermMeta(schoolId, k, L),
          summary: window.describeTrimesterRule(schoolId, gradeKey, k, L),
          classes: window.getTrimesterClasses(schoolId, gradeKey, k, L)
        }))
      };
    }

    const r = window.getTrimesterRule(schoolId, gradeKey, tri);
    const sch = (window.SCHOOL_SYSTEMS && window.SCHOOL_SYSTEMS[schoolId]) || window.SCHOOL_SYSTEMS.qa;
    const mulText = !r.mul
      ? (L === 'ar' ? 'بدون ضرب في هذا الثلاثي' : L === 'fr' ? 'Pas encore de multiplication ce trimestre' : 'No multiplication yet this trimester')
      : (L === 'ar' ? `جداول: ${r.mul.join('، ')} (حتى ×${r.mulMaxB || 9})` : L === 'fr' ? `Tables : ${r.mul.join(', ')} (jusqu’à ×${r.mulMaxB || 9})` : `Tables: ${r.mul.join(', ')} (up to ×${r.mulMaxB || 9})`);
    const divText = !r.div
      ? (L === 'ar' ? 'بدون قسمة' : L === 'fr' ? 'Pas encore de division' : 'No division yet')
      : (L === 'ar' ? `قسمة على ${(r.divTables || r.mul || []).join('، ')}` : L === 'fr' ? `Division par ${(r.divTables || r.mul || []).join(', ')}` : `Division by ${(r.divTables || r.mul || []).join(', ')}`);
    const fracMap = {
      false:  { en: 'No fractions yet', ar: 'بدون كسور', fr: 'Pas encore de fractions' },
      halves: { en: 'Simple fractions (1/2, 1/4, 3/4)', ar: 'كسور بسيطة (نصف، ربع)', fr: 'Fractions simples (1/2, 1/4, 3/4)' },
      basic:  { en: 'Unit & basic fractions', ar: 'الكسور الأساسية', fr: 'Fractions ≤ 1' },
      mid:    { en: 'Fractions & decimals', ar: 'الكسور والأعداد العشرية', fr: 'Fractions & décimaux' },
      adv:    { en: 'Advanced fractions & equivalents', ar: 'كسور متقدمة ومكافئة', fr: 'Fractions avancées' }
    };
    const clockMap = {
      hour:    { en: 'O’clock hours', ar: 'الساعة التامة', fr: 'Heures piles' },
      half:    { en: 'Hours & half-past', ar: 'الساعة والنصف', fr: 'Heures & demi-heures' },
      quarter: { en: 'Quarter past / to', ar: 'والربع وإلا ربع', fr: 'Quarts d’heure' },
      five:    { en: '5-minute intervals', ar: 'كل 5 دقائق', fr: 'De 5 en 5 minutes' },
      h24:     { en: '24-hour clock', ar: 'نظام 24 ساعة', fr: 'Format 24 heures' }
    };
    let moneyText = '';
    if (r.moneyTier === 'tnd_kg') moneyText = L === 'ar' ? 'قطع نقدية ≤ 10 مليم (بدون دينار)' : L === 'fr' ? 'Pièces ≤ 10 millimes (sans DT)' : 'Coins ≤ 10 millimes (no DT)';
    else if (r.moneyTier === 'tnd_g1') moneyText = L === 'ar' ? 'مليمات ≤ 50 مليم (بدون 1 د.ت)' : L === 'fr' ? 'Millimes ≤ 50 (sans 1 DT)' : 'Millimes ≤ 50 (no 1 DT)';
    else if (r.moneyTier === 'tnd_g2') moneyText = L === 'ar' ? 'مليمات < 500 مليم (بدون 1 د.ت)' : L === 'fr' ? 'Millimes < 500 (sans 1 DT)' : 'Millimes < 500 (no 1 DT)';
    else if (r.moneyTier && r.moneyTier.startsWith('tnd_')) moneyText = L === 'ar' ? 'الدينار والمليم (1 د.ت = 1000 مليم)' : L === 'fr' ? 'Dinars & Millimes (1 DT = 1000 mil)' : 'Dinars & Millimes (1 DT = 1000 mil)';
    else moneyText = L === 'ar' ? `حساب النقود (${sch.defaultCurr})` : L === 'fr' ? `Monnaie (${sch.defaultCurr})` : `Money (${sch.defaultCurr})`;

    const extras = [];
    if (r.pv === 'tens') extras.push(L === 'ar' ? 'العشرات والآحاد' : L === 'fr' ? 'Dizaines & Unités' : 'Tens & Ones');
    if (r.pv === 'hundreds') extras.push(L === 'ar' ? 'المئات' : L === 'fr' ? 'Centaines' : 'Hundreds');
    if (r.ooo) extras.push(L === 'ar' ? 'ترتيب العمليات' : L === 'fr' ? 'Priorités' : 'Order of Ops');
    if (r.pct) extras.push(L === 'ar' ? 'النسبة %' : L === 'fr' ? 'Pourcentages %' : 'Percentages %');

    return {
      ...base,
      trimester: tri,
      termMeta: tm,
      mandatorySubjects: window.getTrimesterMandatorySubjects(schoolId, gradeKey, tri),
      otherSubjects: window.getTrimesterOtherSubjects(schoolId, gradeKey, tri),
      mathRange: L === 'ar' ? `الجمع والطرح حتى ${r.pmMax}` : L === 'fr' ? `Additions & soustractions ≤ ${r.pmMax}` : `Add & Subtract ≤ ${r.pmMax}`,
      mulText,
      divText,
      fracText: (fracMap[r.frac || 'false'] || fracMap.false)[L],
      extrasText: extras.join(' · '),
      clockText: (clockMap[r.clock] || clockMap.hour)[L],
      moneyText,
      dedicatedClasses: window.getTrimesterClasses(schoolId, gradeKey, tri, L)
    };
  };
})();
