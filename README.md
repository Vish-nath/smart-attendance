<div align="center">

  <h1>🎓 Classmate</h1>
  <p><strong>Your timetable, attendance tracking, and 85% target forecast — all in one offline-first place.</strong></p>

  <p>
    <a href="https://github.com/Vish-nath/smart-attendance/actions/workflows/android-release.yml"><img src="https://img.shields.io/github/actions/workflow/status/Vish-nath/smart-attendance/android-release.yml?style=for-the-badge&logo=github&label=APK%20Build" alt="GitHub Build Status"></a>
    <img src="https://img.shields.io/badge/PWA-Ready-4A56D2?style=for-the-badge&logo=pwa&logoColor=white" alt="PWA Ready">
    <img src="https://img.shields.io/badge/Gemini%20AI-Multimodal-8E7CC3?style=for-the-badge&logo=googlegemini&logoColor=white" alt="Gemini AI Multimodal">
    <img src="https://img.shields.io/badge/Flutter-Android-02569B?style=for-the-badge&logo=flutter&logoColor=white" alt="Flutter Android">
    <img src="https://img.shields.io/badge/Offline-First-18794E?style=for-the-badge&logo=sqlite&logoColor=white" alt="Offline First">
  </p>

  <br />
</div>

---

## 🌟 Overview

**Classmate** is a modern, privacy-respecting, offline-first student planner designed to help you organize your weekly schedule, track daily class attendance, and automatically forecast your target **85% attendance goal**.

Upload a picture of your physical timetable to let **Gemini AI OCR** extract your schedule automatically, or configure it manually. All data is saved on your device in local browser storage—**no cloud sign-in required**.

---

## ✨ Key Features

| Feature | Description |
| :--- | :--- |
| 🤖 **Gemini AI OCR Assistant** | Upload a photo of any printed/written timetable. Gemini AI analyzes the image, detects days & periods, and proposes an editable schedule. |
| 🖼️ **Image Preview & Verification** | Preview your uploaded timetable screenshots in high-resolution (`130px+`) with an instant removal option before sending. |
| 📈 **85% Attendance Forecast** | Automatically calculates attended vs. held classes, shows current percentages, and predicts how many classes you can miss or need to attend to stay on target. |
| ➕ **One-Time Extra Classes** | Add date-specific extra classes without altering your regular weekly routine. Easily delete or manage one-time classes anytime. |
| 📅 **Standardized `DD/MM/YYYY` Dates** | Built-in custom date pickers formatted as `DD/MM/YYYY` (e.g. `29/11/2026`) across all calendar dialogs and pickers. |
| 🖐️ **Draggable AI Assistant FAB** | Hold and drag the AI Floating Action Button anywhere on your screen. Remembers its position across sessions using `localStorage`. |
| 🎨 **Glassmorphism & GPU Animations** | GPU-accelerated mesh gradient background, sleeping cat UI animations with floating `Zzz` effects, and stutter-free mobile dark/light mode toggles. |
| 💾 **Full Backup & Restore** | Export or import your entire weekly timetable, complete attendance history, extra classes, and overrides in a single `.json` file. |
| 📱 **PWA & Android Mobile App** | Install as a standalone web app via "Add to Home Screen" or build the native Flutter WebView Android APK with automated GitHub Releases. |

---

## 🚀 Getting Started

### 🌐 Running the Web App Locally

Run a local server from the repository root:

```bash
# Start a simple HTTP server on port 8000
python -m http.server 8000
```

Open **[http://localhost:8000/app/index.html](http://localhost:8000/app/index.html)** in your browser. Once loaded, the Service Worker caches the app shell for **full offline usage**.

---

### ☁️ Hosting on Render

Classmate can be deployed on [Render](https://render.com/) in seconds:

<details>
<summary><strong>Option 1: Deploy as a Static Site (Recommended for Web App)</strong></summary>

1. Create a **New Static Site** on Render and connect this repository.
2. Configure settings:
   - **Build Command**: *(Leave empty)*
   - **Publish Directory**: `.`
3. Render will host your PWA globally on their free CDN.
</details>

<details>
<summary><strong>Option 2: Deploy the Optional Flask Sync Backend</strong></summary>

1. Create a **New Web Service** on Render and connect this repository.
2. Configure settings:
   - **Root Directory**: `backend`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn app:app`
</details>

---

## 📱 Mobile App & Automated GitHub Releases

Classmate includes a native **Flutter Android wrapper** located in the `mobile/` directory.

### 🤖 Automated Cloud Builds via GitHub Actions

This repository includes a pre-configured CI/CD pipeline (`.github/workflows/android-release.yml`) that automatically compiles and publishes your Android Release APK:

1. Go to the **Actions** tab in your GitHub repository.
2. Select **Build and Publish Android Release**.
3. Click **Run workflow**, specify a tag (e.g. `v1.0.0`), and hit **Run**.
4. GitHub will build the release APK and publish it under your repository's **Releases** page!

### 🛠️ Building Manually via CLI

If you have Flutter installed locally:

```bash
cd mobile
flutter pub get
flutter build apk --release
```
The compiled APK will be located at `mobile/build/app/outputs/flutter-apk/app-release.apk`.

---

## 📚 Attendance Rules & Calculations

- **Default Target**: `85%` per subject.
- **Formula**: $\text{Attendance } \% = \frac{\text{Present Classes}}{\text{Present Classes} + \text{Absent Classes}} \times 100$
- **Cancelled Classes**: Excluded from both attended and held class totals.
- **Fixed Daily Periods**: 7 fixed periods (`08:55–09:50`, `09:50–10:45`, `11:05–12:00`, `12:00–13:00`, `14:00–14:55`, `14:55–15:50`, and `15:50–16:45`).
- **Recurring Holidays**: Sundays and 1st/3rd Saturdays are marked as holidays by default (extra classes can still be scheduled on those dates).

---

## 🧩 Project Architecture

```text
smart-attendance/
├── app/
│   ├── index.html            # Main Single Page Application interface & logic
│   └── manifest.webmanifest   # PWA standalone install metadata
├── service-worker.js         # Offline caching & notification click handlers
├── assets/                   # Vector icons & branding graphics
├── mobile/                   # Flutter Android WebView wrapper
├── backend/                  # Optional Flask + SQLite sync API & models
└── .github/
    └── workflows/            # GitHub Actions CI/CD workflow for Android builds
```

---

## 🔐 Data & Privacy

- **On-Device Storage**: Your timetable, attendance records, extra classes, and custom settings are stored locally in your browser/webview `localStorage`.
- **Zero Cloud Tracking**: No sign-in, user tracking, or third-party data collection.
- **Backups**: You own your data. Use **Export Backup** to save a JSON file and **Import Backup** to restore it anywhere.

---

## 🛠️ Built With

- **Frontend**: Vanilla HTML5, CSS3, JavaScript (ES6+), Web Components & Service Workers.
- **AI Integration**: Google Gemini 1.5 Flash Multimodal Vision API.
- **Mobile Platform**: Flutter (Android WebView).
- **Backend (Optional)**: Python 3, Flask, Flask-SQLAlchemy, SQLite, Gunicorn.

---

<div align="center">
  <sub>Built with ❤️ for keeping classes—and attendance goals—on track.</sub>
</div>
