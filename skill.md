---
name: coderkube-ui
description: >-
  Build, extend, and style web pages, sections, and interactive components for
  CoderKube Technologies matching the exact visual system, CSS tokens,
  Inter Tight typography, and GSAP + ScrollTrigger + Lenis motion choreography
  defined in index.html and design.md.
---

# CoderKube UI Implementation Skill (`skill.md`)

Use this skill whenever creating a new page, landing section, case study view, or interactive component for **CoderKube Technologies** so it matches [index.html](index.html) and [design.md](design.md) seamlessly.

---

## 1. Core Stack & Setup Boilerplate

Every standalone HTML page must preserve the exact zero-bloat stack from `index.html`:

1. **Viewport & Font Head**:
   ```html
   <meta charset="utf-8">
   <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
   <link rel="preconnect" href="https://fonts.googleapis.com">
   <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
   <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600&family=Inter+Tight:wght@400;500;600;700&display=swap" rel="stylesheet">
   ```
2. **Design Tokens (`:root`)**:
   Copy the exact `:root` tokens and base rules—never introduce unapproved hex colors or font families (`--hw: 'Caveat', cursive` is used only for `.bridge em` handwritten labels):
   ```css
   :root {
     --bg: #fff;
     --fg: #141414;
     --mute: #6f6f6a;
     --line: #e6e6e2;
     --ac: #2438ff;
     --ac2: #ff5a1f;
     --f: 'Inter Tight', system-ui, sans-serif;
     --d: 'Inter Tight', system-ui, sans-serif;
     --hw: 'Caveat', cursive;
     box-sizing: border-box;
     padding-top: env(safe-area-inset-top, 0px);
     padding-bottom: env(safe-area-inset-bottom, 0px);
   }
   ```
3. **Dependencies (Before Closing `</body>`)**:
   - `https://cdn.jsdelivr.net/npm/lucide@0.468.0/dist/umd/lucide.min.js` (single icon library; invoke `lucide.createIcons({ attrs: { 'stroke-width': 1.85 } })` after template renders)
   - `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js`
   - `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js`
   - `https://cdn.jsdelivr.net/npm/lenis@1.1.14/dist/lenis.min.js`

---

## 2. Step-by-Step Workflow for New Pages or Sections

### Step 1: Establish Page Chrome
- Include the Bitwip-inspired pill-morph `nav` (`#main-nav` with `CoderKube/` `--ac2` superscript `/`, underline-animated links, compact theme `.cta.nav-cta` `Get a quote` pill with `.btn-ico`, morphing into centered frosted `.nav.is-pill` on `scrollY > 60` + `.on-dark` inversion over dark sections, and mobile `.nav-burger` + `#menu` overlay).
- Include `#noise` (fixed SVG `<feTurbulence>` grain at `z-index: 0` behind `z-index: 1` sections), `#bar` (top scroll progress line), `.scroll-indicator` (`#rail` velocity-reactive right-edge tick wave on `>960px`, switching on `[data-nav-theme="dark"]`), and `#cur` (drag cursor on mobile/fallback `[data-cur]` tracks).
- End every page with the dark rounded `.cta-big` (`#dots` interactive `<canvas>`, `data-nav-theme="dark"`) and the editorial `<footer>` featuring `.ft-logo-slot`, `.ft-cols`, and the character-animated `.ft-display` bold `Inter Tight` wordmark.

### Step 2: Structure Sections Using Editorial Rhythm
- Use `5vw` horizontal gutters everywhere.
- Alternate generous whitespace (`10vh`–`14vh` vertical padding) with `1px solid var(--line)` dividers, `.bridge` strips (combining `--hw` `Caveat` handwritten `Next: ...` labels with `.bridge-svg` scroll-drawn connectors), and alternating `.sheet-dark` / `.sheet-light` (`--sheet-r` rounded top corners) layered transitions.
- Begin every major section with `.lbl` (orange `8px` dot + numbered `<em>01</em> · ...` uppercase eyebrow) followed by `<h2 class="big">...</h2>`.

### Step 3: Apply Signature Components (Do Not Reinvent)
Choose from the established component primitives in `design.md`:
- **Primary Action**: `<a class="cta" href="...">Label <span class="btn-ico"><i data-lucide="arrow-right"></i></span></a>` (dark pill shifting to `--ac` with `-45deg` icon rotation).
- **Icons**: Always use Lucide `<i data-lucide="..."></i>` (`arrow-right`, `arrow-left`, `arrow-up-right`, `arrow-down`, `arrow-up`, `star`, `plus`, `menu`, `x`, and service emblems) initialized via `lucide.createIcons()` instead of raw HTML Unicode arrows or hand-coded UI icon SVGs.
- **Secondary Action / Filter**: `<button class="pill">` or `.tabs button` / `.opt` (`border-radius: 99px`; `.on` inverts to `--fg` fill with `#fff` text).
- **Feature Cards**: `.bento` grid (`.bt`) using `--ac` (`.b1`), `#ffe6d9` (`.b2`), `#e2efdc` (`.b3`), `#fff` + `1px solid var(--line)` (`.b4`), `#141414` (`.b5`), or `#e3e6ff` (`.b6`) with `24px` radius and cursor-tracked radial sheen (`--x`, `--y`).
- **Showcase Cards & Work Piste**: `.work.sheet-dark.piste` switches to desktop `.is-pilote` vertical-scroll horizontal scrubbing (`[data-piste]`, `.piste-intro`, `.piste-rail`, `[data-piste-bar]`, `.wc-end`); `.wc` cards house `3/3.6` pastel `.wc-img` frames (`.c1`–`.c4`), pure CSS `.mock` / `.mock.br` device frames, and pointer-originated `.rv` `clip-path: circle()` curtains.
- **Expandable & Tabbed Lists**: `.svc-wrap` (`.svc-list` buttons paired with sticky `.svc-stage` on desktop and `.svc-mob` inline expansion on mobile), `.tabs` (`role="tablist"` + `.stk-grid` `.stk-card` tiles), or native `<details>/<summary>` (with CSS `::details-content` + `interpolate-size: allow-keywords`) for `.faq` Q&A.
- **Data-Driven Rendering**: Store structured copy (headlines, services, reviews, stack tabs, process steps, brief options) in clean JS arrays/objects and render DOM templates consistently before initializing GSAP triggers.

### Step 4: Wire GSAP, ScrollTrigger & Lenis Choreography
1. Detect reduced motion first:
   ```js
   const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
   gsap.registerPlugin(ScrollTrigger);
   gsap.defaults({ ease: 'power3.out' });
   ScrollTrigger.config({ ignoreMobileResize: true });
   ```
2. Initialize Lenis only when `!RM`, syncing `lenis.on('scroll', ScrollTrigger.update)` with `gsap.ticker` and `lagSmoothing(0)`.
3. **Word-Mask Reveals**: Split `h2.big` into `.mask > span` words and animate `yPercent: 115 -> 0` with `power4.out` and `stagger: .05` at `start: 'top 90%'`.
4. **Reflow Synchronization**: Call `ScrollTrigger.refresh()` after accordion toggles (delayed to match transition), `<details>` toggles, `window.load`, and `document.fonts.ready`. Run `ScrollTrigger.sort()` after registering all triggers.
5. **Pointer & Hover Effects**: Always guard `#cur`, `.hero:after` spotlight, card sheens, and magnetic `.cta,.pill` pulls behind `matchMedia('(hover:hover)').matches` and CSS `@media (hover: none)`.
6. **Reduced Motion**: Gate all GSAP scroll reveals, Lenis smooth scroll, and `<canvas>` loops behind `!RM` (`prefers-reduced-motion: reduce`) so elements are never left at `opacity: 0`.

### Step 5: Brand Voice & Copy Rules
- Keep headlines concise, punchy, and outcome-oriented (`Innovative Website Development for Businesses`, `Built on trust, delivered with craft`).
- Use real CoderKube proof points where relevant: founded in `2015`, `10+` years of excellence, `500+` projects done, `300+` satisfied clients, `50+` working strength, Clutch Top Developer Award (`2019`), 5-star ratings on Clutch, Upwork, PeoplePerHour, and SelectedFirms, and office in Adajan, Surat, Gujarat (working globally + Australia).
- **Icons**: Use Lucide Icons (`data-lucide`) for all UI icons, arrows, and stars; reserve plain typographic characters (`/` and `·`) strictly for text dividers.

---

## 3. Strict Guardrails & Anti-Patterns

- **Never** load Tailwind, Bootstrap, or jQuery alongside Lucide + GSAP + Lenis.
- **Never** break the light `#ffffff` ground / `#141414` ink / `#2438ff` cobalt / `#ff5a1f` orange hierarchy with random gradients or drop shadows (only `.mock` uses `box-shadow: 0 30px 60px rgba(20,20,20,.25)`).
- **Never** leave `ScrollTrigger` positions unrefreshed after dynamic DOM height changes.
- **Never** trap touch users or keyboard users: use native `<button>` controls for services and tabs (`role="tablist"` / `role="tab"` with arrow-key navigation), keep `:focus-visible` `2px solid var(--ac)` outlines, and ensure `@media (prefers-reduced-motion: reduce)` disables animations cleanly without hiding content at `opacity: 0`.

---

## 4. Verification Checklist Before Finishing

- [ ] `--bg`, `--fg`, `--mute`, `--line`, `--ac`, `--ac2` and `'Inter Tight'` match `design.md` exactly.
- [ ] All `h2.big` headings animate via `.mask > span` without clipping descenders (`.mask` padding/margin compensation intact).
- [ ] Desktop (`>900px`), tablet (`<=820px`), and mobile (`<=600px`) layouts stack cleanly with zero horizontal overflow (`overflow-x: hidden`).
- [ ] Hover-only elements (`#cur`, `.hero:after` spotlight, card sheens, magnetic pills) degrade cleanly on `@media (hover: none)`.
- [ ] `prefers-reduced-motion: reduce` leaves all text visible and interactive controls functional.
- [ ] `ScrollTrigger.refresh()` runs after fonts load and after any collapsible height change.

