# Mizaan Group

Corporate website for Mizaan Group — a diversified business group based in Latur, Maharashtra, spanning infrastructure, engineering, education, technology, retail, bridal fashion and commercial real estate.

The visual system follows the approved Premium Lifestyle direction: deep charcoal, champagne gold, ivory typography, elegant serif headlines and restrained motion.

## Stack

- Next.js 16.4 (App Router, Turbopack)
- React 19 and TypeScript
- Tailwind CSS 4
- `next/font` — Cormorant Garamond and Inter
- `next/image` with local, statically imported assets
- Lucide icons

## Commands

```bash
npm run dev        # Development server at http://localhost:3000
npm run build      # Production build
npm run start      # Serve the production build
npm run lint       # ESLint
npm run typecheck  # TypeScript with no emit
```

## Project structure

```text
src/
  app/                    Routes, metadata, sitemap, robots, manifest, OG image
  components/
    layout/               Header, mega menu, mobile navigation, footer
    sections/             Home page sections
    ui/                   Design-system components
    forms/                Contact form
  lib/
    businesses.ts         The eight-company portfolio data
    site.ts               Group content, navigation, leadership, news, careers
    images.ts             Centralized static image imports
    utils.ts              Class-name utility
  assets/images/          Local optimized imagery
```

## Content and design

- Design tokens and global utilities live in `src/app/globals.css`.
- Brand navigation and corporate details live in `src/lib/site.ts`.
- Business content and the eight detail routes are driven by `src/lib/businesses.ts`.
- All imagery is stored locally and loaded through `next/image` for responsive delivery.
- Interaction details, reduced-motion handling and accessibility behaviour are implemented in the shared components.

## Routes

- `/` — Home
- `/businesses` — Group portfolio
- `/businesses/[slug]` — Eight business detail pages
- `/about`, `/leadership`, `/impact`, `/news`, `/careers`, `/contact`
- `/privacy`, `/terms`
- `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`

## Notes

Contact details, social links, operational statistics and editorial content are representative placeholders pending final brand sign-off. The contact form currently prepares an email in the visitor's mail client; a server-backed endpoint is planned for Phase 2. See `IMPLEMENTATION_ROADMAP.md` for the full delivery plan.
