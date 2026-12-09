# CoderKube Design System (`design.md`)

> Derived directly from [index.html](index.html). This document specifies the exact visual language, tokens, typography, layout rules, components, and motion choreography of the CoderKube Technologies web UI.

---

## 1. Design Philosophy & Aesthetic Direction

- **Brand Positioning**: CoderKube Technologies — a web design, web development, and mobile app development agency founded in 2015 in Adajan, Surat, India, working globally.
- **Visual Direction**: High-contrast, Swiss-editorial, motion-driven agency showcase. Generous viewport whitespace (`#ffffff`), razor-sharp `1px` structural hairlines (`#e6e6e2`), oversized tight-tracked display typography (`Inter Tight`), electric cobalt primary accents (`#2438ff`), warm vermilion-orange highlights (`#ff5a1f`), and restrained pastel surface blocks (`#e3e6ff`, `#ffe6d9`, `#e2efdc`, `#ebe9e4`).
- **Zero-Bloat Architecture**: Single-file semantic HTML + vanilla CSS + vanilla JS with CDN-loaded **GSAP 3.12.5**, **ScrollTrigger 3.12.5**, **Lenis 1.1.14**, and **Lucide Icons 0.468.0** (`lucide.createIcons()`). No CSS frameworks or external raster assets—all UI arrows, stars, service emblems, and interactive icons use Lucide SVGs alongside bespoke inline SVG card illustrations, CSS device mockups, and HTML5 `<canvas>` particle physics.

---

## 2. Color Tokens & Surface Palette

### Core CSS Variables (`:root`)

| Token | Value | Role |
| :--- | :--- | :--- |
| `--bg` | `#ffffff` | Primary canvas ground, nav background base, card fills, light pill invert |
| `--fg` | `#141414` | Primary ink, CTA pill fill, dark bento card, case study reveal curtain, closing CTA block, device bezel |
| `--mute` | `#6f6f6a` | Secondary body copy, `.lbl` section tags, metadata, subtitles, legal footer |
| `--line` | `#e6e6e2` | `1px` structural dividers (nav bottom, marquees, accordions, cards, FAQ, process columns, footer top) |
| `--ac` | `#2438ff` | **Primary Accent (Electric Cobalt)**: focus rings, `#bar` scroll bar, `#cur` cursor, `.cta:hover`, `.row:hover`, `.b1` bento card, `.out` brief card, bridge SVG stroke, link hover |
| `--ac2` | `#ff5a1f` | **Secondary Accent (Warm Orange)**: wordmark `/` superscript, `.lbl:before` dot, 5-star ratings, process step indices (`01`–`05`), case study reveal button `.go b`, mockup CTA bar |

### Extended Surface & Semantic Colors

| Context | Value | Usage |
| :--- | :--- | :--- |
| Live Availability Dot | `#2ab36b` | Pulsing `8px` status dot in hero `.meta i` |
| Muted Marquee Text | `#bdbdb6` | Non-emphasized items in primary `.mq span` |
| Case Study Copy | `#3b3b38` | 4-line clamped summary text `.wc p` |
| Dark Card Text | `#f5f5f4` | Text inside `.b5` dark bento card; `rgba(245,245,244,.25)` idle canvas dots |
| Active Canvas Dot | `#8b97ff` | Interactive dot-matrix highlight near cursor in `#dots` |
| Frosted Nav Surface | `rgba(255,255,255,.86)` | Fixed navbar with `backdrop-filter: blur(14px)` |
| Accordion Hover Fill | `#f2f3ff` (`#eef0ff` active) | Upward `clip-path: inset(...)` row highlight on `.svc-item:hover:before` |
| Soft Indigo / Periwinkle | `#e3e6ff` | Fullscreen `#menu` drawer, case study `.c1`, bento `.b6` |
| Soft Peach | `#ffe6d9` | Case study `.c2`, bento `.b2` |
| Soft Mint / Sage | `#e2efdc` | Case study `.c3`, bento `.b3` |
| Warm Stone | `#ebe9e4` | Case study `.c4` |
| Control Bar Surface | `#fafaf8` | Segmented `.tabs` container and `.stk-meta` context strip |
| Stack Mark Surface | `#f3f4ff` | `.stk-mark` monogram badge background (inverts to `--ac` on hover) |
| Mockup Gradient | `linear-gradient(135deg, #2438ff, #8fa0ff)` | Hero media block inside `.mock i`; skeleton lines use `#303030` |
| Service Stage Tints | `#f4f5ff`, `#fff5f0`, `#f2f7f0`, `#f6f1ff`, `#fff9ec`, `#eff8fb`, `#fff1f5`, `#f5f4f1`, `#f2f4ff` | Subtle background transitions per active service in `.svc-stage` |

---

## 3. Typography

- **Typeface**: `'Inter Tight', system-ui, sans-serif` (Google Fonts weights `400`, `500`, `600`, `700`) assigned to `--f` (body) and `--d` (display); `'Caveat', cursive` (`500`, `600`, `--hw`) reserved strictly for handwritten `.bridge em` navigation labels (`Next: Tech Stack`, `Next: How we work`, `Next: Reviews`).
- **Base Body**: `400 17px/1.55 var(--f)` with `-webkit-font-smoothing: antialiased`.
- **Shared Display Class (`.big`)**: `font-weight: 500; letter-spacing: -.04em; line-height: 1.08;` (`padding: .14em .06em .22em` on `.mask` prevents ascender/descender/side clipping).

### Type Scale

| Element / Selector | Font Size | Weight | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- |
| Preloader Counter (`#pre b`) | `clamp(6rem, 24vw, 22rem)` | `500` | `.78` | `-.06em` |
| Footer Wordmark (`.ft-word`) | `clamp(3rem, 14.5vw, 16rem)` | `700` | `.86` | `0` (`Inter Tight`) |
| Bento Hero Metric (`.b1 b`) | `clamp(7rem, 17vw, 15rem)` | `500` | `.9` | `-.06em` |
| Work Heading (`.wk-head h2`) | `clamp(2.8rem, 9vw, 9rem)` | `500` | `1.02` | `-.045em` |
| Achievement Figures (`.ach-val`) | `clamp(3rem, 7.2vw, 6.2rem)` | `500` | `.88` | `-.06em` |
| Reviews Heading (`.rev-head h2`) | `clamp(2.4rem, 7vw, 6.6rem)` | `500` | `1.02` | `-.045em` |
| Hero Headlines (`.hero h1`) | `clamp(2.6rem, 7.4vw, 7.6rem)` | `500` | `1.02` | `-.045em` |
| Section Display H2 (`.svc`, `.stk`, `.proc`, `.faq`, `.cfg`, `.why`) | `clamp(2.4rem, 7vw, 7rem)` | `500` | `1.02` | `-.045em` |
| Closing CTA Heading (`.cta-big h2`) | `clamp(2.2rem, 6.4vw, 6.4rem)` | `500` | `1.02` | `-.045em` |
| Bento Metric (`.bt b`) | `clamp(3.2rem, 7vw, 6.5rem)` | `500` | `.9` | `-.06em` |
| Mobile Menu Links (`#menu a`) | `clamp(2.4rem, 11vw, 5rem)` | `500` | `1.12` | `-.04em` |
| Primary Marquee (`.mq span`) | `clamp(2rem, 5vw, 4.4rem)` | `500` | — | `-.045em` |
| About Split Copy (`.about h2`) | `clamp(1.8rem, 4vw, 3.8rem)` | `500` | `1.08` | `-.04em` |
| Service Row Header (`.row > header`) | `clamp(1.5rem, 3.6vw, 3.2rem)` | `500` | — | `-.04em` |
| Bridge Copy (`.bridge p`) | `clamp(1.5rem, 3.2vw, 2.8rem)` | `500` | `1.1` | `-.04em` |
| Process Step H3 (`.stp h3`) | `clamp(1.8rem, 2.8vw, 2.6rem)` | `500` | `1` | `-.04em` |
| Brief Output / FAQ Summary | `clamp(1.3rem, 2.6vw, 2.3rem)` | `500` | `1.15` | `-.03em` |
| Bento H3 / Case Study H3 | `clamp(1.5rem, 2.4vw, 2.2rem)` | `500` | `1`–`1.05` | `-.04em` |
| Lead Subtitles (`.hero p.sub`, `.body p.t`) | `19px` | `400` | `1.55` | `0` |
| Body / Reviews (`.q p`) | `17px` | `400` | `1.55` | `0` |
| Nav / Labels / Pills / Body Chips | `15px` | `400`–`500` | `1.55` | `0` |
| Meta / Badges / Legal / Counts | `13px`–`14px` | `400`–`500` | `1.4`–`1.5` | `0` |

---

## 4. Layout, Spacing & Responsive Rules

- **Horizontal Gutter**: `5vw` across all sections, navbar, work head/track/foot, bridges, and footer (`4vw` in `#pre`).
- **Vertical Rhythm**:
  - Hero: `min-height: 100svh; padding: 124px 5vw 36px`
  - Standard Sections (`.why`, `.work`, `.svc`, `.stk`, `.proc`, `.stats`, `.rev`, `.faq`, `.cfg`): `clamp(70px, 10vh, 110px)` vertical padding separated by `1px solid var(--line)` top borders
  - About Section (`.about`): `clamp(90px, 14vh, 150px) 5vw clamp(64px, 10vh, 110px)`
  - Contact Canvas CTA (`.cta-big`): `clamp(100px, 16vh, 160px) 5vw clamp(80px, 12vh, 120px)`
  - Bridge Connectors (`.bridge`): `clamp(42px, 6.5vh, 76px) 5vw`
  - Footer: `8vh 5vw 36px`
- **Safe Area & Anchor Offset**: `padding-top/bottom: env(safe-area-inset-*, 0px)` on `:root`; `top: env(safe-area-inset-top, 0px)` on fixed `nav`; `scroll-padding-top` and `scroll-margin-top: calc(76px + env(safe-area-inset-top, 0px))` on `section[id], header[id]`.
- **Breakpoints**:
  - `min-width: 900px`: `.stats` grid expands from `2` columns (`1fr 1fr`) to `4` columns (`repeat(4, 1fr)`).
  - `max-width: 960px`: `#rail` fixed right-side progress dots hide; `.svc-wrap` switches from 2-column sticky stage (`1.05fr .95fr`) to single-column inline expandable rows (`.svc-mob`), hiding `.svc-stage`.
  - `max-width: 860px`: Desktop `nav ul` and `nav .pill:not(.burger)` hide; `.burger` becomes visible.
  - `max-width: 820px`:
    - `.bento` collapses from `4` columns to `2` columns; `.b1,.b4,.b5,.b6` span `2` columns; `.b1` resets `grid-row: auto; min-height: 280px`.
    - `.cfgbox` collapses from `1.2fr 1fr` to `1fr`.
    - `.wk-head`, `.svc-head`, and `.stk-head` switch to vertical stacks (`align-items: flex-start`), `.cnt` left-aligned.
  - `max-width: 640px`: `.tabs` spans `100%` (`border-radius: 20px`); `.stk-grid` tiles tighten to `minmax(152px, 1fr)`.
  - `max-width: 600px`: `.bridge em` hides.
  - `max-width: 540px`: `.svc-cnt` capability count pills hide inside `.svc-item`.
  - `@media (hover: none)`: `#cur` is hidden (`display: none`).
  - `@media (prefers-reduced-motion: reduce)`: All CSS animations/transitions disabled (`!important`), Lenis disabled, preloader bypassed, marquee/canvas loops disabled, and GSAP scroll reveals skipped so all content stays visible.

---

## 5. Component Specifications

### Global Chrome & Navigation
1. **Preloader (`#pre`)**: Fixed fullscreen white overlay (`z-index: 100`) displaying a `0`→`100` animated counter on the bottom-left, agency tagline on the bottom-right, and a synchronized bottom cobalt `#pre-line` progress bar (`scaleX: 0 -> 1`), sliding upward (`yPercent: -100`) on completion.
2. **Scroll Progress Bar (`#bar`)**: `3px` top bar (`z-index: 95`), `background: var(--ac)`, scaled horizontally via ScrollTrigger scrub.
3. **Pill-Morph Glass Header (`#main-nav`, `.nav`)**: Full-width frosted bar at rest (`Logo CoderKube/` with `--ac2` `/`, 7 links with underline wipe, compact theme-matched `.cta.nav-cta` pill `Get a quote` with circular Lucide arrow badge) that morphs into a centered frosted capsule (`nav.is-pill` when `scrollY > 60` on desktop `>900px`) using dynamic `--pill-w`, `--pill-dl`, and `--pill-dr` transforms, and inverts to dark capsule (`.on-dark`) over `[data-nav-theme="dark"]` / `.cta-big` sections. Below `900px`, switches to `.nav-burger` (animated Lucide `menu`/`x`) + `#menu` overlay.
4. **Mobile Menu Overlay (`#menu`)**: Fixed `#e3e6ff` sheet (`z-index: 49`) revealed via `clip-path: circle(0% -> 150% at calc(100% - 60px) 40px)`.
5. **Right-Side Tick Indicator (`#rail`, `.scroll-indicator`)**: Fixed right-edge vertical stack of `35` hairline `1px` ticks (Microdose-inspired ruler wave) with velocity-reactive width expansion (`22px`/`38px` up to `48px`), cobalt active peak (`#2438ff`), automatic dark-section inversion (`data-nav-theme="dark"`), floating `.rail-readout` section pill, and click/drag scroll scrubbing (hidden `<=960px`).
6. **Floating Custom Cursor (`#cur`) & Background Grain (`#noise`)**:
   - `#cur`: `92px × 92px` cobalt circle (`Drag`) active on drag carousels (`<=900px` mobile/fallback `[data-cur]`) on hover devices, hidden (`display: none`) on `@media (hover: none)`.
   - `#noise`: Fixed SVG `<feTurbulence>` Data-URI grain layer (`z-index: 0; opacity: .038; pointer-events: none`) sitting strictly behind all content sections (`z-index: 1`) on the `#ffffff` body ground.

### Signature Buttons & Labels
- **Section Label (`.lbl`)**: `14px` uppercase tracked (`0.04em`), `--mute`, prefixed by an `8px` `--ac2` dot (`::before`) and numbered index (`01`–`10` in `<em>`).
- **Layered Sheet Junctions (`.sheet-dark`, `.sheet-light`)**: Bitwip-inspired stacked transitions with `--sheet-r: clamp(24px, 3.2vw, 42px)` rounded top corners (`border-radius: var(--sheet-r) var(--sheet-r) 0 0`) that subtly flatten to `0` via scroll scrub as sections enter. `.sheet-dark` (`#141414`) carries `data-nav-theme="dark"` so `.scroll-indicator` and `.nav.is-pill` invert automatically.
- **Primary CTA (`.cta`)**: Pill (`border-radius: 99px`), `background: var(--fg)`, `#fff` text (`14.5px`), `padding: 5px 5px 5px 20px`, containing a `34px` white circular arrow badge (`<span class="btn-ico"><i data-lucide="arrow-right"></i></span>`, `14px` icon, `1.65px` stroke). On hover: background shifts to `--ac` and `.btn-ico svg` rotates `-45deg`. Magnetic pointer pull + elastic release on hover devices.
- **Secondary Outlined Pill (`.pill`, `.tabs button`, `.opt`)**: `1px solid` border, `border-radius: 99px`. `.tabs button.on` / `.opt.on` invert to `--fg` fill with `#fff` text.

### Section & Interactive Components
- **Hero (`.hero`, `#hero-scene`, `#hero-deck-stage`)**: `500svh` sticky container (`440svh` `<=900px`, auto height under `RM`) housing a `100svh` `.hero-scene`. At rest (`p=0`), `#hero-deck-stage` places the 4 layered `6:3` cards (`.hd-back` + `#hd-front`) strictly inside the inline `#mj-hole` gap between `CODE` and `MEETS`. Driven by a damped `scrub: 0.65` ScrollTrigger tween (`0→0.22`), the stack expands smoothly with quintic easing into a centered, generously margined card (`ew × eh`, leaving light `#ffffff` + `#noise` ground visible around all sides including above/below the pill header) with persistent rounded corners (`16px` → `24px–32px`) and layered back edges peeking beneath. Holds completely still across 4 smooth opacity-faded expertise panels (`01–04`, `0.23→0.74`), then scales symmetrically back down into `#mj-hole` (`0.76→0.94`) before scrolling cleanly into `#about`.
- **Section Bridges (`.bridge`)**: Hairline-topped transition strips combining a headline prompt (`1.35rem–2.35rem`), compact handwritten `--hw` (`Caveat`, `1.12rem–1.42rem`, `-1.5deg`) `Next: ...` label, and dynamic `1.65px`-stroke scroll-drawn `.bridge-svg` (`<svg viewBox="0 0 84 26">`).
- **Velocity Marquees (`.mq`, `.mq.sm`)**: `.clients` header pairs title with `.clients-regions` strip; cloned inline flex tracks animate infinitely, decelerate smoothly on pointer hover (`timeScale: .12`), and boost `timeScale` up to `7x` from scroll velocity.
- **About Word Reveal (`.about`, `#split`)**: Words initialized at `opacity: .18` and scrubbed to `1` across scroll; key capability words (`.w-hi`) progressively gain `--ac` color + underline `.lit` accent as `#split` reaches `top 56%`.
- **Bento Grid (`.why`, `.bento`)**: `4`-column CSS Grid (`minmax(200px, auto)`), `24px` card radius, `-6px` hover lift, `.bt-top` category tags, and cursor-tracked radial white sheen (`.bt:before`). `.b1` spans `2×2` in `--ac` with concentric rotating `.bt-orbit` SVG and scroll-triggered `#b1-n` count-up (`0→10+`); `.b2` peach with hover-animated `.bt-ruler` ticks; `.b3` mint with Lucide `award` `.bt-ico`; `.b4` white 2-col with Lucide stars; `.b5` dark `#141414` 2-col with `.bt-pills` tech tags; `.b6` periwinkle 2-col with Lucide `globe` `.bt-ico`.
- **Work Horizontal Piste (`#work`, `.work.sheet-dark.piste`)**: Dark `#141414` rounded-sheet stage (`data-nav-theme="dark"`) implementing Bitwip's `.is-pilote` vertical-scroll-to-horizontal rail on desktop (`>900px && !RM`): dynamically sets section height (`run + scene.offsetHeight`), translates `.piste-rail` horizontally while receding `.piste-intro`, scrubs `[data-piste-bar]`, filters via `.wk-filters` (`All`, `Mobile Apps`, `Web & E-Commerce`, `UI/UX Design`), steps via `←`/`→` buttons, and closes with `.wc-end` (`500+` archive card); falls back to horizontal drag/swipe on `<=900px` or `RM`. Cards feature pastel `.wc-img` mockups with cursor-originated cobalt `.rv` `clip-path: circle()` reveals.
- **Services Showcase (`#services`, `.svc.sheet-light`)**: Light `#ffffff` rounded sheet overlapping `-var(--sheet-r)` over `#work`, pairing a `.svc-head` header with a 2-column `.svc-wrap` architectural showcase. Left `.svc-list` presents 9 numbered `<button>` triggers (`01`–`09`) with rotating geometric `.svc-emblem` SVGs (`90deg` spring spin on hover), capability count pills, and `#f2f3ff` upward clip-path wipes; right `.svc-stage` stays sticky (`top: 94px`) on desktop (`>960px`), shifting pastel tint per service and rendering deliverables + a direct `"Start a brief →"` CTA synced to `#quote`. Below `960px`, each `.svc-item` expands inline via CSS grid-rows (`.svc-mob`).
- **Tech Stack Showcase (`#stack`, `.stk`)**: Split header (`.stk-head`) + accessible `role="tablist"` segmented control (`.tabs`) with per-category item counts and arrow/Home/End keyboard navigation, `.stk-meta` context strip, and a uniform CSS grid (`.stk-grid`) of `18px`-radius `.stk-card` tiles featuring a `.stk-mark` monogram badge, index (`01`–`14`), technology name, role subtitle, and pointer-tracked cobalt sheen.
- **Process Grid (`.proc`, `.steps-wrap`, `.steps`)**: Scroll-scrubbed top `.proc-beam` progress rule above a `gap: 1px; background: var(--line)` grid (`minmax(220px, 1fr)`) eliminating orphan borders across breakpoints, pairing `.stp-head` (`01`–`05` index + Lucide phase icon) with `+`-prefixed deliverables and sibling hover focus dimming (`opacity: .46`).
- **Achievements Editorial Ledger (`#stats`, `#ach-ledger`)**: Preserves `.stats-head` verbatim (`Our achievements` / `Numbers built on real partnerships` + Clutch 2019 award pill) above a 4-row hairline ledger (`.ach-row` separated by `1px solid var(--line)`): index (`01`–`04` in `--ac2`), metric title + context tag + 1-line description on the left, and scroll-animated tabular counter (`500+`, `100K+`, `300+`, `50+`) on the right. On hover, sibling rows dim smoothly (`opacity: .36`), active text shifts to `--ac`, and an animated underline sweeps across the bottom rule.
- **Minimal Editorial Client Reviews (`#reviews`, `.rev-stage`)**: Clean split header (`.rev-head`) pairing `5.0 Verified Average` with underline-animated platform filters (`.rev-filters`: All, Upwork, Google) over a box-free 2-column `.rev-stage`: sticky left `.rev-rail` (`01 / 08` large tabular index, hairline `.rev-prog` bar, `←`/`→` buttons, and text-only client selector list `.rev-names`) paired with an open typographic `<blockquote>` canvas (`.rev-quote-wrap`) directly on `--bg`.
- **FAQ (`.faq`)**: Native `<details>`/`<summary>` items with rotating `+` marker (`135deg`) and smooth CSS `::details-content` + `interpolate-size: allow-keywords` + `transition-behavior: allow-discrete` collapse/expand transitions.
- **30-Second Brief Builder (`.cfg`)**: Multi-select service pills (`#o1`), single-select timeline pills (`#o2`), dynamic squad/kickoff badge (`#out-meta`), live `.out-tags` scope/timeline pills (`#out-tags`), live-composed brief output inside a `24px`-radius `--ac` card (`.out`), standalone `#copy-btn` (`Copy brief` with Lucide `copy`/`check` feedback), and clipboard copy with `#copied` live-region confirmation.
- **Interactive Dot-Matrix CTA (`.cta-big`, `#dots`)**: Top-rounded (`32px 32px 0 0`) `#141414` block with an `IntersectionObserver`-gated HTML5 `<canvas>` dot grid (`38px` spacing) that repels away from the pointer within a `180px` radius and illuminates in `#8b97ff`.
- **Footer (`footer`)**: Rounded top sheet (`border-radius: clamp(28px, 3.6vw, 48px) clamp(28px, 3.6vw, 48px) 0 0`) rising over the dark `.mq-dark` closing marquee, with `.ft-top` (reserved `.ft-logo-slot` placeholder + `"Become a Client →"` CTA), `.ft-cols` 4-column link grid with animated underline wipes, `.ft-display` bold `Inter Tight` (`700`, `letter-spacing: 0`) `"CoderKube/"` display wordmark (`.ft-ch` character cascade reveal + interactive pointer proximity wave), and `.ft-bot` legal row with `"Back to top ↑"`.

---

## 6. Motion & Accessibility Rules

1. **GSAP Defaults**: `ease: 'power3.out'`, `ScrollTrigger.config({ ignoreMobileResize: true })`.
2. **Smooth Scroll**: Lenis (`lerp: 0.09`) synced to `gsap.ticker` with `lagSmoothing(0)`, bypassed when `prefers-reduced-motion: reduce` is active.
3. **Layout Reflow Safety**: Call `ScrollTrigger.refresh()` after mobile service accordion or FAQ `<details>` toggles, `load`, and `document.fonts.ready`.
4. **Masking Pattern**: Wrap display words in `.mask > span` (`overflow: hidden`) and animate `yPercent: 115 -> 0` with `power4.out`, `0.045s` stagger, and `once: true`.
5. **Focus & Contrast**: Visible `2px solid var(--ac)` focus ring with `4px` offset (`:focus-visible`). Maintain high contrast (`#141414` on `#ffffff`/pastels, `#ffffff` on `#141414`/`#2438ff`).
6. **Touch & Reduced Motion**: Never gate core content behind `#cur` (hidden on `@media (hover: none)`); skip GSAP entrance reveals, Lenis smooth scroll, carousel auto-advance, and canvas rAF loops when `prefers-reduced-motion: reduce` is active so all text, stats, and interactive states remain immediately visible.

