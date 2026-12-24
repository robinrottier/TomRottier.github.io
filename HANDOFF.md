# Website Redesign — Developer & AI Agent Handoff

This repository is the static academic website for **Tom Rottier** (`tomrottier.com`), hosted on **GitHub Pages**.

---

## 1. Core Constraints & Principles
- **100% Static, Zero Build Step**: Pure HTML, CSS, and vanilla JavaScript. No bundler, npm pipeline, or Jekyll plugins required.
- **Relative Paths Everywhere**: Every asset and internal link uses relative paths (`styles.css`, `nav.js`, `files/Tom-Rottier-CV.pdf`, and `../../...` inside `research/*/`). This ensures the site works both at a root custom domain (`tomrottier.com`) and under a fork subpath (`robinrottier.github.io/TomRottier.github.io/`).
- **Strictly Authentic Content Only**: Every interactive element and figure on the site uses **Tom's actual work and assets** (his 3D `wing.glb` model, `combined.mp4` sprinting video, `fbd.svg`, `wings.jpg`, `polar.png`, `model.png`, and verified CV data). Do **not** add synthetic/invented physics demos or placeholder telemetry that could be mistaken for his experimental results.

---

## 2. File Structure & Shared System
- **`styles.css`**: Full design system with dual themes (**Field Monograph** light mode & **Wind Tunnel Telemetry** dark mode), typography (`Fraunces`, `Plus Jakarta Sans`, `JetBrains Mono`), responsive grids, figure lightbox, and `@media print` rules for the 2-page A4 CV.
- **`nav.js`**: Injected on every page (derives `root` automatically from its `<script src="...nav.js">` attribute). Renders:
  - Sticky glassmorphic top nav (`About`, `Research`, `Publications`, `Media`, `CV`, `Contact`, `CV PDF ↗`, `GitHub`)
  - Light/dark theme toggle (persisted in `localStorage`)
  - Mobile drawer, reading progress bar, scroll-reveal observer, footer, and click-to-zoom lightbox for images with `data-zoomable`.
- **Main Pages**:
  - `index.html` — Clean editorial typographic hero, profile chips (`Google Scholar`, `ResearchGate`, `ORCID`, `GitHub`), 3 featured research cards, and quick links.
  - `research.html` — Filterable research portfolio (`All`, `Avian Flight`, `Aerodynamics & 3D`, `Terrestrial Locomotion`).
  - `publications.html` — Live fetch from `https://tomrottier.com/cv/publications.html` with keyword search filter, skeleton loader, and fallback UI.
  - `media.html` — Live fetch from `https://tomrottier.com/cv/media.json` with `Featured` / `All Coverage` toggle and search.
  - `cv.html` — Web CV matching the site design, with Download PDF, Open PDF, and Print buttons.
  - `files/Tom-Rottier-CV.pdf` — Generated directly from `cv.html` (**exact 2-page A4 PDF**). Placed in `files/` rather than `cv/` so it does not collide with Tom's separate `tomrottier.com/cv/` repo.
  - `contact.html` — Direct email (`tomrottier@outlook.com`) with copy button and verified academic/code profile links.
- **Research Project Pages**:
  - `research/flight-dynamics/index.html` — Unpowered avian landing dynamics + zoomable `fbd.svg` + *Proc. R. Soc. A* (2026) links.
  - `research/wing-modelling/index.html` — `WingModels.jl` / `WingModelsBuilder.jl` + interactive `<model-viewer>` studio for `wing.glb` (camera presets, auto-rotate, exposure, `.glb` download) + zoomable `wings.jpg` and `polar.png`.
  - `research/sprinting/index.html` — 7-segment sprinting model + slow-motion/frame-stepping video player for `combined.mp4` (`0.15×`–`1×`, `±1f`, timeline scrubber, toggleable labels) + zoomable `model.png`.

---

## 3. Keeping `cv.html` and `files/Tom-Rottier-CV.pdf` in Sync
Whenever `cv.html` is updated, keep it **strictly ≤ 2 A4 pages** (never spilling onto page 3) and regenerate `files/Tom-Rottier-CV.pdf` directly from `cv.html`:
- **In browser**: Open `cv.html` → click **Print** → **Save as PDF** (A4, no headers/footers).
- **Via headless Chrome (Windows PowerShell)**:
  ```powershell
  & "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe" `
    --headless=new --disable-gpu --no-pdf-header-footer `
    --print-to-pdf="files\Tom-Rottier-CV.pdf" `
    "file:///$((Get-Location).Path -replace '\\','/')/cv.html"
  ```
- Verify both pages visually after regenerating to ensure bullet text stays clear of the right-hand dates column (`.cv-entry .cv-bullets` right padding in `styles.css`).

---

## 4. Pending TODOs for Tom
1. **Add LinkedIn URL**: Uncomment and fill in the LinkedIn block in `contact.html`, and optionally add LinkedIn to `cv.html`, `index.html`, and `nav.js` (then regenerate `files/Tom-Rottier-CV.pdf`).
2. **Add Completed PhD Thesis**: Once the thesis link/DOI is live, add it to `index.html`, `cv.html` (and regenerate `files/Tom-Rottier-CV.pdf`), and `research.html`.
3. **Optional Personal Hero Visual**: `index.html` currently uses a clean typographic hero so Tom can add a personal photo, figure, or visual of his own choosing.
4. **Optional Additional Research Pages**: His CV includes two other published/preprint studies (*Border collie jumping & tail biomechanics*, `bioRxiv` 2022, covered by *The Guardian*; and *Soft-bodied gliding geckos*, *Advanced Intelligent Systems* 2022) that could be added to `research.html` later.
5. **Clean up before merging to main**: Remove `HANDOFF.md` before opening the final Pull Request to `TomRottier/TomRottier.github.io` if you don't want it in the public repo.

---

## 5. Git Branching Workflow (Fork Preview → Main Repo)
- **`redesign` branch**: Active development branch with `CNAME` (`tomrottier.com`) untouched. Use this branch to open a clean Pull Request to `TomRottier/TomRottier.github.io:main`.
- **`preview` branch**: Identical to `redesign` except `CNAME` is removed so GitHub Pages on the fork serves cleanly at `https://robinrottier.github.io/TomRottier.github.io/`.
- **Local preview note**: Opening `index.html` via `file://` works for most pages, except `wing.glb` (CORS-blocked on `file://`). Run `python -m http.server 8000` to preview everything locally.
