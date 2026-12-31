# Portfolio Features & Asset Log

> Every feature added or edited in this project is recorded here, along with pending assets/mockups to add later.

---

## Pending Mockups Reminder (To Add Later)

These two apps currently use custom interactive CSS preview cards and display a **"Mockup Pending — Add Screens Later"** badge in the UI. When you take screenshots/mockups for them, drop them in `assets/mockups/` and update `data/projects.js`:

1. **Bricks Ball – Arcade Game** (`id: bricks-ball`)
   - Current state: Animated CSS Brick-Breaker preview + Play Store link (`com.ahmad.bricksball`).
   - Needed: App screenshots or promotional mockup image(s) in `assets/mockups/bricks-ball/`.
2. **Record Your Attendance** (`id: record-attendance`)
   - Current state: Interactive Attendance Calendar CSS preview + GitHub link (`Ahmed2120/record-attendance`).
   - Needed: App screenshots or promotional mockup image(s) in `assets/mockups/record-attendance/`.

---

## Implemented Features Log

### 2026-12-24 — Initial Modular Portfolio Build
- **Asset Organization (`assets/`)**: Copied CV (`Ahmad_Ashraf_CV.pdf`), profile photos (`ahmad.jpg`, `ahmad2.png`), and mockups for **100 Challenge**, **Ommali**, **Masrofi**, **CROWD**, **Juzur HR**, and **Ha'gar** into `assets/mockups/`.
- **`file://` + HTTP Compatibility Fix (`index.html`, `css/animations.css`, `js/*.js`, `data/*.js`)**: Converted script loading from ES `type="module"` (which browsers block on `file://` due to CORS) to ordered `defer` scripts with a clean `window.PortfolioApp` / `window.PortfolioData` namespace, and scoped `.reveal` hiding to `html.js-ready` so content is always visible even when opened directly from disk.
- **Bilingual Arabic (RTL) & Browser Language Auto-Detection (`js/i18n.js`, `data/profile.js`, `data/projects.js`, `css/tokens.css`, `css/base.css`, `index.html`)**:
  - Auto-detects the visitor's browser language (`navigator.languages` / `navigator.language`) on first visit and opens in Arabic (`dir="rtl"`, `Cairo` font) or English (`dir="ltr"`), with an `AR / EN` toggle persisted in `localStorage`.
  - Translated all UI labels, hero copy, stats, experience, skills, education, contact form, all 8 project cards, and Case Study modals.
- **Work Availability & AI Tools Highlight (`index.html`, `data/profile.js`)**:
  - Updated availability to **On-site • Hybrid • Remote** (`حضوري • هجين • عن بُعد`).
  - Highlighted AI tools & automation (**Claude Code, OpenAI Codex, Prompt Engineering, n8n Workflows, LLM / Voice / Vision APIs**) in the Hero summary, typing roles, and Skills matrix.
- **Warm Cream / Espresso / Caramel Light Theme Default & Arabic Font (`css/tokens.css`, `css/base.css`, `css/projects.css`, `css/sections.css`, `js/theme.js`, `index.html`)**:
  - Set **Light Mode** as the default theme (`data-theme="light"`, `ahmad-portfolio-theme-v2`).
  - Updated light palette to warm cream (`#fdfbf8`), alternating warm sand section bands (`#f5efe6`), deep espresso (`#4b2612`), and burnt caramel (`#b8651b` / `#c27022`) accents, plus a dark espresso/amber gradient frame & radial ring behind the hero portrait.
- **Unclipped Project Card Mockups (`css/projects.css`)**:
  - Switched `.project-card__slide` from `object-fit: cover` (which cropped tall portrait mockups) to `object-fit: contain` inside a `300px` warm-tinted studio container with soft drop-shadow, and locked `.carousel-controls` to `direction: ltr` so prev/next arrows stay consistent in Arabic RTL.
  - Updated Arabic typography to **Readex Pro** & **IBM Plex Sans Arabic** (`--font-ar`).
- **Design System & Themes (`css/tokens.css`, `js/theme.js`)**: Dark-first glassmorphic palette with Light/Dark theme toggle persisted in `localStorage`.
- **Animations & JS Tricks (`css/animations.css`, `js/cursor-effects.js`, `js/scroll-animations.js`, `js/hero-typing.js`)**:
  - Pointer-tracking cursor spotlight glow (desktop, respects `prefers-reduced-motion`).
  - Magnetic hover physics on primary CTA buttons.
  - 3D perspective tilt on project cards and portrait card.
  - Top scroll progress bar, `IntersectionObserver` scroll-reveal animations, animated stat counters, active nav spy, and hero role typewriter.
- **Projects Showcase & Carousels (`data/projects.js`, `js/projects-ui.js`, `css/projects.css`)**:
  - Category filter tabs: `All (8)`, `Personal (5)`, `Company (2)`, `Freelance (1)`.
  - Per-card image carousel with prev/next buttons & indicator dots for multi-screen apps (**Ommali**, **Masrofi**).
  - Custom animated CSS preview placeholders for **Bricks Ball** and **Record Your Attendance** (pending mockups).
- **Case Study Modal & Lightbox (`js/modal.js`, `css/modal.css`)**:
  - Rich modal with full gallery, overview, key features, tech stack, Pro-feature notes, and store/GitHub links.
  - Fullscreen image lightbox with Escape-key and backdrop-click close.
- **CV, Experience, Skills & Contact (`data/profile.js`, `js/main.js`, `js/contact.js`)**:
  - Hydrated Experience timeline, Skills matrix, Education & Certificates from CV.
  - One-click CV download, copy-to-clipboard for email/phone with toast feedback, and `mailto:` contact form.
