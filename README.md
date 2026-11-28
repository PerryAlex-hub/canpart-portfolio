# CANPART — Portfolio of Nwokedi Chidiebere Anthony

A 3D, scroll-driven portfolio site for **Nwokedi Chidiebere Anthony** (CANPART) — graphic designer, Akure, Nigeria.
Eight case studies, 66 pieces of real client work, presented as an immersive archive you fly through.

## The experience

- **Hero** — a WebGL field of the designer's own artwork drifting in depth behind kinetic display type.
- **The Archive** — the centrepiece: a scroll-driven 3D corridor. Artwork planes are laid out along a
  helical tunnel; scrolling dollies the camera through them, and scroll velocity physically bends and
  chromatically splits the planes. Click any piece to open its case study.
- **Selected Work** — an editorial index with a floating cursor preview.
- **Work** — a draggable 3D ring carousel plus a filterable editorial grid.
- **Case studies** — each page re-themes the whole site with the palette sampled from that project's
  own artwork, with a rhythm-based gallery and a keyboard-navigable lightbox.
- **Studio / Contact** — experience, toolkit, method, and a live local clock.

## Design system

Every colour in the site is sampled directly from Chidiebere's work:

| Token | Hex | Source |
| --- | --- | --- |
| Deep teal | `#06333D` | UBLC Conference gradients |
| Lab teal | `#0E6E7F` | UBLC Conference |
| Chain azure | `#1E73BE` | Unizik Blockchain Lab |
| Signal cyan | `#3FB8E8` | UBLC speaker cards |
| Unizik vermillion | `#F26522` | UNIZIK Blockchain Lab logo |
| Crescendo gold | `#F0B429` | Crescendo 1.0 poster |
| Eclara green | `#16C473` | Eclara / Abstract Spaces |
| Anonify acid | `#B8E314` | Anonify thread |
| Bone | `#F2EFE7` | Paper white across print work |

**Type**: Archivo (variable width + weight) for display — matching the heavy geometric caps in the
source posters; Inter for body; Instrument Serif for editorial accents; JetBrains Mono for metadata.

## Stack

- Next.js 16 (App Router, static export, Turbopack)
- React 19
- TypeScript
- Tailwind CSS v4
- three.js + React Three Fiber (custom GLSL — no drei, no post-processing dependencies)
- Lenis (smooth scroll)

Six runtime dependencies in total. `npm audit` reports zero vulnerabilities.

## Running it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to ./out
```

The build output in `out/` is a plain static site — deploy it to Vercel, Netlify, Cloudflare Pages or
GitHub Pages as-is.

## Content

Artwork lives in `public/work/<project>/` as WebP (a 1600px display version and a 760px thumbnail).
`src/data/images.json` is generated metadata (dimensions, LQIP placeholders, dominant tint) produced
by a one-off `sharp` conversion pass — `sharp` is deliberately not a dependency, since the derivatives
are committed and nothing at build or run time needs it;
`src/data/projects.ts` holds the case-study copy and maps it onto those images;
`src/data/site.ts` holds biography, experience and contact details.

## Accessibility & performance

- Full `prefers-reduced-motion` path — the 3D corridor and carousel fall back to static grids.
- Keyboard-navigable lightbox, skip link, focus-visible rings, semantic landmarks.
- Every image ships with a blurred LQIP placeholder; total artwork payload is ~8.7 MB across 66 pieces.
- The WebGL scenes are dynamically imported and client-only, so no three.js reaches the initial bundle.

---

© 2026 Nwokedi Chidiebere Anthony. All work shown is the property of its respective clients.
