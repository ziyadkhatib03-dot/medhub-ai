# MedHub AI — MBBS Local Study Hub Design

## Intent & Why
Build an app-like, single-stop study website (**MedHub AI**) for an MBBS medical student that works seamlessly in the browser (installable PWA aesthetic) with zero mandatory cloud sign-in. It brings together an AI medical tutor (ChatGPT/Gemini-style), interactive high-detail human anatomy diagrams, curated & personal MBBS resources in one place, plus high-yield active-recall tools (flashcards, MCQs, rapid revision mnemonics, and a Pomodoro study timer).

## Goals
- **AI Medical Tutor (ChatGPT/Gemini-style):** Multi-turn chat interface with quick MBBS modes (*Explain Simply*, *Clinical Case*, *Viva Questions*, *Mnemonic*, *Differential Dx*, *MCQ Generator*). Supports connecting the user's own free Gemini API key (stored strictly in `localStorage`) for live Gemini answers, plus an intelligent **built-in offline MBBS study engine** covering core pre-clinical, para-clinical, and clinical topics so the chat works right out of the box with zero setup.
- **Interactive Detailed Human Anatomy Atlas:** Textbook-grade generated medical illustrations (zero baked-in garbled labels) paired with verified, clickable interactive hotspot pins:
  1. Human Heart (coronal cutaway)
  2. Human Brain (midsagittal section)
  3. Lungs & Tracheobronchial Tree (anterior cutaway)
  4. Human Kidney (coronal section)
  5. Digestive System & Abdomen (anterior view)
  6. Human Skull (lateral view)
  7. Brachial Plexus (precision interactive vector SVG C5–T1 schematic)
  Each pin displays complete MBBS details: Key Relations/Attachments, Blood Supply, Nerve Supply, Function/Histology, Clinical Correlation, and High-Yield Exam Point. Includes **Learn Mode** and **Spotter Quiz Mode** (hide names, click pins to test recall).
- **All-in-One MBBS Resource Hub:** Organized across MBBS phases (*1st Year Pre-Clinical*, *2nd Year Para-Clinical*, *3rd Year & Final Clinical*) with trusted free medical resources (TeachMeAnatomy, Radiopaedia, NCBI Bookshelf / StatPearls, Kenhub, Geeky Medics, Osmosis, OpenStax, DermNet) plus **My Vault** where students add/filter/delete their own notes, PDF links, video links, and bookmarks (saved in `localStorage`).
- **Active Recall & Productivity Tools:**
  - High-yield spaced-repetition-style **Flashcards** (flip cards with *Again / Good / Easy* mastery tracking)
  - **MCQ & Clinical Vignette Quiz** with instant rationale, subject filter, and score tracking
  - **Rapid Revision & Mnemonics Sheet**
  - **Pomodoro Study Timer** with daily study-minute logging & session goal tracker

## Non-Goals & Anti-Goals
- No mandatory login, server database, or cloud account required.
- No hardcoded server secrets or unsafe API key commits.
- No purple-on-dark cliché SaaS styling, no pulsing headline pills, no over-nested cards, no garbled AI-baked text inside anatomy images.
- Note clearly inside the app that study content is for educational revision and not clinical patient diagnosis/treatment.

## Constraints
- Runs locally in the browser (`HTML5` + Vanilla `CSS3` + Vanilla `ES6+ JS`, no build step required, works offline via PWA manifest + service worker).
- Persists user data (`localStorage`): custom resources, notes, AI chat threads, Gemini API key (user-provided), flashcard mastery, quiz history, syllabus checklist, study hours, and theme preference (light/dark).
- Mobile-responsive and accessible (`dialog` with light-dismiss, semantic HTML landmarks, keyboard navigation, ARIA labels, `prefers-color-scheme` + manual dark mode toggle).

## Approaches Considered
1. **Live Hosted App on Google Cloud (Firebase Auth + Firestore + Backend Gemini):** Rejected for now by user choice ("Build the local app").
2. **Instant Local Browser App (Vanilla HTML/CSS/JS + PWA + optional user Gemini API key):** **Selected.** Zero setup, fast, clean, textbook aesthetic, runs directly in the browser preview, easy to copy or deploy anywhere later.
3. **Full-Stack Framework (Next.js/React):** Unnecessary complexity for an instant local study app without a required backend.

## Architecture & Visual Direction
- **Aesthetic:** *Clinical Editorial Atlas* — warm parchment/ivory paper canvas (`#F7F5F0`) with crisp white surfaces, deep medical teal primary (`#0F5C5C`), subtle anatomical crimson accent (`#B83B3B`) for pins/clinical pearls, slate-ink typography (`#162229`), and refined Google Fonts (`Instrument Serif` / `Source Serif 4` for editorial headings + `Inter` / `Plus Jakarta Sans` for crisp UI & tables + `JetBrains Mono` for timers/values). Full polished **dark mode** (`#0F171A` deep surgical slate) with toggle.
- **Files:**
  - `/home/antigravity/medhub-ai/index.html`
  - `/home/antigravity/medhub-ai/styles.css`
  - `/home/antigravity/medhub-ai/data.js` (anatomy hotspots, resources, flashcards, MCQs, mnemonics, offline MBBS AI tutor knowledge base)
  - `/home/antigravity/medhub-ai/app.js` (routing/views, Gemini API + offline AI engine, interactive atlas & spotter quiz, resource vault, flashcards, MCQ engine, Pomodoro timer, global search)
  - `/home/antigravity/medhub-ai/manifest.json` + `sw.js`
  - `/home/antigravity/medhub-ai/assets/*.png` (generated Netter-style unlabeled anatomical plates)
