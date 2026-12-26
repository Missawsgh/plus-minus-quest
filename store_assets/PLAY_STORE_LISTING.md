# Google Play Store Launch Pack — Kids Brain Quest (`v6.1.0`)

## 1. Upload Package & Technical Specs
- **Release Bundle (Upload to Google Play Console):** `dist/PlusMinusQuest.aab` (also copied to root `PlusMinusQuest.aab`)
- **Direct Sideload APK (Samsung / Huawei / Testing):** `PlusMinusQuest.apk`
- **Application ID:** `com.kidsmath.plusminusquest`
- **Version:** `versionCode 10` · `versionName 6.1.0`
- **Target SDK:** Android 16 (`targetSdk 36`, `minSdk 24`)
- **Google Play Billing Library:** `9.2.1` (supported through August 31, 2028)
- **Permissions:** `VIBRATE`, `BILLING`, `INTERNET` (`AD_ID` explicitly removed for Families Policy!)

---

## 2. In-App Product Setup in Google Play Console (REQUIRED for Freemium!)
In Play Console → **Monetize with Play → Products → One-time products → Create one-time product**:
- **Product ID (MUST match exact string!):** `full_family_unlock`
- **Name:** `Full Family Unlock (All Grades & Modes)`
- **Description:** `One-time purchase to unlock Grades 3–6 across all 9 official school curricula, Exam Mode with Certificates, 2-Player Sibling Duel, Science, World, Robot Coding, unlimited kid profiles, and Custom Parent Bank. 100% ad-free forever.`
- **Suggested Price:** `$2.99 USD` (approx. `11 QAR` / `9.5 TND` / `11 SAR` — Google auto-converts locally!)
- **Status:** Activate the product before testing or submitting to review!

---

## 3. Privacy Policy URL (Free via GitHub Pages)
Enable GitHub Pages in repo `Missawsgh/plus-minus-quest` → **Settings → Pages → Source: `Deploy from a branch` → Branch: `main` → Folder: `/docs`**:
- **Live Privacy Policy URL:** `https://missawsgh.github.io/plus-minus-quest/privacy.html`

---

## 4. App Content & Designed for Families Checklist
- **Ads:** Select **"No, my app does not contain ads"**.
- **Target Audience:** Select **5 and under**, **6–8**, and **9–12** → **Join Designed for Families**.
- **App Category:** `Education` (Tags: Kids, Math, Islamic Education, School).
- **Parental Gate:** Already enforced on **Parent Hub tab**, **Full Family Unlock purchase/restore**, and **Share Certificate**!
- **Data Safety Form:**
  - Does your app collect or share any of the required user data types? → **No** (all child profiles, progress, and scores stay locally on the device; Google Play Billing handles payments directly; optional parent-configured BYOK Gemini API is strictly behind the Parental Gate).
- **Content Rating (IARC):** Answer No to violence/gambling/user-generated sharing/ads → receives **Everyone / PEGI 3**.

---

## 5. Store Listing Copy (Ready to Copy-Paste)

### 🇬🇧 English (`en-US`)
- **App Name (max 30 chars):** `Kids Brain Quest: School & Fun`
- **Short Description (max 80 chars):** `Ad-free KG–Grade 6 learning: 9 school curricula, Math, Islamic Studies & 3 langs`
- **Full Description:**
```
Kids Brain Quest is a joyful, 100% ad-free, offline-first educational game for children from Kindergarten through Grade 6 (ages 4–12) in English, Arabic (RTL), and French!

🏫 9 OFFICIAL SCHOOL CURRICULA × 7 INDIVIDUAL GRADES
Choose your child’s exact school system and individual class (KG, Grade 1, 2, 3, 4, 5, or 6) so every question strictly matches what they study at school:
• Tunisian (with authentic Millimes & Dinars progression!)
• Qatari, Saudi, Egyptian, Moroccan & Algerian
• French (CP–6ème), British (Year 1–6) & American (Common Core)

📚 9 EDUCATIONAL SUBJECTS
• Math: Addition, Subtraction, Missing Numbers, Comparisons, Times Tables, Division, Patterns, Place Value & Fractions — strictly aligned to each grade's syllabus!
• Islamic Studies: 8 sections (Quran, Hadith, Daily Duas, Aqidah, Wudu & Salah, Umrah, Hajj, Ramadan & Manners) + Step-by-Step Illustrated Guide with Arabic audio!
• English, Arabic & French: Vocabulary, Grammar, Letter-Tile Spelling & Mini-Stories
• Time & Money: Analog/24h clocks and local currencies (TND, QAR, SAR, EGP, MAD, DZD, USD, EUR, GBP)
• Science, World Geography & Robot Grid Coding

🎁 FREE TO START — FAIR ONE-TIME FAMILY UNLOCK
• Free forever: KG, Grade 1 & Grade 2 across all 9 school curricula, Math, Islamic Studies + Illustrated Guide, English, Arabic, French, Time & Money, Practice & Challenge modes, up to 2 kid profiles.
• Optional one-time Full Family Unlock (behind a Parent Math Gate — no subscriptions, no ads!): unlocks Grades 3–6, Exam Mode with printable Certificates, 2-Player Split-Screen Sibling Duel, Science, World, Robot Coding, unlimited kid profiles, Custom Parent Bank & optional BYOK Gemini AI Tutor.
```

### 🇸🇦 Arabic (`ar`)
- **اسم التطبيق (حتى 30 حرفاً):** `مغامرة العقل: تعليم الأطفال`
- **الوصف القصير (حتى 80 حرفاً):** `تطبيق تعليمي بدون إعلانات من التحضيري للسنة 6: 9 مناهج رسمية، رياضيات وإسلامية`
- **الوصف الكامل:**
```
مغامرة العقل للأطفال هو تطبيق تعليمي ممتع، خالٍ من الإعلانات 100%، ويعمل بدون إنترنت للأطفال من التحضيري حتى السنة السادسة (4 إلى 12 سنة) باللغات العربية والإنجليزية والفرنسية!

🏫 9 مناهج دراسية رسمية × 7 أقسام فردية دقيقة
اختر منهج مدرستك والقسم الدراسي بالضبط (التحضيري، السنة 1، 2، 3، 4، 5، 6) لتتوافق كل الأسئلة مع البرنامج الرسمي وعمر الطفل:
• المنهج التونسي (مع تدرّج دقيق للمليم والدينار: بدون دينار في التحضيري وسنة 1 و2، ويبدأ 1 د.ت = 1000 مليم من السنة 3!)
• المنهج القطري، السعودي، المصري، المغربي والجزائري
• المنهج الفرنسي، البريطاني والأمريكي

📚 9 مواد تعليمية شاملة
• الرياضيات: جمع وطرح، عدد مفقود، مقارنة، جداول الضرب والقسمة، أنماط وكسور متوافقة تماماً مع كل قسم!
• التربية الإسلامية: 8 أقسام (القرآن، الحديث، الأدعية، العقيدة، الوضوء والصلاة، العمرة، الحج، الصيام والأخلاق) + الدليل المصوّر خطوة بخطوة مع قراءة صوتية!
• اللغات (العربية، الإنجليزية والفرنسية): إملاء بتركيب الحروف، قصص قصيرة وقواعد
• الوقت والمال (الساعة والعملات المحلية)، العلوم، العالم وبرمجة الروبوت

🎁 مجاني للبداية — وباقة عائلة كاملة بدفعة واحدة بدون اشتراك
• مجاني دائماً: التحضيري والسنة 1 و2 لكل المناهج الـ 9، الرياضيات، الإسلامية + الدليل المصوّر، اللغات والوقت والمال.
• باقة العائلة الكاملة (تُدفع مرة واحدة خلف بوابة تحقق الوالدين، بدون إعلانات): تفتح السنوات 3–6، وضع الاختبارات بالشهادات، تحدي الإخوة (لاعبان على نفس الشاشة)، العلوم والعالم وبرمجة الروبوت وحسابات أطفال غير محدودة.
```

### 🇫🇷 French (`fr-FR`)
- **Nom (max 30 car.):** `Défi Cerveau Enfants : École`
- **Description courte (max 80 car.):** `Sans pub · Mat. à 6ème : 9 programmes officiels, Maths, Islam, Langues & Code`
- **Description complète:**
```
Défi Cerveau Enfants est un jeu éducatif joyeux, 100% sans publicité et hors ligne pour les enfants de la Maternelle à la 6ème (4–12 ans) en Français, Arabe et Anglais !

🏫 9 PROGRAMMES OFFICIELS × 7 CLASSES INDIVIDUELLES
Programmes Tunisien (avec Dinars & Millimes progressifs), Français (Mat. à 6ème), Marocain, Algérien, Qatari, Saoudien, Égyptien, Britannique et Américain — chaque classe applique exactement son programme officiel !

📚 9 MATIÈRES COMPLÈTES
Maths progressives, Éducation Islamique (8 sections + Guide illustré audio), Français, Anglais, Arabe (dictée, lettres & histoires), Heure & Monnaie, Sciences, Monde et Grille Robot.

🎁 GRATUIT POUR COMMENCER — ACHAT UNIQUE FAMILLE SANS ABONNEMENT
Maternelle, CP et CE1 gratuits sur les 9 programmes ! Débloquez CE2–6ème, Examens avec diplômes, Duel 2 Joueurs et profils illimités en un seul achat unique protégé par contrôle parental.
```

---

## 6. Graphics Included in `store_assets/`
- `store_assets/play_icon_512.png` — `512 × 512 px` Hi-Res Google Play Store App Icon (RGB, no alpha)
- `store_assets/feature_graphic_1024x500.png` — `1024 × 500 px` Google Play Feature Graphic banner
