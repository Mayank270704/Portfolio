# Mayank Swaroop Nandan — Portfolio

Personal site for an AI/ML engineer. The look is "Liquid Signal": a
full-screen WebGL liquid in electric blue, coral and lime that bends around
the cursor, a huge Unbounded name that scrambles into place, and tilt cards,
a scroll-driven marquee and a giant "Let's talk" below it. Every page is
statically generated, and all content comes from typed data files.

## Stack

- **Next.js 16** (App Router, static generation) and **React 19**
- **TypeScript**
- **Tailwind CSS v4**, with design tokens in `src/styles/tokens.css`
- **Raw WebGL1** for the liquid hero (one fragment shader, no 3D library)
- **Lenis** for smooth wheel scrolling (desktop only)
- **GSAP** core, loaded lazily for the desktop portrait drift
- Fonts through `next/font`: Unbounded (display), Inter (body), JetBrains Mono (tiny labels)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Pages

| Route | What it shows |
| --- | --- |
| `/` | Liquid hero, skills marquee, stats, selected work, about, certificates, "Let's talk" |
| `/projects` | All projects as tilt cards, with category filter chips |
| `/projects/[slug]` | Case study in the project's colour: problem, approach, architecture, features, metrics, screens |
| `/about` | Introduction, timeline, skills |
| `/skills`, `/certificates`, `/resume` | Full skills list, credentials, resume with PDF |
| `/contact` | "Let's talk", the email with a copy button, and social links (no form) |

The share image is generated at build time by `src/app/opengraph-image.tsx`
(its fonts live in `src/app/_og/`).

## Editing content

Everything visible on the site lives in `src/data/`. The UI renders what is
present and leaves out anything missing, so a field can be empty without
leaving a gap.

| File | Content |
| --- | --- |
| `profile.ts` | Name, positioning, introduction, focus areas, availability, contact channels, the hero's rotating words, the photo switch |
| `projects.ts` | Case studies |
| `skills.ts`, `tech.ts` | Skills by category; short labels for the marquee |
| `education.ts`, `experience.ts`, `achievements.ts` | Timeline, highlights, and the degree stat |
| `certificates.ts` | Credentials and their PDFs |
| `navigation.ts` | Every nav link, the footer and the sitemap |
| `resume.ts` | Resume page outline and PDF details |

### Adding a project

1. Add an entry to `allProjects` in `src/data/projects.ts`. Only `slug`,
   `title` and `featured` are required; everything else is optional.
2. Give it a `color` (any CSS colour). It drives the card's blob, spotlight,
   border and pill, and the case study's band, accents, metrics and pager.
   Without one it is lime.
3. Write `shortDescription` (cards and the case-study lede), `category` (the
   filter chips), and as much of `problem`, `approach`, `architecture`,
   `features` and `stack` as is ready. Only put real numbers from the
   repository in `metrics`.
4. `published: false` hides a project everywhere: the lists, its own page,
   prev/next links, the sitemap and the home stats. Its data stays in the file.
   Remove the line to publish it.
5. Screenshots: add files under `public/projects/<slug>/` and declare them as
   `image` (cover) and `gallery`, with their real pixel sizes. The cover and
   the Screens section appear only once they exist. See `docs/assets.md`.

The home stats are computed from this data: shown projects, certificates,
projects with a written problem and approach, and the degree specialisation.

### The photo

`showPhoto` in `src/data/profile.ts` switches the portrait on or off on the
home hero and the About page together. It is `false` for now: neither page
renders it, the file is never requested, and both layouts close up around it.

## Structure

```
src/
  app/                  routes, layout, global CSS, sitemap, robots, share image
  components/
    background/         WebGL liquid field, its lazy wrapper, static grain
    home/               hero and home sections
    projects/           tilt-card grid, filters, contents, pager, gallery
    layout/             header, mobile menu, footer, page header, scroll progress
    motion/             scramble text, word rotator, magnetic, tilt card,
                        marquee, count-up, reveal, custom cursor
    ...                 certificates, contact, content, ui, seo, providers
  data/                 all content (see above)
  hooks/                reduced motion, media query, active route
  lib/                  site metadata, asset and photo checks, formatting, gsap
  styles/tokens.css     colours, gradient, fonts, spacing
public/                 portrait, certificate PDFs, resume.pdf
docs/                   asset notes, the v2 design brief and its HTML preview
```

## Motion and accessibility

- With `prefers-reduced-motion: reduce` everything settles: the liquid draws
  one still frame, nothing scrambles, tilts, rotates or counts, the marquee
  stands still, entrances show their final state, Lenis is not loaded and the
  custom cursor stays off.
- Touch devices get no custom cursor, magnetic pull or tilt; the liquid still
  runs, at a lower resolution, and a finger never drags it.
- The liquid loads after the page has painted, compiles its shader in the
  background, pauses off screen and in background tabs, and steps its
  resolution down if frames run slow. Without hardware WebGL it shows the same
  colours as a CSS gradient.
- Above-the-fold entrances are CSS animations that start at first paint, so
  they never hold back the page's main content while JavaScript loads.
- Skip link, semantic headings, focus-visible outlines, and text colours that
  pass 4.5:1 contrast. Small text in a project colour uses a lightened
  version of it, since the brand blue alone is too dark to read small.

## Deploying

1. Import the repository on [Vercel](https://vercel.com) with the default
   Next.js settings.
2. Set `NEXT_PUBLIC_SITE_URL` to the final domain, e.g.
   `https://your-domain.com`. Canonical URLs, the sitemap and the share image
   all use it.
