# Mayank Swaroop Nandan — Portfolio

Personal site for an AI/ML engineer: a dark, single-palette design built around
a mint node network in the hero that drifts toward the cursor. Every page is
statically generated, and all content comes from typed data files.

## Stack

- **Next.js 16** (App Router, static generation) and **React 19**
- **TypeScript**
- **Tailwind CSS v4**, with design tokens in `src/styles/tokens.css`
- **Lenis** for smooth wheel scrolling (desktop only)
- **GSAP** core, loaded lazily for the desktop portrait parallax
- **simple-icons** for the tech wall, resolved on the server
- Fonts through `next/font`: Space Grotesk (display), Inter (body), JetBrains Mono (labels)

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
| `/` | Neural-field hero, stats strip, about, tech wall, selected work, certificates, contact |
| `/projects` | Project index with category filter chips |
| `/projects/[slug]` | Case study: problem, approach, architecture, features, metrics, screens |
| `/about` | Introduction, timeline, skills |
| `/skills`, `/certificates`, `/resume` | Full skills list, credentials, resume with PDF |
| `/contact` | Email with copy button and social links (no form) |

The share image is generated at build time by `src/app/opengraph-image.tsx`.

## Editing content

Everything visible on the site lives in `src/data/`. The UI renders what is
present and leaves out anything missing, so a field can be empty without
leaving a gap.

| File | Content |
| --- | --- |
| `profile.ts` | Name, positioning, introduction, focus areas, availability, contact channels |
| `projects.ts` | Case studies |
| `skills.ts`, `tech.ts` | Skills by category; how each one is drawn on the tech wall |
| `education.ts`, `experience.ts`, `achievements.ts` | Timeline and highlights |
| `certificates.ts` | Credentials and their PDFs |
| `navigation.ts` | Every nav link, the footer and the sitemap |
| `resume.ts` | Resume page outline and PDF details |

### Projects

- A project needs only `slug`, `title` and `featured`. Everything else is optional.
- `published: false` hides a project everywhere: the lists, its own page,
  prev/next links, the sitemap and the home stats. Its data stays in the file.
  Remove the line to publish it.
- `category` drives the filter chips on `/projects`.
- Only put real numbers from the repository in `metrics`.
- Screenshots: add files under `public/projects/<slug>/` and declare them as
  `image` (cover) and `gallery`, with their real pixel sizes. The cover and the
  Screens section appear only once they exist. See `docs/assets.md`.

## Structure

```
src/
  app/                  routes, layout, global CSS, sitemap, robots, share image
  components/
    background/         neural-field canvas, static grain background
    home/               hero and home sections
    projects/           project rows, filters, contents, pager, gallery
    layout/             header, mobile menu, footer, page header, section
    motion/             scroll reveal, magnetic button, custom cursor
    ...                 certificates, contact, content, ui, seo, providers
  data/                 all content (see above)
  hooks/                reduced motion, media query, active route
  lib/                  site metadata, asset checks, formatting, gsap
  styles/tokens.css     colours, fonts, spacing
public/                 portrait, certificate PDFs, resume.pdf
docs/assets.md          where images go and how to declare them
```

## Motion and accessibility

- With `prefers-reduced-motion: reduce`, the neural field draws one still frame,
  entrances show their final state immediately, the marquee stops, Lenis is
  not loaded, and the custom cursor stays off.
- Above-the-fold entrances are CSS animations that start at first paint, so
  they never hold back the page's main content while JavaScript loads.
- The neural field pauses off screen and in background tabs, caps the canvas
  resolution at 2x, and ignores touch input.
- Skip link, semantic headings, focus-visible outlines, and text colours that
  pass 4.5:1 contrast on the background.

## Deploying

1. Import the repository on [Vercel](https://vercel.com) with the default
   Next.js settings.
2. Set `NEXT_PUBLIC_SITE_URL` to the final domain, e.g.
   `https://your-domain.com`. Canonical URLs, the sitemap and the share image
   all use it.
