# InteractUp Website

Interactive community, public speaking, and Pan-India execution platform for **InteractUp** (`6,000+` members, `45+` campus chapters, `13` specialized ecosystems), updated by **PoGo Coders** with a calm **Cobalt & Warm White** design system, dedicated **Obsidian-Navy Dark Mode**, custom WebGL water-droplet interactions, and interactive 3D modules.

## Live Demo & Documentation

- **Live Website:** https://interactup-pogocoders.vercel.app/
- **GitHub Repository:** https://github.com/kushal09-11/interactup-hackathon
- **Google Drive Folder:** https://drive.google.com/drive/folders/1oONyqzTfrQnxYoaTbgqS7v0sU-svKDtA?usp=drive_link
- **Project Explanation PDF:** https://drive.google.com/file/d/1XbvApcqeNSWwkJN5wk8k-xNyLFMSZMTT/view?usp=sharing
- **AI Tools Disclosure PDF:** https://drive.google.com/file/d/1Beoa-mbrHtqI62abEZ_IvL33U-RX146U/view?usp=sharing

## Key Features

### Visual Design & Signature WebGL / 3D
- **Cobalt & Warm White + Obsidian-Navy Dark Mode:** Dual-theme design system persisted in `localStorage` with human sans-serif typography (`Plus Jakarta Sans`, `Inter`, italic `Fraunces` accents), softened cards/pills, and clean unboxed labels.
- **Blue Interactive Water-Droplet Programme Grid (`/#initiatives`):** Preserves all **13 original ecosystems** (`01` to `13`) with the custom GLSL metaball water-lens shader (`MoltenWorksGrid`). The translucent blue droplet is visibly present at rest with a gentle idle drift, smoothly tracks the cursor on hover, reveals submerged programme details (duration, description, audience), and offers an accessible inline `Peek / Close` panel on touch and keyboard devices.
- **Interactive 3D Components:** Acoustic Glass Microphone (`HeroMic3D`), Global Campus Globe (`HeroGlobe3D`), Reactive Voice Orb (`VoiceOrb3D`), and India Campus Network Map (`IndiaCampusMap3D`) with offscreen pausing (`IntersectionObserver`), tab-visibility throttling, DPR capping, WebGL fallbacks, and `prefers-reduced-motion` support.
- **Adaptive Personas & Navigation:** 5 audience personas (`Student`, `College / University`, `Company / Brand`, `Working Professional`, `Startup & Builder`) reorder homepage priorities dynamically. Includes a deduplicated top navbar (`Explore · Skill Studio · Community · Partnerships`) and instant `⌘K` / `Ctrl+K` Command Palette.

### Interactive Skill Studio
- **30-Second Speaker Booth (`/speak-booth`):** 4 timed modes (`Impromptu 30s`, `JAM Sprint 45s`, `Turncoat Debate 45s`, `Storytelling 60s`), reactive 3D Voice Orb driven by Web Audio API, live browser `SpeechRecognition` transcript, 10-word filler tracker, 4-metric radar scorecard, and privacy-first browser-only audio with Demo Mode.
- **Streak Arena & QR Certificates (`/streak-arena`, `/verify/:id`):** 6-tier pause-on-loss rank ladder (`Bronze 2` to `Gold 1`), scannable QR generation (`qrcode`), downloadable PDF certificates (`jsPDF`), and public certificate verification route.
- **LinkedIn Portfolio Builder (`/linkedin-builder`):** 5 accomplishment categories, 3 writing tones (`Authentic`, `Bold`, `Story`), auto-hashtags, and copy-ready preview cards.
- **Find Your Circle (`/find-your-circle`):** 3-step interactive matchmaker quiz recommending tailored initiatives and sample active peers.

### All 13 Specialized Ecosystems (`/initiatives`)
Filterable directory with deep-links (`/initiatives?focus=<id>`) covering:
1. Core Student Community
2. InteractUp Professionals
3. Fluency & Weekend Sessions
4. Mind Nutrients
5. Live Projects
6. InspireTalk (Leadership)
7. Theatre Group
8. LinkedIn Personal Branding
9. Blueprint Syndicate
10. Start-Up Group
11. Connect Circle
12. InteractUp Social
13. InteractUp International

### Partnerships, Live Projects & Community Hub
- **Live Projects (`/live-projects`):** 6 Pan-India execution tracks (`Mystery Audit`, `Fixed Asset Audit`, `Stock Audit`, `Market & Youth Research`, `Campus Activation`, `Managed Competitions`) paired with the 3D India Campus Network Map (7 city hubs).
- **College Chapters (`/colleges`) & New Delhi Immersion (`/immersion`):** 7 partner college benefits, pedagogy, mind games, and an interactive cohort cost estimator (2 to 7 days, from `₹3,000/student/day`).
- **Partner Wizard (`/partner`) & Impact Report (`/impact`):** Guided 4-step proposal workflow and one-click Brand Media Kit PDF export (`jsPDF`).
- **Community Hub:** Events & `.ics` calendar export (`/events`), filterable Event Gallery (`/gallery`), bookmarkable Announcements (`/announcements`), Core Committee (`/committee`), Startup Launchpad (`/startup`), Mind Nutrients Hub (`/mind-nutrients`), and FAQ (`/faq`).
- **Member Portal & Admin Console (`/login`, `/portal/*`, `/admin/*`):** Local browser preview with Career Vault certificates, Speaker Booth history, peer ratings, sample leaderboard (transparently labeled `Sample`), and local inquiry/content management via `localStorage`.

## Tech Stack
- **Frontend:** React 19, TypeScript, Vite 8, React Router v7, Tailwind CSS v4, Framer Motion, Lucide React
- **3D & Shaders:** Three.js, React Three Fiber, `@react-three/drei`, custom GLSL WebGL shaders
- **Browser APIs & Exports:** Web Audio API, `SpeechRecognition`, `jsPDF`, `qrcode`, `.ics` calendar export, `localStorage`
- **Linting:** `oxlint`

## Local Development

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Notes
- The live web app requires **no runtime API keys or backend services**. Microphone audio in the Speaker Booth stays strictly local in the browser.
- Local demo state (saved announcements, partner inquiries, booth attempts, Career Vault) is stored in browser `localStorage` and structured cleanly for future Supabase or Firebase integration.

---

Built and maintained by **PoGo Coders**
