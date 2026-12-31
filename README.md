# Kids Brain Quest (Plus-Minus Quest) — v7.0.0

Offline-first, 100% ad-free, trilingual (**English, Arabic RTL, French**) Android educational app for kids across **7 individual grades (KG – Grade 6)**, **3 Academic Trimesters (T1 / T2 / T3 + Full Year)**, and **9 official pedagogical school curricula** — built for **Google Play Store** (`targetSdk 36`, **Google Play Billing 9.2.1**, **Designed for Families**).

## 📥 Downloads (v7.0.0)
- **Google Play Console Upload Bundle (`.aab`):** https://github.com/Missawsgh/plus-minus-quest/raw/main/PlusMinusQuest.aab (`793 KB`)
- **Direct Android Install (`.apk`):** https://github.com/Missawsgh/plus-minus-quest/raw/main/PlusMinusQuest.apk (`743 KB`)
- **Privacy Policy (GitHub Pages):** https://missawsgh.github.io/plus-minus-quest/privacy.html
- **Play Store Launch Guide & EN/AR/FR Copy:** [`store_assets/PLAY_STORE_LISTING.md`](store_assets/PLAY_STORE_LISTING.md)
- **Store Graphics:** [`store_assets/play_icon_512.png`](store_assets/play_icon_512.png) (`512×512`) & [`store_assets/feature_graphic_1024x500.png`](store_assets/feature_graphic_1024x500.png) (`1024×500`)
- **Package:** `com.kidsmath.plusminusquest` · `versionCode 15` · `versionName 7.0.0` · `targetSdk 36` (Android 16)

## ✨ What's New in v7.0.0
- **📅 Full Trimester-Split Pedagogical Curriculum Engine (`data_trimesters.js`):**
  - Splits every school year across **all 9 pedagogies × 7 grades (KG–G6)** into **Trimester 1, Trimester 2, Trimester 3 (+ Full Year)** with official localized term names (e.g., Tunisia `الثلاثي 1–3`, Algeria/Saudi `الفصل 1–3`, France `Trimestre 1–3`, UK `Autumn / Spring / Summer Term`, Morocco `Units 1–2 / 3–4 / 5–6`, Qatar/Egypt/US 3 Progressive Terms).
  - **1,187 Dedicated Playable Trimester Classes (EN/AR/FR):** Tap any Trimester on Home to reveal that term's dedicated classes (Math, Languages, Science, Islamic, Time & Money, Heritage, Logic) — tapping a class selects its exact subject & sub-focus immediately.
  - **Authentic Progressive Syllabus Rules (`T1 ≤ T2 ≤ T3`):** Math ranges, multiplication/division tables, fractions, order of operations, percentages, clock precision, Tunisian millimes vs Dinars, mandatory subject start terms (e.g. Tunisia G2 French in T2), stored question bank 1/3 slicing, Islamic section progression, Gemini AI context, and Exam Certificates all follow the active Trimester.
  - **Official Courses Guide Trimester Filter & Roadmap:** Switch between Full Year (`T1 → T2 → T3` roadmap) or inspect any individual Trimester's dedicated classes and apply `(School, Grade, Trimester)` in 1 tap.
- **🎙️ Voice Studio (v6.5.0):** Gemini 3.8 AI Studio Voice (`gemini-3.8-flash-lite-tts` & `gemini-3.8-flash-tts`) + IndexedDB audio cache + upgraded Android HD Neural TTS.
- **🔓 Testing Mode (`TESTING_UNLOCK_ALL = true`) & 2× Stored Question Banks (v6.4.0):** All grades/modes/subjects unlocked for testing + **2,063 unique stored questions** (`0` duplicates).
