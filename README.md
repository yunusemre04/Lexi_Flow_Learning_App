<div align="center">

# ✨ LexiFlow — Vocabulary Mastery Studio

**A simple, offline-friendly vocabulary app for learning English words on desktop or mobile.**  
Organize words into sets, practice with 4 game modes, review frequent mistakes, generate word packs with AI prompts, and sync privately via Google Drive.

<p>
  <a href="https://yunusemre04.github.io/Lexi_Flow_Learning_App/">
    <img src="https://img.shields.io/badge/Live_App-Open_LexiFlow-4f46e5?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Live App" />
  </a>
  <img src="https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Vite-5-646cff?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/SQLite-WASM-003b57?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite WASM" />
  <img src="https://img.shields.io/badge/PWA-Offline_Ready-10b981?style=for-the-badge&logo=pwa&logoColor=white" alt="PWA" />
</p>

[🚀 Live Demo](https://yunusemre04.github.io/Lexi_Flow_Learning_App/) · [⚡ Quick Start](#-quick-start) · [📱 Mobile App (PWA)](#-install-on-mobile-pwa) · [☁️ Google Drive Sync](#-google-drive-sync)

</div>

---

## 🎯 Practice Modes

LexiFlow opens on a visual **Practice Portal** where you pick a mode, customize your session settings, and start drilling immediately:

| Mode | How it Works | Highlights |
| :--- | :--- | :--- |
| **✍️ Fill in the Blank** | Type the missing English word into a real example sentence. | Case-insensitive check, context sentences, audio & hints |
| **🧩 Complete the Words** | Tap interactive letter tiles in order to spell out the word. | Great for spelling reinforcement and active recall |
| **✅ Quiz Challenge** | Match the Turkish meaning to the right English word. | Choose **4 or 5 options** (`A–D` / `A–E`) and option source |
| **💬 Sentence Quiz** | Read a context sentence with the target word hidden and pick the right option. | Turkish meaning is hidden so you deduce purely from context |

### Session Controls
- **Question Amount:** Choose `5`, `10`, `15`, `20`, `All`, or enter a **Custom Amount** between `1` and your available word pool.
- **Quiz Options Source:** Shuffle multiple-choice distractors from **Selected Sets Only** or from **All Sets**.
- **Smart Filtering:** Combine any **Sets** (including your **Focus List**), filter by **CEFR Level (`A1–C2`)**, filter by **Mastery Level**, and optionally enable a per-question **Countdown Timer**.

---

## ✨ Key Features

- **📚 Sets & Vocabulary Library** — Organize words into custom collections, assign a word to multiple sets, search & filter, bulk copy/move/delete, and inspect full **Word Detail** cards with example sentences and audio pronunciation.
- **🎯 Automatic Focus List (≥ 30% Mistakes)** — Any word whose mistake rate reaches **30% or higher** automatically joins your **Focus List**, viewable from both **Analytics** and **Library** with mistake counts, filters, and one-click practice.
- **📊 Analytics Dashboard** — Track CEFR distribution, mastery/retention progress, overall accuracy, and words needing attention.
- **🤖 AI CSV Prompt Generator** — Built into **Export & Backup**: pick a CEFR level and max translations per word (`1–4`), type comma-separated words, and copy a ready-to-use prompt for ChatGPT, Gemini, or Claude to create import-ready CSV files.
- **📄 CSV, PDF & SQLite Tools** — Export/import UTF-8 BOM `.csv` files (additive import preserves your stats), print crisp **A4 PDF Study Sheets**, and download/restore full `.sqlite` database backups.
- **☁️ Private Google Drive Sync (5-Backup Rollback)** — Sign in with your own Google account to keep up to **5 rolling cloud backup snapshots** with word counts and timestamps, manual **Push / Load**, optional **Auto-Load / Auto-Push** toggles, and safe conflict resolution.
- **🌍 5 Languages & Audio** — Switch anytime between **English, Türkçe, Español, Deutsch, and Français**, with independently toggleable speech pronunciation (TTS) and sound effects (SFX).

---

## ⚡ Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or newer)

### 1. Install dependencies (first time only)
```bash
git clone https://github.com/yunusemre04/Lexi_Flow_Learning_App.git
cd Lexi_Flow_Learning_App
npm install
```

### 2. Run on Windows (One-Click `.bat` Files)
You don't need to remember terminal commands on Windows — use the included batch files:

| File | What it Does |
| :--- | :--- |
| **`build.bat`** | Double-click to build the production bundle into `dist/`. Run this once before starting (or after making code/env changes). |
| **`run.bat`** | Double-click to launch the built app directly in your browser (`http://127.0.0.1:4173`) **without rebuilding**. |

### 3. Run via Terminal (Windows / macOS / Linux)
```bash
npm run dev       # Start local development server
npm run build     # Build production bundle to dist/
npm run preview   # Preview the built dist/ app locally
```

---

## 📱 Install on Mobile (PWA)

LexiFlow works full-screen and **offline** on Android and iOS—no app store required:

1. Open the live app on your phone: **https://yunusemre04.github.io/Lexi_Flow_Learning_App/**
2. Install to your home screen:
   - **Android (Chrome):** Tap the menu (`⋮`) → **Install app** (or **Add to Home screen**).
   - **iPhone (Safari):** Tap **Share** (`↑`) → **Add to Home Screen**.
3. Open **LexiFlow** from your home screen — your database is stored locally on your device, and you can sync progress with your PC anytime via Google Drive.

---

## ☁️ Google Drive Sync

On the live site, simply click **Drive Sync → Sign in with Google**. Each user's database is stored privately inside **their own** hidden Google Drive app folder (`drive.appdata`)—LexiFlow cannot see or access any other files in your Drive, and up to **5 previous snapshots** are kept automatically so you can roll back anytime.

<details>
<summary><strong>🛠️ Self-Hosting / Fork Setup (Google OAuth & GitHub Pages)</strong></summary>

<br />

If you fork this repository and host your own copy:

1. **Enable GitHub Pages:** In your repo go to **Settings → Pages** and set **Source** to **GitHub Actions**. Pushing to `main` automatically builds and deploys via `.github/workflows/deploy.yml`.
2. **Create a free Google OAuth 2.0 Web Client ID** (optional, for Drive Sync):
   - Go to [Google Cloud Console](https://console.cloud.google.com/) → create a project → enable **Google Drive API**.
   - Open **Google Auth Platform → Branding & Audience**: set App Name (`LexiFlow`), add the non-sensitive scope `https://www.googleapis.com/auth/drive.appdata`, leave App Logo empty, and click **Publish App**.
   - Under **Clients**, create a **Web application** OAuth Client ID and add your **Authorized JavaScript origins**:
     - `https://<your-username>.github.io`
     - `http://localhost`, `http://localhost:4173`, `http://localhost:5173` *(for local testing)*
3. **Add the Client ID without committing it to Git:**
   - **GitHub Pages:** Go to **Settings → Secrets and variables → Actions → Variables** → add `VITE_GOOGLE_CLIENT_ID` → re-run the deploy workflow.
   - **Local machine:** Copy `.env.example` to `.env.local`, set `VITE_GOOGLE_CLIENT_ID=<your-client-id>`, then run `build.bat` (or `npm run build`) and `run.bat`.

</details>

---

<details>
<summary><strong>🗂️ Project Structure & Tech Stack</strong></summary>

<br />

| Layer | Technology |
| :--- | :--- |
| Frontend | React 18, Vite 5, Tailwind CSS, Lucide Icons, Canvas Confetti |
| Database & Persistence | SQLite in-browser (`sql.js` WASM) + IndexedDB |
| Cloud Sync | Google Identity Services (OAuth 2.0) + Google Drive API v3 (`drive.appdata`) |
| Offline & Mobile | Web App Manifest + Custom Service Worker (`public/sw.js`) |

```text
├── build.bat                 # Windows one-click production build
├── run.bat                   # Windows one-click launch (no rebuild)
├── .env.example              # Optional VITE_GOOGLE_CLIENT_ID template
├── .github/workflows/
│   └── deploy.yml            # GitHub Pages auto-deploy workflow
├── public/
│   ├── manifest.webmanifest  # PWA manifest
│   ├── sw.js                 # Offline Service Worker
│   └── icons/                # App icons (SVG + 192px & 512px PNG)
└── src/
    ├── lib/                  # SQLite DB, IndexedDB storage, Google Drive API, CSV, PDF, Audio, i18n
    ├── hooks/                # useDatabase, useGoogleDriveSync, usePracticeSession, useAudioSettings, useToasts
    ├── context/              # Global AppContext provider
    └── components/
        ├── layout/           # Responsive Header, DriveSync, Export, Audio & Language dropdowns
        ├── practice/         # Portal grid, session settings, 4 modes, feedback & summary
        ├── words/            # SetsGrid, WordsTable, WordDetail
        ├── stats/            # Analytics dashboard & shared FocusListPage
        ├── modals/           # Word, Delete, Move/Copy, PDF, CSV, AI Prompt, Drive Conflict & Help modals
        ├── common/           # LoadingScreen, Toasts, LevelBadge, Dropdown, SetSelector
        └── print/            # Printable A4 study sheet
```

</details>
