# LexiFlow — Vocabulary Mastery Studio

A fast, offline-capable React + Vite vocabulary studio powered by in-browser SQLite (`sql.js` / WASM), IndexedDB persistence, optional **Google Drive Sync** (with 5-snapshot cloud rollback), and a mobile-installable **PWA**.

## Features

- **Practice Portal (4 Interactive Modes)**
  - Clean **Mode Grid** layout — click any mode card to configure session settings before starting:
    1. **Fill in the Blank** — type the missing English word into a real context sentence.
    2. **Complete the Words** — tap letter tiles in order to spell out the word.
    3. **Quiz Challenge** — fast-paced multiple-choice test from Turkish meaning to English word.
    4. **Sentence Quiz** — context sentence with the target word hidden (no Turkish meaning shown) and multiple-choice options.
  - **Flexible session settings:**
    - **Question Amount:** presets (`5`, `10`, `15`, `20`, `All`) or a **Custom Amount** between `1` and the available word pool.
    - **Quiz Customization** (for Quiz Challenge & Sentence Quiz): choose **4 or 5 options** (`A–D` or `A–E`) and choose whether distractor options are shuffled from **Selected Sets Only** or **All Sets**.
    - **Filters & Timers:** combine one or more **Sets** (including the smart **Focus List**), narrow by **CEFR level** (`A1–C2`) and **Mastery level**, and set an optional per-question countdown timer.
- **Sets & Vocabulary Library**
  - Opens on a visual **Sets Grid** with **All Words**, **Focus List**, and your custom sets (create, search, rename, delete, bulk copy/move/delete).
  - Each word can belong to multiple sets (stored in SQLite `sets` + `word_sets` tables and preserved in `.sqlite` backups and CSV `Sets` columns).
  - Full **Word Detail** view with pronunciation, example sentences, stats, edit/delete, and prev/next navigation that preserves your current set or Focus List on back.
- **Analytics & Focus List**
  - CEFR level distribution, mastery/retention breakdown, global accuracy, and a dedicated **Focus List** page (accessible from both **Analytics** and **Library**) highlighting words where mistakes are **30% or more** of total attempts, complete with mistake counts, filters, and one-click **Practice Focus List**.
- **Google Drive Sync & 5-Backup Cloud History**
  - One-click **Sign in with Google** using the private, non-sensitive `drive.appdata` scope — each user stores their workspace privately in their own Google Drive (no backend or server hosting required).
  - Keeps up to **5 rolling cloud backup snapshots** with timestamps and word counts so you can roll back to any previous save at any time.
  - Supports manual **Push to Drive** / **Load Latest**, optional **Auto-Load from Drive** and **Auto-Push Changes** toggles, persistent sign-in across page reloads, and a conflict dialog when both local and cloud have newer changes.
- **AI CSV Prompt Generator, CSV & PDF Export, and Local Backups**
  - **AI CSV Prompt Generator:** choose a CEFR level and max translations per word (`1–4`), paste comma-separated words, and copy/download a ready-to-paste prompt for ChatGPT, Gemini, or Claude to generate import-ready CSV files.
  - **CSV Import/Export:** RFC 4180, UTF-8 BOM (Excel-friendly for Turkish characters), additive import that preserves existing mastery/stats and supports set assignment.
  - **PDF Study Sheet:** printable A4 study sheets with set/level filtering, example density, and sorting.
  - **Local Database Backup/Restore:** export and restore the full `.sqlite` database file anytime.
- **Multi-Language UI & Audio**
  - Interface available in **English, Türkçe, Español, Deutsch, and Français**.
  - Built-in Web Speech API pronunciation (TTS) and Web Audio sound effects (SFX), independently toggleable.
- **Mobile-Ready PWA**
  - Responsive mobile UI with Web App Manifest, app icons, and offline Service Worker caching so users can install LexiFlow to their Android or iOS home screen.

## Getting Started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build to dist/
npm run preview   # preview the production build
```

On Windows, you can double-click `build.bat` to build `dist/`, and `run.bat` to launch the built app directly without rebuilding.

## Mobile App (PWA) & GitHub Pages Deployment

LexiFlow includes a Web App Manifest (`public/manifest.webmanifest`), PNG/SVG app icons (`public/icons/`), and an offline Service Worker (`public/sw.js`) so anyone can install it on **Android** (Chrome → *Add to Home Screen*) or **iPhone** (Safari → *Share → Add to Home Screen*) and practice offline.

1. Push this repository to GitHub (default branch `main`).
2. In your GitHub repo, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) automatically builds and publishes `dist/` to `https://<your-username>.github.io/<repo-name>/`.

## Optional: One-Click Google Drive Sync Setup

End users never enter any ID — they only click **Drive Sync → Sign in with Google** and sync privately with their own Google Drive. As the site owner, you configure one public OAuth 2.0 Web Client ID once (no client secret is used in browser OAuth):

1. Go to [Google Cloud Console](https://console.cloud.google.com/) and create a free project.
2. Enable **Google Drive API** under *APIs & Services → Library*.
3. Open **Google Auth Platform → Branding / Audience** (or *OAuth consent screen*):
   - Set App name (`LexiFlow`), support email, and developer contact email (leave App logo empty to avoid unnecessary brand verification).
   - Add the non-sensitive scope `https://www.googleapis.com/auth/drive.appdata`.
   - Under **Audience**, click **Publish App** (Production) so any user with a Google account can sign in.
4. Under **Clients** (*Credentials*), create an **OAuth 2.0 Client ID** of type **Web application** and add your **Authorized JavaScript origins**:
   - `https://<your-username>.github.io` (for GitHub Pages)
   - `http://localhost`, `http://localhost:4173`, `http://localhost:5173` (for local testing)
5. Provide the Client ID without committing it to Git:
   - **GitHub Pages:** In your GitHub repo go to **Settings → Secrets and variables → Actions → Variables** and add `VITE_GOOGLE_CLIENT_ID` = `<your-client-id>`, then re-run the deploy workflow.
   - **Local development:** Copy `.env.example` to `.env.local` and set `VITE_GOOGLE_CLIENT_ID=<your-client-id>`, then rebuild (`npm run build`).

If `VITE_GOOGLE_CLIENT_ID` is not configured, LexiFlow runs cleanly in local-only mode with a setup hint inside the Drive Sync menu.

## Project Structure

```text
public/
  manifest.webmanifest    PWA Web App Manifest
  sw.js                   Offline-capable Service Worker
  icons/                  App icons (SVG + 192px & 512px PNG)
.github/workflows/
  deploy.yml              GitHub Pages build & deploy workflow
src/
  lib/
    db.js                 SQLite (sql.js / WASM) schema, words & sets CRUD
    storage.js            IndexedDB workspace persistence, sync metadata & OAuth token cache
    googleDrive.js        Google Identity Services OAuth + Drive appDataFolder 5-backup client
    filterWords.js        Word search, set matching & Focus List (>= 30% mistakes) helpers
    csv.js                RFC 4180 CSV parser/exporter with Sets round-trip
    pdf.js                PDF study-sheet filtering & sorting
    audio.js              Web Speech TTS + Web Audio SFX engine
    levels.js             CEFR level constants & helpers
    seedData.js           Starter vocabulary dataset
    i18n.js               Translations (en, tr, es, de, fr)
  hooks/
    useDatabase.js        Database CRUD, CSV import/export, .sqlite backup/restore
    useGoogleDriveSync.js Persistent Drive session, 5-backup rollback, auto/manual sync & conflicts
    usePracticeSession.js Practice state machine (4 modes, 4/5 options, custom count, timer)
    useAudioSettings.js   Audio preferences hook
    useToasts.js          Toast notifications hook
  context/
    AppContext.jsx        Global app state & navigation provider
  components/
    layout/               Header, mobile nav, Language, Audio, DriveSync & Export dropdowns
    practice/             Portal mode grid, session settings, 4 mode views, feedback & summary
    words/                SetsGrid, WordsTable, WordDetail
    stats/                Analytics dashboard & shared FocusListPage
    modals/               Word, Delete, Move/Copy, PDF, CSV Export/Import/Prompt, Drive Conflict & Help modals
    common/               LoadingScreen, Toasts, LevelBadge, Dropdown, SetSelector
    print/                Hidden print-only A4 study sheet
```

## Notes on Implementation

- **Tailwind CSS** and **sql.js** are loaded via CDN in `index.html` and cached by the Service Worker (`public/sw.js`) for offline PWA use.
- **lucide-react** and **canvas-confetti** are installed via npm.
- `.env.local` and `dist/` are gitignored so personal OAuth config and build artifacts stay out of version control.
