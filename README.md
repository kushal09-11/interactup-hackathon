# InteractUp Website Reimagined — Member 1 Build (Modules 1, 2 & 3)

Redesigned, interactive 3D React + TypeScript + Tailwind CSS + React Three Fiber web application for **www.interactup.in**, scoped strictly to **Member 1 (Member A)** modules while keeping clean route stubs and a shared UI component library ready for **Member 2 (Member B)** to plug in Modules 4 & 5.

## Implemented Scope (Member 1)

### Module 1: Brand Shell & Home Experience
- **Routes:** `/`, `/initiatives`, `/faq`
- **3D & UX Highlights:**
  - Interactive 3D Globe (`HeroGlobe3D`) showing 45+ campus nodes, Pan-India & global delegate arcs, plus a 4-stage story controller (`Start` → `Practice` → `Lead` → `Build`) and Hologram Prompt cycler.
  - **Choose Your Path (Persona Selector):** `Student`, `College / University`, `Company / Brand`, `Working Professional`, `Startup & Builder` dynamically adapt homepage CTAs and section priority order.
  - **Command Palette (`Ctrl+K` / `Cmd+K`):** Instant search across pages, all 13 initiatives, and Member 2 route stubs.
  - **Midnight Neon (`#0F172A`) & Clean Light Theme Toggle** persisted in `localStorage`.
  - **All 13 Initiatives** with 4 category filters and expandable 3D tilt cards, plus **Public Speaking FAQ** with JSON-LD structured data.

### Module 2: Interactive Skill Tools Studio
- **Routes:** `/speak-booth`, `/streak-arena`, `/verify/:id`, `/linkedin-builder`, `/find-your-circle`
- **Tools:**
  - **30-Second Speaker Booth (`/speak-booth`):** 4 speaking modes (`Impromptu`, `JAM`, `Turncoat Debate`, `Storytelling`), reactive 3D Voice Orb (`VoiceOrb3D`) driven by Web Audio `AnalyserNode`, 2D waveform monitor, live Web Speech API transcription, 4-metric SVG Radar Scorecard (Fluency, Topic Relevance, Pace WPM, Filler Words), local attempt history, and simulated demo mode fallback.
  - **Streak Arena (`/streak-arena` & `/verify/:id`):** 6-tier ladder (`Bronze 2` → `Gold 1`) implementing the exact **Pause-on-Loss, Never-Reset** rule (`src/utils/streak.ts`), printable A4 PDF certificate generator (`jspdf`) with scannable QR code (`qrcode`), and live verification page `/verify/:id`.
  - **Viral LinkedIn Portfolio Builder (`/linkedin-builder`):** 5 accomplishment types, 3 writing tones, interactive hashtag chips, authentic LinkedIn feed card preview, and clipboard copy with Web Audio chime.
  - **Find Your Circle (`/find-your-circle`):** 3-question interactive matchmaker mapped to the 13 initiatives + rotating sample active peers directory.

### Module 3: Partnerships, Programs & Impact
- **Routes:** `/live-projects`, `/colleges`, `/partner`, `/immersion`, `/impact`
- **Pages:**
  - **Live Projects (`/live-projects`):** Interactive 3D Pan-India Network Map (`IndiaCampusMap3D`) synced with all 6 execution tracks (`Mystery Audit`, `Fixed Asset Audit`, `Stock Audit`, `Market & Youth Research`, `Campus Activation`, `Managed Competitions`).
  - **College Chapters (`/colleges`):** Chapter showcase and keyboard-navigable 7-card benefits carousel.
  - **Partnership Wizard (`/partner`):** Guided 4-step proposal builder with validation, local enquiry persistence, and pre-filled WhatsApp handoff.
  - **University Immersion Program (`/immersion`):** Complete New Delhi Edition page with 4-stage pedagogy, 12 competencies, workshops, InteractUp Credits, filterable 10 Mind Games explorer, Delhi landmarks, 4-tab itinerary, and interactive Cohort Budget Estimator (`₹3,000 / student / day`, `20+ students`, `2–7 days`).
  - **Impact & Brand Report (`/impact`):** Animated impact dashboard + downloadable one-page Brand Media Kit PDF.

## Shared UI Kit for Member 2 (Modules 4 & 5)
Member 2 can import directly from `src/components/ui`:
- `Button`, `Badge`, `Chip`, `Card`, `Tilt3DCard`, `Modal`, `Tabs`, `Table`, `Input`, `Textarea`, `ScrollProgress`
- `useToast()` from `src/context/ToastContext` and `useTheme()` from `src/context/ThemeContext`
- Stub routes already wired in `src/App.tsx`: `/events`, `/gallery`, `/announcements`, `/committee`, `/startup`, `/mind-nutrients`, `/login`, `/portal/*`, `/admin/*`.

## Local Development
```bash
npm install
npm run dev
npm run build
```
