# BISE Mardan – Education Portal (Android)

**Tagline:** Your Complete Student Companion  
**Official Board Website:** [https://web.bisemdn.edu.pk/](https://web.bisemdn.edu.pk/)  
**Powered by Bakhtawar Khan**

## Overview
Native Kotlin + Jetpack Compose + Material 3 Android application for students and administrators of the Board of Intermediate & Secondary Education, Mardan (SSC 9th/10th & HSSC 11th/12th).

## Key Features
- **Official Branding & Custom Logo Support:** Uses the official BISE Mardan emblem extracted from `web.bisemdn.edu.pk` without distortion or recoloring, plus an option in Settings to upload or restore the original logo file.
- **Animated Splash Screen:** Branded opening transition with official emblem, title, tagline, and attribution.
- **Home Dashboard & Navigation:**
  - **Five Years Past Papers** (9th, 10th, 11th – First Year, 12th – Second Year) with subject & year filtering and native `PdfRenderer` preview/download.
  - **Class-Wise Syllabus**, **PDF Books**, **Ethics Book – PDF**, **E-Book Library**, and **Date Sheets**.
  - **Results System** (`result.bisemdn.edu.pk` portal access — never generates fake marks).
  - **Roll Number Slips** (`rollno.bisemdn.edu.pk` & `portal.bisemdn.edu.pk` guidance for regular/private candidates).
  - **Student Registration & Admission Center** (bilingual English & Urdu guides, bank challan portal `web.bisemdn.edu.pk/challan/`, private admission `admission.bisemdn.edu.pk`).
  - **YouTube Tutorials** across 10 official categories with real YouTube video intents (no invented channel links).
  - **Student Help Center** & **Notifications** (live sync from `web.bisemdn.edu.pk` + Firestore announcements).
- **Admin Panel (Google Sign-In + Firestore Rules):**
  - Authorized administrator access (`khanbakhtawar508@gmail.com` or `/admins/{uid}`) to publish/edit/delete PDFs, notices, YouTube tutorials, and academic years/subjects.
- **Backup & Recovery + System Status:**
  - Manual JSON snapshots, SAF JSON export/import/restore, backup audit records in Cloud Firestore, and real-time System Status diagnostics.

## Architecture & Firebase Setup
- **UI:** Jetpack Compose, Material 3, adaptive `NavigationBar` / `NavigationRail`, and `ModalNavigationDrawer`.
- **Auth:** Google Sign-In via Jetpack `CredentialManager` (`GetSignInWithGoogleOption` / `GetGoogleIdOption`) + Offline Portal mode.
- **Database:** Cloud Firestore named database configured via `R.string.firestore_database_id` with zero-trust rules in `firestore.rules`.
- **PDF Storage Note:** Local admin-attached PDFs and downloaded files use app-private storage + Android Storage Access Framework (`CreateDocument` / `OpenDocument`). To host large binary PDFs in the cloud across devices, enable **Firebase Storage** in the Firebase Console for project `gen-lang-client-0488728949`.

## Build & Verification
- Compile Android app:
  ```bash
  gradle :app:assembleDebug
  ```
- Test Firestore security rules against the local emulator:
  ```bash
  FIRESTORE_EMULATOR_HOST="127.0.0.1:8085" node --test firestore.test.js
  ```
