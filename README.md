# UnitExams — ESSLCE Grade 9–12 Offline PWA

Installable, offline-first Progressive Web App (**UnitExams**) bundling all **20 audited ESSLCE HTML study apps** (**7,279 questions**, **51.66 MB** uncompressed) across 6 subjects. Every file uses **strict relative paths** so it deploys cleanly on **GitHub Pages** under `https://<username>.github.io/<repo-name>/`.

## Included Subjects

| Subject | Apps | Questions | Size |
| :--- | :---: | :---: | :---: |
| Mathematics | 4 | 1,024 | 10.07 MB |
| Physics | 4 | 875 | 13.15 MB |
| Chemistry | 4 | 1,360 | 13.08 MB |
| Biology | 4 | 900 | 8.48 MB |
| SAT | 2 | 946 | 5.71 MB |
| English | 2 | 2,174 | 1.16 MB |
| **Total** | **20** | **7,279** | **51.66 MB** |

*(Includes the fixed 147-question Grade 9 Biology and the latest Grade 9 Mathematics with 118 questions.)*

## Deploy UnitExams to GitHub Pages

1. Unzip `UnitExams_PWA.zip` on your computer.
2. Create a new **Public** repository on GitHub (for example: `unitexams`).
3. Upload the **contents** of the unzipped folder (`index.html`, `manifest.json`, `sw.js`, `.nojekyll`, `icons/`, `exams/`, `README.md`) to the root of the repo.
   - All individual files are **under 7 MB**, well below GitHub's 25 MB web upload limit.
   - For uploading the subfolder structure cleanly in one step, **GitHub Desktop** or **Git CLI** is recommended:
     ```bash
     git init
     git add .
     git commit -m "Deploy UnitExams PWA"
     git branch -M main
     git remote add origin https://github.com/<username>/unitexams.git
     git push -u origin main
     ```
4. In GitHub, go to **Settings → Pages → Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **main**, Folder: **/ (root)**
   - Click **Save**.
5. Wait ~1 minute and open `https://<username>.github.io/unitexams/`.

## Install UnitExams as an Offline App (Android / Chrome / iOS)

1. Open your GitHub Pages URL in **Chrome** (Android or Desktop) or **Safari** (iPhone/iPad).
2. Tap **Save All for Offline** and wait until the progress bar reaches **20 / 20 cached** (all green **Offline Ready** badges).
3. Tap **Install App** (on Android Chrome/Edge, confirm the install prompt; on iOS Safari, tap **Share → Add to Home Screen**).
4. Launch **UnitExams** from your home screen to study all 20 exams completely offline.

## አጭር መመሪያ (በአማርኛ)

**UnitExams** አፕን ያለ ኢንተርኔት (offline) በስልክዎ ላይ ለመጠቀም፦
1. `UnitExams_PWA.zip` ፋይሉን ከፈቱ በኋላ ውስጡ ያሉትን ፋይሎች በሙሉ ወደ አዲስ **GitHub Repository** ይጫኑ።
2. **Settings → Pages** ውስጥ `main` branch እና `/ (root)` መርጠው **Save** ይበሉ።
3. የወጣልዎትን ሊንክ በ **Chrome** (ወይም በ iPhone ላይ **Safari**) ይክፈቱ።
4. መጀመሪያ **Save All for Offline** የሚለውን ተጭነው `20 / 20 cached` እስኪሞላ ይጠብቁ።
5. በመቀጠል **Install App** (በ iPhone ላይ **Share → Add to Home Screen**) ተጭነው **UnitExams** ን ስልክዎ ላይ ይጫኑ። ከዚያ በኋላ ያለ ኢንተርኔት መጠቀም ይችላሉ!
