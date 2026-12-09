# Mizaan Group — Implementation Roadmap

**Project:** Mizaan Group corporate website  
**Concept:** Premium Lifestyle — dark, gold, serif-led prestige identity  
**Status date:** December 2026

---

## Phase Status

| Phase | Scope | Status |
| --- | --- | --- |
| Phase 1 | Design system, global foundation, core routes | **Complete** |
| Phase 2 | Content production, CMS integration, news detail pages | Planned |
| Phase 3 | Conversion features, analytics, search and filtering | Planned |
| Phase 4 | Accessibility/performance audit, real-device QA | Planned |
| Phase 5 | Launch, domain, monitoring and handover | Planned |

---

## Phase 1 — Complete

### 1. Foundation and tooling

- Next.js 16.4.6 App Router with React 19 and TypeScript.
- Tailwind CSS 4 design tokens through `@theme` in `src/app/globals.css`.
- Self-hosted Google fonts through `next/font`:
  - Cormorant Garamond — display serif.
  - Inter — navigation, body copy and UI.
- Local, statically imported image library in `src/assets/images` with automatic blur placeholders and responsive `next/image` optimization.
- Production scripts: `dev`, `build`, `start`, `lint`, `typecheck`.
- Turbopack root pinned to the project directory.

### 2. Brand and design system

**Core palette**

| Token | Hex | Use |
| --- | --- | --- |
| Ink | `#101010` | Primary background |
| Ink Soft | `#171615` | Secondary background |
| Card | `#201E1B` | Card surfaces |
| Gold | `#D9B66F` | Primary accent, borders, CTA |
| Gold Light | `#EACB8C` | Highlights and gradients |
| Gold Deep | `#A98443` | Gradient depth |
| Ivory | `#F1EBDD` | Primary text |
| Muted | `#B7B0A3` | Secondary text |
| Line | `#34302A` | Discreet borders |

**Design primitives implemented**

- Fluid serif display scale using `clamp()`.
- Container system (`container-lux`) with responsive gutters.
- Eyebrow labels, section headings, gold gradient text.
- Glass surfaces with backdrop blur.
- Animated gold frame borders (conic gradient with `@property`).
- Image zoom treatment for cards and galleries.
- Hover elevation and gold border transitions.
- Subtle grid, glow and grain-style atmospheric backgrounds.
- Focus-visible states using the champagne gold palette.
- Reduced-motion support across animation, transition and smooth-scroll behaviour.
- Custom dark scrollbar and selection styling.

### 3. Global components

| Component | Path |
| --- | --- |
| Logo and logo mark | `src/components/ui/Logo.tsx` |
| Header | `src/components/layout/Header.tsx` |
| Premium mega menu | `src/components/layout/MegaMenu.tsx` |
| Mobile navigation drawer | `src/components/layout/MobileNav.tsx` |
| Footer | `src/components/layout/Footer.tsx` |
| Breadcrumbs | `src/components/ui/Breadcrumbs.tsx` |
| Primary/secondary buttons | `src/components/ui/Button.tsx` |
| Business cards | `src/components/ui/BusinessCard.tsx` |
| Statistics (strip/grid/plain) | `src/components/ui/Statistics.tsx` |
| Image gallery + lightbox | `src/components/ui/ImageGallery.tsx` |
| Testimonial carousel | `src/components/ui/Testimonials.tsx` |
| CTA section | `src/components/ui/CTASection.tsx` |
| Glass card | `src/components/ui/GlassCard.tsx` |
| Section wrapper | `src/components/ui/Section.tsx` |
| Section heading | `src/components/ui/SectionHeading.tsx` |
| Animated divider | `src/components/ui/AnimatedDivider.tsx` |
| Scroll progress indicator | `src/components/ui/ScrollProgress.tsx` |
| Back-to-top control | `src/components/ui/BackToTop.tsx` |
| Entrance reveal | `src/components/ui/Reveal.tsx` |
| Leader card | `src/components/ui/LeaderCard.tsx` |
| Page hero | `src/components/ui/PageHero.tsx` |
| Icon registry | `src/components/ui/icons.tsx` |
| Loading state | `src/app/loading.tsx` |
| Custom 404 | `src/app/not-found.tsx` |
| Contact form | `src/components/forms/ContactForm.tsx` |

### 4. Header, navigation and mobile experience

- Fixed, scroll-aware desktop header with transparent hero state and solid scrolled state.
- Desktop links: Home, Businesses, About, Impact, Careers, Contact.
- Gold **Group Portfolio** action linking to the full portfolio.
- Businesses mega menu:
  - Opens on hover, click and keyboard.
  - All eight companies with sector labels and dedicated icons.
  - Featured brand panel with group statistics and portfolio CTA.
  - Dimmed page overlay, Escape-to-close, outside-click close and focus return.
  - Closes on internal navigation.
- Mobile navigation:
  - Slide-out, full-height drawer.
  - Compact logo and accessible close control.
  - Accordion listing all eight businesses.
  - Contact details, social links and Group Portfolio CTA.
  - Body scroll lock, focus trap and Escape-to-close.
- Active route indicators, including the About/Leadership relationship.
- Accessible `aria-expanded`, `aria-controls`, dialog semantics and inert closed panels.

### 5. Interactions and accessibility

- Smooth in-page scrolling with reduced-motion fallback.
- IntersectionObserver entrance reveals with staggered delays.
- Hover elevation, image zoom and animated gold borders, kept deliberately restrained.
- Animated statistics-free layout (no distracting counters).
- Gallery lightbox with arrow-key navigation, focus trap, Escape close and focus restoration.
- Testimonial controls with `aria-live` updates and pressed-state dots.
- Semantic landmarks, skip link, labelled sections and descriptive alt text.
- Reduced-motion media query disables non-essential motion.
- Responsive from 390 px through large desktop.
- No horizontal overflow measured at mobile, tablet or desktop widths.

### 6. Routes delivered

| Route | Purpose | Rendering |
| --- | --- | --- |
| `/` | Home — hero, portfolio, overview, verticals, impact, gallery, testimonials, CTA | Static |
| `/businesses` | Group portfolio hub | Static |
| `/businesses/[slug]` | Eight business detail pages | Static params |
| `/about` | Group story, values, milestones, leadership preview | Static |
| `/leadership` | Leadership team and philosophy | Static |
| `/impact` | Impact pillars, education focus and gallery | Static |
| `/news` | Newsroom listing and media enquiries | Static |
| `/careers` | Culture, open roles and hiring process | Static |
| `/contact` | Contact channels, form and office location | Static |
| `/privacy` | Privacy policy | Static |
| `/terms` | Terms of use | Static |
| `/_not-found` | Custom branded 404 | Static |
| `/sitemap.xml` | Full route sitemap including all businesses | Static |
| `/robots.txt` | Crawl rules and sitemap reference | Static |
| `/manifest.webmanifest` | Installable web app metadata | Static |
| `/opengraph-image` | Branded 1200×630 social card | Static |
| `/icon.svg`, `/apple-icon` | Brand icons | Static |

**Business portfolio**

1. Zara Constructions — Infrastructure & Construction
2. Vertex Engineering — Engineering & Energy
3. CARE IT — Technology & IT Distribution
4. Mizaan English School — Education
5. Mizaan Tech — AI, Infrastructure & Cybersecurity
6. IV Kazi Collection — Retail & Lifestyle
7. Dulhania Collection — Fashion & Bridal
8. Latur Plaza & Silver Tower — Commercial Real Estate

### 7. SEO and production readiness

- Root metadata with title template, description, keywords, authors, category and canonical base.
- Per-page titles, descriptions and canonical URLs.
- Open Graph and Twitter card metadata.
- Generated Open Graph image and app icons.
- Organization and WebSite JSON-LD in the root layout.
- Breadcrumb JSON-LD on business detail pages.
- Semantic heading hierarchy and accessible image alternatives.
- `sitemap.xml`, `robots.txt` and web manifest.
- Local assets served through the Next.js image optimizer with responsive sizes.
- Custom loading state with branded shimmer treatment.

### 8. Verification completed

| Check | Result |
| --- | --- |
| `npm run lint` | Pass |
| `npm run typecheck` | Pass |
| `npm run build` | Pass — 27 generated routes |
| All primary routes return HTTP 200 | Pass |
| Unknown route returns HTTP 404 | Pass |
| Desktop layout (1440 px) | Verified |
| Tablet layout (834 px) | Verified |
| Mobile layout (390 px) | Verified |
| Header, mega menu, mobile drawer | Verified |
| Mega menu hover, click, keyboard, Escape, focus return | Verified |
| Gallery lightbox keyboard navigation and Escape | Verified |
| Horizontal overflow on desktop/tablet/mobile | None detected |
| Image requests while scrolled into view | All load successfully |
| `robots.txt`, `sitemap.xml`, `manifest.webmanifest`, OG image | Served with correct types |

---

## Notes and placeholders

The foundation is production-ready in structure; the following commercial details should be replaced before launch:

- Company phone, email, address and social profile URLs are representative placeholders.
- Business operational statistics are illustrative and should be confirmed.
- Newsroom stories and job postings are sample content; news cards are not yet linked to article pages.
- The contact form currently prepares an email in the visitor's mail client. A server-backed form endpoint should replace this in Phase 2.
- Leadership portraits are representative stock imagery.
- Photography is localized royalty-free imagery and should be reviewed/replaced with commissioned brand photography if desired.

---

## Phase 2 — Content and integrations (planned)

- CMS or MDX pipeline for news, careers and business content.
- Article detail routes, share metadata and related content.
- Server-backed contact form with validation, spam protection and confirmation email.
- Careers application flow or ATS integration.
- Final brand copy, verified statistics, legal review and approved photography.
- Social profile verification and analytics identifiers.

## Phase 3 — Growth features (planned)

- Portfolio filtering and search.
- Newsletter consent and subscription workflow.
- Downloadable group profile/brochure.
- Analytics and privacy-compliant consent management.
- Conversion event tracking for enquiries, applications and portfolio engagement.

## Phase 4 — Quality and launch (planned)

- Lighthouse and Core Web Vitals review on production hardware.
- Full WCAG 2.2 AA audit, including screen-reader testing.
- Real iOS/Android and tablet device QA.
- Production domain, email routing, error monitoring and uptime alerts.
- Final security headers, caching policy and deployment pipeline review.
