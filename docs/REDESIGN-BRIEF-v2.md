# Portfolio redesign v2: "Liquid Signal" (bold direction)

**For Claude in VS Code.** Apply this on top of the existing `redesign` branch of `Mayank270704/Portfolio`. It replaces the look of v1 (Neural Field). Keep v1's structure, routes, data files, accessibility work and the speed fixes.

**Reference implementation:** `bold-preview.html` (attached next to this brief). It is a single-file working version of every effect below. Copy it into the repo as `docs/bold-preview.html` and port its behaviour into React and Tailwind. When this brief and the preview disagree on a detail, follow the preview.

Suggested prompt: *"Read docs/REDESIGN-BRIEF-v2.md and docs/bold-preview.html. Implement the brief one phase at a time on the redesign branch, committing after each phase and running npm run build and npm run lint each time."*

---

## Why v1 felt flat (don't repeat these)
- One pale accent (mint) on near-black, so nothing had contrast or energy.
- The hero network was thin (1.6px nodes, 0.35-alpha lines) and dimmed further by a dark overlay.
- Everything below the hero was static rows and hairlines.
- The type was too polite: Space Grotesk at 104px.

## Non-negotiables
- Every effect is off or settled under `prefers-reduced-motion: reduce` (one static frame of the shader, no scramble, no tilt, no marquee motion, no count-up).
- Keep v1's performance approach: hero text appears with **CSS** keyframes from first paint (no JS gate). The shader, cursor and magnetic effects are client islands loaded after paint. Target Lighthouse mobile Performance ≥ 90 and Accessibility 100.
- Touch devices get no custom cursor, no magnetic pull and no tilt, but keep the shader at a lower resolution.
- No invented numbers or claims anywhere.

---

## Phase 1: tokens and type

Replace the colour tokens in `src/styles/tokens.css`:

| Token | Value | Use |
|---|---|---|
| `--color-void` | `#07070b` | ground |
| `--color-surface` | `#101018` | cards |
| `--color-line` | `#20202b` | borders |
| `--color-fg` | `#f4f4f8` | text |
| `--color-fg-muted` | `#a7a7b8` | secondary text (passes 4.5:1) |
| `--color-blue` | `#3d5afe` | dominant colour |
| `--color-coral` | `#ff5a36` | support colour |
| `--color-lime` | `#d7ff3a` | sharp accent: primary CTA, status dot, highlights |
| `--color-accent` | `= lime` | keep the token name so existing classes keep working |
| `--color-on-accent` | `#07070b` | text on lime |

Gradient token: `--grad: linear-gradient(90deg, #3d5afe, #ff5a36, #d7ff3a)`.

Fonts (`src/app/layout.tsx`, through `next/font/google`):
- **Display: Unbounded** (variable, use 700 and 900) → `--font-display`, replacing Space Grotesk.
- **Body: Inter** (keep).
- **Mono: JetBrains Mono.** Use it only for tiny metadata. Drop the `// eyebrow` style labels; they read as template-y.

Type scale: hero name `clamp(52px, 10.5vw, 168px)`, weight 900, letter-spacing -0.04em, line-height ~1, **uppercase**, one word per line. Section h2 `clamp(36px, 6vw, 80px)`. Card titles `clamp(28px, 3.6vw, 52px)`.

Buttons: pill, 18px × 30px padding. Primary is a lime fill with dark text. Secondary is a translucent dark fill (`rgba(7,7,11,.5)`, `backdrop-filter: blur(10px)`) with a `rgba(255,255,255,.25)` border.

---

## Phase 2: liquid shader hero

**Replace** `src/components/background/neural-field.tsx` with `src/components/background/liquid-field.tsx`: a client component that renders a full-bleed WebGL canvas. Port the fragment shader from `bold-preview.html` exactly. It's a domain-warped fBm (5 octaves) mixed into blue, then coral, then lime, with a cursor "lens" (`p += (p - m) * .35 * exp(-d*d*2.2)`) plus a soft glow at the cursor, and light film grain.

Implementation rules:
- Raw WebGL1, no three.js (keeps the bundle small). Use a single full-screen triangle.
- Render at **0.75 × min(devicePixelRatio, 1.5)** resolution. The blur hides the difference and it keeps phones fast.
- Ease the mouse uniform (`sm += (mouse - sm) * 0.06`) so the liquid follows smoothly.
- Pause the RAF loop when the canvas is off screen (IntersectionObserver) or the tab is hidden.
- With reduced motion on, draw one frame at a fixed `t`, and redraw only on pointer move.
- With no WebGL, fall back to the CSS background: `radial-gradient(circle at 30% 40%, #3d5afe, transparent 50%), radial-gradient(circle at 75% 60%, #ff5a36, transparent 45%), #07070b`. Use the same gradient as the canvas's CSS background while the shader boots, so there's never a black flash.
- Lazy-load it: `dynamic(() => import(...), { ssr: false })` in the hero.

Hero layout (`src/components/home/hero.tsx`):
- `height: 100svh; min-height: 640px`. Content aligned to the **bottom-left**, with about 9vh bottom padding.
- Remove v1's dark radial and left overlays. Keep only a bottom fade into `--color-void`. The colour must be loud.
- Status pill (glass, with a lime dot that pings): `profile.status`.
- `<h1 aria-label={profile.name}>` showing **MAYANK / NANDAN** as two block lines (first and last name). The full name stays in the `aria-label` and in the metadata.
- Lede (weight 500, ~22px): "AI/ML engineer building **{rotating word}** that actually ship." The rotating word is lime and cycles through `["RAG systems", "LLM agents", "data pipelines", "AI products"]` every 2.6s using the scramble effect. Put the list in `src/data/profile.ts` as `heroRotator`.
- Buttons on the right of the lede row: **See my work ↓** (primary, `#work`) and **Hire me** (secondary, `/contact`). Both magnetic.
- Portrait: if `profile-cutout.png` exists, keep it on the right but drop the mint halo. Let the liquid show around it, and give it a subtle `mix-blend-mode: luminosity` on hover → normal.

---

## Phase 3: motion kit (`src/components/motion/`)

1. **`scramble-text.tsx`** (client): `useScramble(finalText)` resolves random glyphs `A–Z#%&@$*+` into the final text, one letter per ~3 ticks at 35ms. It runs on mount (staggered 250ms per line) and again on `pointerenter`. Server-render the final text so there's no layout shift, and give the element a fixed `min-width` in `ch`. It's a no-op with reduced motion on.
2. **`magnetic.tsx`** (update): translate by `(pointer - centre) * (0.3, 0.4)`, spring back on leave. Fine pointers only.
3. **`custom-cursor.tsx`** (restyle): one 18px white circle with `mix-blend-mode: difference`, following at lerp 0.2. It grows to 70px over links, buttons, cards and the big CTA. Remove the dot and ring pair and the mint colour.
4. **`tilt-card.tsx`** (new): on pointer move, set `--x`/`--y` CSS vars (spotlight position) and `rotateX((.5 - y) * 7deg) rotateY((x - .5) * 9deg)` with a 1200px perspective on the parent. Reset on leave.
5. **`marquee.tsx`** (new): a duplicated track that translates continuously, whose speed is `1 + |scroll velocity| * 0.6` (velocity eased at 0.1). Static with reduced motion on. Mark it `aria-hidden` and keep the list readable elsewhere (the tech wall).
6. **`count-up.tsx`** (new): numeric values count from 0 over ~900ms when scrolled into view. Non-numeric values render as they are.
7. **`reveal.tsx`** (keep): fade up 40px over 0.9s with `cubic-bezier(.2,.8,.2,1)`. Odd and even cards stagger by 0.12s.
8. **Scroll progress bar:** 3px, fixed top, `--grad` fill, width from scroll position. Put it in the layout.
9. **Header:** `mix-blend-mode: difference` on a transparent fixed header, so it stays readable over the shader and the content. Logo "MN" in Unbounded.

---

## Phase 4: home sections

Order: Hero → **Marquee** → **Stats** → **Selected work** → About teaser → Certificates → **Big CTA**.

- **Marquee:** skills from `src/data/skills.ts` (or `tech.ts`), separated by ✦, Unbounded 700 at `clamp(28px, 4vw, 54px)`. Rotate the styles every 3 items: blue fill, outline (`-webkit-text-stroke: 1.5px`), coral fill. Borders top and bottom.
- **Stats:** a 4-column grid (2×2 on mobile). Numbers in Unbounded at `clamp(40px, 6vw, 84px)`, coloured lime, coral and blue in turn, with a 2px top rule and a muted label. **Compute every value from data:** shown projects count, `certificates.length`, the number of projects with a written case study, and "AI" for "CSE specialisation, KIET". Use count-up.
- **Selected work** (replaces v1's row list on home): a 2-column grid of **tilt cards**. The **first featured project spans both columns** and is taller (440px vs 380px).
  - Add `color?: string` to `Project` in `src/data/projects.ts`: Interview Intelligence `#d7ff3a`, Task Planner `#ff5a36`, PDF Reader `#3d5afe`, LoloGPT `#b98cff`, Music Recommendation `#2ee6c5`. The default is lime.
  - Each card is a `#101018` surface, 28px radius, 1px line border → `var(--c)` on hover. It has a blurred colour blob in the top-right corner (300px, `blur(70px)`, opacity .35) that grows and drifts on hover, and a spotlight `radial-gradient(520px circle at var(--x) var(--y), var(--c), transparent 55%)` at opacity .55 on hover.
  - Content: a category pill (filled with `--c`, dark text) and the date on top, then the title at the bottom with the `shortDescription` and "Case study ↗" in `--c`, whose arrow nudges diagonally on hover.
  - The section header pairs a big "Selected work" h2 with a one-line muted description on the right.
- **About teaser and Certificates:** restyle with the new tokens. Certificate cards get a gradient border on hover (`border-image: var(--grad) 1`, or a padding-box/border-box background trick to keep rounded corners).
- **Big CTA** (`contact-cta.tsx`): centred, with a small muted line "Got a role, a project or an idea?", then a giant **"Let's talk"** link (Unbounded 900, `clamp(56px, 14vw, 220px)`) that starts as an outline (`-webkit-text-stroke: 2px`, transparent fill). On hover or focus, the `--grad` background clipped to the text sweeps in from left to right (`background-size: 0% → 100%`, 0.7s). It links to `/contact`. Below it are magnetic pill links: GitHub (primary), LinkedIn and Email.

---

## Phase 5: inner pages, same language

- **`/projects`:** the same tilt-card grid (all projects), with filter chips as pills. The selected chip is filled with the gradient.
- **`/projects/[slug]`:** a hero band tinted with the project's `--c`. Use a small static version of the liquid gradient (CSS, not WebGL) in that colour behind the title. The title is in Unbounded. The sticky table of contents marks the active section with a `--c` bar. Metrics appear as big count-up numbers in `--c`. The prev/next pager shows the neighbouring projects' colours.
- **`/about`:** the timeline line uses `--grad` vertically, and its nodes glow in lime. Skills appear as chips that light up in their group's colour on hover.
- **`/contact`:** the giant "Let's talk" treatment as the h1, the email as a big link with a Copy button (keep v1's copy-email), and the social pills.
- **404:** a small liquid field with "Lost in the latent space." and a lime "Back home" button.

---

## Phase 6: content honesty (do this before going live)
- **Hide projects that have no write-up yet** (LoloGPT and Music Recommendation System), using a `draft: true` flag in `projects.ts` filtered out of every list, until Mayank sends their descriptions. The stats then count only shown projects.
- **Hide empty screenshot frames.** Don't render "screenshot coming soon" placeholders. Show the gallery only when there are real images.
- **AI Task Planner:** make the stack and description match what the linked repo actually contains, or link the right repo. Flag this to Mayank rather than guessing.
- **Update `README.md`** to describe the current site (Next.js, Tailwind v4, the WebGL liquid hero, data files, how to add a project and its colour, and deploying to Vercel).
- **Regenerate the OG share image** in the new palette: a blue, coral and lime liquid background with MAYANK NANDAN in Unbounded and "AI/ML Engineer".

## Phase 7: verify and ship
- Test by hand: the shader follows the cursor, the name scrambles on hover, the buttons pull, the cards tilt and spotlight, the marquee speeds up on scroll, the CTA fills on hover, the mobile menu works, and reduced motion freezes everything.
- Mobile at 390px: the name fits on two lines without overflow, the cards go to one column, and there's no horizontal scroll.
- Run Lighthouse mobile on every route (≥ 90 performance, 100 accessibility) and confirm the contrast of muted text on the cards.
- Deploy to Vercel with `NEXT_PUBLIC_SITE_URL` set, then add the link to the resume PDF, LinkedIn and the GitHub profile.

## Done when
- [ ] The first screen is loud: a full-colour liquid hero, a huge name, a lime CTA
- [ ] Every interaction in `bold-preview.html` exists in the real site
- [ ] No placeholder projects, no empty screenshot frames, and every stat comes from data
- [ ] build and lint are clean, and Lighthouse targets are met
- [ ] It's live on Vercel
