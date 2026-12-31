<div align="center">
  <img src="./public/favicon.svg" alt="valenceExchange mark" width="72" />

  <h1>valenceExchange — Binary Generative Art Exhibition</h1>

  <p>
    <strong>A generative art showcase by Kinetik Archive built on two values and nothing else—pairing procedural Simplex-noise Canvas 2D fields, a triple-monitor Exhibition Stage, GSAP choreography, and Lenis smooth scrolling.</strong>
  </p>

  <p>
    <a href="https://annorisfdez.github.io/valence-exchange/">
      <img src="https://img.shields.io/badge/Live%20Demo-annorisfdez.github.io%2Fvalence--exchange-5B00FF?style=for-the-badge&labelColor=0F0F12" alt="Live Demo" />
    </a>
    &nbsp;
    <a href="https://github.com/annorisfdez/valence-exchange">
      <img src="https://img.shields.io/badge/GitHub-annorisfdez%2Fvalence--exchange-F5F3FF?style=for-the-badge&labelColor=0F0F12" alt="GitHub Repository" />
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Vite-6-0F0F12?style=for-the-badge&logo=vite&logoColor=F5F3FF" alt="Vite 6" />
    <img src="https://img.shields.io/badge/Canvas%202D-Generative%20Art-5B00FF?style=for-the-badge&logoColor=F5F3FF" alt="Canvas 2D" />
    <img src="https://img.shields.io/badge/GSAP-3.13-88CE02?style=for-the-badge&logo=greensock&logoColor=0F0F12" alt="GSAP" />
    <img src="https://img.shields.io/badge/Lenis-Smooth%20Scroll-0F0F12?style=for-the-badge&logoColor=F5F3FF" alt="Lenis" />
    <img src="https://img.shields.io/badge/GitHub%20Pages-Live-5B00FF?style=for-the-badge&labelColor=0F0F12" alt="GitHub Pages" />
  </p>
</div>

---

<div align="center">
  <a href="https://annorisfdez.github.io/valence-exchange/">
    <img src="./valence-exchange-demo.gif" alt="valenceExchange animated generative art preview" width="100%" />
  </a>
  <br />
  <sub><em>Live exhibition preview — <a href="https://annorisfdez.github.io/valence-exchange/">open the generative gallery</a>.</em></sub>
</div>

---

## What It Does

**valenceExchange** is an interactive generative art exhibition exploring a single constraint: **two values that swap positions and contaminate each other, yet never merge**. Powered by a seeded procedural **Noise field engine** (`src/field.js`) and a synchronized multi-monitor **Exhibition Stage** (`src/exhibitionStage.js`), the site unfolds as a stark, brutalist editorial essay—combining real-time **Canvas 2D** rendering, **GSAP** `ScrollTrigger` + `SplitText` typography, and **Lenis** inertial scrolling.

---

## What Problem It Solves

Generative art demos are frequently presented as isolated, context-free canvases with no narrative or curatorial rhythm. **valenceExchange** bridges **creative coding and museum-grade editorial design**—explaining its algorithmic rules visually across live interactive monitors, typographic chapters (`01 Concept`, *One rule, four verbs*, *The alphabet changes, the rule stays*), and a **Flux** gallery sequence.

---

## Who It's For

- **Generative artists and creative coders** interested in minimalist two-value noise systems and deterministic visual alphabets.
- **Exhibition curators and design studios** exploring brutalist, gallery-inspired digital storytelling layouts.
- **Frontend developers** studying offscreen **Canvas 2D** buffer rendering, `ResizeObserver`-aware stages, and **GSAP + Lenis** scroll orchestration.

---

## Key Features

- **Deterministic Seeded Noise Engine (`src/field.js`):** Implements a fast seeded PRNG and smooth gradient noise generator driving crisp two-value fields without external shader dependencies.
- **Triple-Monitor Exhibition Stage (`src/exhibitionStage.js`):** Renders three independent offscreen canvas buffers (`270×480`) running distinct visual alphabets (`MODES.cmp`, `MODES.bin`, `MODES.plus`) with custom grid density and noise scale.
- **Visibility-Aware Rendering Loop:** Tracks canvas visibility and pause state so offscreen monitors never waste GPU or CPU cycles when scrolled away.
- **Brutalist Editorial Chapters:** Guides visitors smoothly through conceptual statements, live rule comparisons, interactive value swaps, and the **Flux** visual triptych.
- **GSAP ScrollTrigger & SplitText Motion:** Pairs crisp Swiss-style editorial typography with paced scroll choreography and **Lenis** momentum scrolling.
- **Responsive Static Build:** Built with Vite (`base: './'`) for fast, self-contained deployment on GitHub Pages.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Build Tool** | Vite 6 (`base: './'`, ES modules) |
| **Generative Graphics** | HTML5 Canvas 2D, seeded PRNG, gradient noise (`src/field.js`), offscreen buffers (`src/exhibitionStage.js`) |
| **Motion & Typography** | GSAP 3.13 (`ScrollTrigger`, `SplitText`) |
| **Smooth Scrolling** | Lenis 1.1 |
| **Styling** | Custom CSS3 brutalist grid (`src/style.css`) |
| **Hosting** | GitHub Pages (zero-backend static deployment) |

---

## Live Demo

Visit the live generative exhibition here: **[https://annorisfdez.github.io/valence-exchange/](https://annorisfdez.github.io/valence-exchange/)**

**What to try:**
1. Watch the **hero generative field** evolve continuously as two contrasting values swap dominance across the grid.
2. Scroll to the **Exhibition Stage** to compare all three live monitors side-by-side (`cmp`, `bin`, and `plus` glyph modes) running at different noise scales.
3. Explore the **value picker** section and scroll into the **Flux** triptych to see how changing only the alphabet transforms the entire piece.

---

## How to Install & Run Locally

### Option 1 — Run locally with Bun (matches `bun.lock`)

```bash
git clone https://github.com/annorisfdez/valence-exchange.git
cd valence-exchange
bun install
bun run dev
```

### Option 2 — Run locally with npm

```bash
git clone https://github.com/annorisfdez/valence-exchange.git
cd valence-exchange
npm install
npm run dev
```

Open `http://localhost:5177` in your browser (configured in `vite.config.js`). For a production preview, run `bun run build && bun run preview` (or `npm run build && npm run preview`).

---

## Key Screenshots

### Live Exhibition Walkthrough

| Desktop Hero (`1440×900`) | Concept & Rule Explanation |
| :---: | :---: |
| <img src="./assets/showcase/01-hero.png" alt="valenceExchange desktop hero" width="420" /> | <img src="./assets/showcase/02-mid-top.png" alt="valenceExchange concept section" width="420" /> |

| Triple-Monitor Stage & Alphabet | Flux Gallery & Footer |
| :---: | :---: |
| <img src="./assets/showcase/03-mid-bottom.png" alt="valenceExchange exhibition stage" width="420" /> | <img src="./assets/showcase/04-footer.png" alt="valenceExchange flux and footer" width="420" /> |

<div align="center">
  <p><strong>Mobile View (<code>390×844</code>)</strong></p>
  <img src="./assets/showcase/05-mobile.png" alt="valenceExchange mobile layout" width="280" />
</div>

### Flux Study Plates

| Flux I (`flux-1.png`) | Flux II (`flux-2.png`) | Flux III (`flux-3.png`) |
| :---: | :---: | :---: |
| <img src="./public/media/flux-1.png" alt="valenceExchange Flux plate 1" width="260" /> | <img src="./public/media/flux-2.png" alt="valenceExchange Flux plate 2" width="260" /> | <img src="./public/media/flux-3.png" alt="valenceExchange Flux plate 3" width="260" /> |

---

## What I Learned Building It

- **Offscreen canvas composition:** Rendering multiple generative simulations to compact offscreen buffers (`270×480`) keeps frame times silky smooth when composited onto a full-bleed stage.
- **Designing with strict constraints:** Restricting the entire visual language to **two values** forced cleaner contrast, sharper noise scaling, and stronger typographic rhythm.
- **Seeded determinism:** Using a deterministic PRNG (`Mulberry/SplitMix`-style mixing) makes generative fields reproducible across monitors and viewports.
- **Pausing hidden work:** Gating `requestAnimationFrame` work behind visibility state prevents idle CPU drain on long editorial scroll pages.

---

## Project Status & Future Improvements

**Current status:** Live, responsive, and deployed on GitHub Pages with smooth desktop and mobile rendering and zero backend dependencies.

**Planned improvements:**
- **Seed URL sharing** so visitors can bookmark and exchange exact palette + noise configurations.
- **PNG/SVG frame export** directly from any of the three live exhibition monitors.
- **Interactive grid density & speed sliders** inside a collapsible studio inspector panel.
- **Reduced-motion mode** offering static high-contrast poster snapshots on demand.
