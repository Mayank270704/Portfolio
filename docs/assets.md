# Static assets

Files here are served from the site root: `public/images/photo.jpg` is `/images/photo.jpg`.

| Folder | What goes in it |
| --- | --- |
| `images/` | Professional photograph, shared illustrations |
| `projects/` | Project covers, screenshots, architecture diagrams (one folder per project slug) |
| `certificates/` | Certificate scans and issuer marks |
| `og/` | Social share image, 1200x630 |
| (root) | `resume.pdf`, `apple-icon.png` |

Every image is rendered through `next/image`, which needs the real pixel
dimensions declared alongside the path in the matching file under `src/data`.

## Photo

`public/images/profile-cutout.png` is the transparent portrait used by the
home hero and the About page. It is switched off: `showPhoto` in
`src/data/profile.ts` is `false`, so neither page renders it and the file is
never requested, and both layouts close up around the gap. Set `showPhoto` to
`true` to bring it back on both pages at once. The share image never uses it.

## Project screenshots

A case study shows a cover image and a Screens section only once they are
declared; until then both are simply left out. To add them, put files under
`public/projects/<slug>/` and declare them on the project in
`src/data/projects.ts`:

- `image`: the cover, e.g. `/projects/ai-powered-pdf-reader/cover.png`
  (wide, around 1600x900). Also used for the hover preview on project rows.
- `gallery`: two or three screenshots or diagrams, each with `alt` text and an
  optional `caption`.

Width and height must be the file's real pixel size.

## Share image

`src/app/opengraph-image.tsx` generates the 1200x630 share image at build time,
so `public/og/` can stay empty. `ogImage` in `src/lib/site.ts` points at that
route; point it at a static file in `public/og/` only to replace it.
