# UnitExams — Final Perfection Package (7,347 Questions + 9 Dot-Grid Short Notes)

Offline-first, GitHub/APK-ready Ethiopian Grade 9–12 ESSLCE Study Hub combining **20 classified exam HTML apps (7,347 questions, 100% `.trap-list` examiner-trap coverage)** and **9 Deep Short Notes HTML files** (6 ESSLCE subjects + 3 School-Average subjects), unified under Matte Charcoal / OLED Black / Warm Paper / Sepia reading themes with Emerald `#10b981` accent.

## Package Contents

- `index.html` — Upgraded Study Hub featuring:
  - Live editable ESSLCE & Model Exam countdowns
  - 6-subject exam grid (`7,347` synced per-grade counts across 20 apps)
  - **Short Notes (9 Subjects)** section cleanly grouped into 6 ESSLCE Subjects & 3 School-Average Subjects
  - #5 Additive 21-Day Model Exam Study Plan (baseline intact)
  - #4 Professional Review Notes Notebook (search, filters, symbol toolbar, preview, JSON/Markdown backup)
  - 4 reading themes (`dark`, `oled`, `light`, `sepia`) with zero blue AI gradients
  - 3 icon+label Contact pills (`Telegram`, `Email`, `Call`)
- `exams/` — **20 self-contained offline exam HTML apps** (**7,347 questions**, **7,347 `.trap-list` cards**)
- `notes/` — **9 self-contained offline Deep Short Notes HTML files** styled as calm minimalist dot-grid student journals (zero binder rings/holes, highlighter-swipe headings, synced to `unitexams-theme` across all 30 HTML files) (`english.html`, `mathematics.html`, `physics.html`, `chemistry.html`, `biology.html`, `sat.html`, `it.html`, `web-design.html`, `agriculture.html`)
- `sw.js` — Service worker (`unitexams-shell-v12` / `unitexams-exams-v3`) precaching the app shell, icons, and all 9 `notes/*.html` files for offline access
- `manifest.json` — PWA manifest
- `icons/` — `icon-192.png`, `icon-512.png`, `maskable-512.png`, `apple-touch-icon.png`
- `.github/workflows/build-apk.yml` — Android APK GitHub Actions workflow using preinstalled `$ANDROID_HOME/cmdline-tools/latest/bin/sdkmanager` (NOT `android-actions/setup-android@v3`), bundling `index.html`, `icons/`, `exams/`, `notes/`, and `manifest.json`
- `README.md` — This master overview and honest source-coverage summary

## Verified Exam Bank Coverage (Total: 7,347 Questions)

| Subject | Total Qs | Grade / Paper Breakdown | Exam HTML Paths |
| :--- | ---: | :--- | :--- |
| **Biology** | 900 | G9: 147 · G10: 198 · G11: 240 · G12: 315 | `exams/biology/grade-{9,10,11,12}-biology.html` |
| **Chemistry** | 1,360 | G9: 117 · G10: 347 · G11: 558 · G12: 338 | `exams/chemistry/grade-{9,10,11,12}-chemistry.html` |
| **English** | 2,177 | Grammar & Vocabulary: 1,022 · Reading/Dialogue/Writing: 1,155 | `exams/english/english-grammar-and-vocabulary.html`, `english-reading-dialogue-and-writing.html` |
| **Mathematics** | 1,089 | G9: 133 · G10: 219 · G11: 347 · G12: 390 | `exams/mathematics/grade-{9,10,11,12}-mathematics.html` |
| **Physics** | 875 | G9: 136 · G10: 207 · G11: 291 · G12: 241 | `exams/physics/grade-{9,10,11,12}-physics.html` |
| **SAT / Aptitude** | 946 | Quantitative: 393 · Verbal: 553 | `exams/sat/sat-quantitative-reasoning.html`, `sat-verbal-reasoning.html` |
| **Total** | **7,347** | **20 apps · 100% `.trap-list` coverage** | `exams/*/*.html` |

## Deep Short Notes & Honest Source-Coverage Summary

### 6 ESSLCE Subjects
1. **`notes/english.html` (16 modules · E01–E30)** — Built from clean text-layer PDFs (`Grade 10 English.pdf` 326 pp., `Grade 11 English-p1-22.pdf`, `Grade 12 English-p1-270.pdf` 270 pp.), all 31 pages of `English .pdf` checklist, `Schedule & Plan.html` (`E01–E30`), and 2,177 ESSLCE questions. *Honest gaps:* `Grade 9 English-p1-24.pdf` and `Grade 11 English-p40-58.pdf` were scanned/image-based PDFs with minimal embedded text; Unit 2 telephone phrasal verbs were supplemented via Drive OCR snippet. Not all Grade 9 split chunks were downloaded.
2. **`notes/mathematics.html` (29 units · G9–G12)** — Grade 9 (`p1–375`) and Grade 10 (`p1–394`) extracted via `pypdf`; Grade 11 (all 16 splits, `494` PDF pages, 3 pure-white blank trailing pages) and Grade 12 (all 14 splits, `426` PDF pages, 0 blank pages) were 100% Tesseract 5 OCR-swept with all official Unit Summary pages visually inspected. Cross-referenced against 1,089 ESSLCE items. *Textbook typo flagged:* G12 printed pp. 201–202 (Def 3.10–3.12) misprints "coefficient of Quartile Deviation" prose inside the Mean Deviation (`CMD`) section.
3. **`notes/physics.html` (25 units · G9–G12)** — `965` total PDF pages processed: G9 (`183 pp.`, native text), G10 (`258 pp.`, native text), G11 (`338 pp.`, full Tesseract 5 OCR due to corrupted CID font encoding on 252/338 pages), G12 (`136 + 50 pp.`, native text; 6-page §4.6 overlap deduplicated). Cross-referenced against 875 ESSLCE items. *Quirks flagged:* G11 Unit 6 skips §6.5; G12 §4.5 Review Q4 wording vs. *change* in magnetic flux; older G9 booklet prints "parallel" for "parallax".
4. **`notes/chemistry.html` (22 units · G9–G12)** — `1,129` total PDF pages across 4 textbooks: G9 (`183 pp.`), G10 (`306 pp.`, Tesseract 5 OCR on pp. 100–102), G11 (`342 pp.`), G12 (`298 pp.`, Tesseract 5 OCR on p. 17). Cross-referenced against 1,360 ESSLCE items. Minor `/gidXXXXX` PDF banner tokens were cleaned; key diagrams rendered as inline SVGs.
5. **`notes/biology.html` (24 units · G9–G12)** — `30` PDFs / `1,005` total pages: `473` via `pdftotext` + `532` via Tesseract 5 OCR (G10 had corrupted font encoding; G12 was scanned). Only 6 blank/divider pages had `< 40` chars. Cross-referenced against 900 ESSLCE items (3,600 A/B/C/D trap entries).
6. **`notes/sat.html` (`V1–V6`, `Q1–Q10`, `T1–T2`)** — All 7 scanned PDFs of *Extreme Aptitude* (`446` pages, 100% Tesseract 5 OCR; 4 low-text pages visually checked), all `946` ESSLCE SAT questions & traps, and `Schedule & Plan.html` (`S01–S30`). *Honest gaps:* *Extreme Aptitude* lacks standalone Logic/Analytical Puzzles and Reading Comprehension chapters, so `V4` and `V5` are grounded directly in the 946-question ESSLCE bank.

### 3 School-Average Subjects (No `exams/` Directory Yet)
7. **`notes/it.html` (6 units · Grade 12)** — Read from `Grade 12 IT.pdf` (`210` pp., 23 pages Tesseract 5 OCR on code/SQL/XML screenshots and 3 trailing blank pages). *Honest gap:* **Grades 9–11 IT textbooks are not present in Google Drive**; notes are grounded exclusively in Grade 12. Several minor textbook typos (e.g., Unit 3 Review Q10–12 prompt copy error, Table 4.3 XML tag note) are flagged inline.
8. **`notes/web-design.html` (6 modules, 17 units · Grade 12)** — Read from `G_12_Web_Design_and_Development_Student_Module_–_25_Jun_2025.pdf` (`536` pp., `839,169` chars extracted cleanly; 5 low-text divider pages checked with Tesseract 5 OCR; code pages visually spot-checked). Synthesizes high-yield concepts, copy-ready syntax, and SVGs rather than embedding all 287 illustrative UI screenshots.
9. **`notes/agriculture.html` (17 units · Grade 12)** — Read from all 5 split PDFs (`302` pp., `61,605` body words, 0 corrupted pages; key diagrams inspected visually / OCR'd with Tesseract 5). Minor source quirks flagged (Unit 1 tomato profit period label, Unit 3 taro/cocoyam scientific name duplicate, Unit 10 duplicated paragraph, Units 16–17 footer label, Unit 17 heading mismatch).

## GitHub Pages & Android APK Deployment

1. Push the contents of this archive to the `main` branch of your GitHub repository.
2. GitHub Pages serves `index.html`, `exams/`, `notes/`, `sw.js`, `manifest.json`, and `icons/` directly with full offline caching.
3. `.github/workflows/build-apk.yml` automatically copies `index.html`, `icons/`, `exams/`, `notes/`, and `manifest.json` into `android/app/src/main/assets/www/` and builds `UnitExams.apk` using the preinstalled `$ANDROID_HOME/cmdline-tools/latest/bin/sdkmanager`.
