# Yoseph Getahun Portfolio — Design Spec

**Date:** 2026-12-08  
**Status:** Approved for planning (pending final user review of this doc)  
**Approach:** 3+ Progressive 3D (single-page HUD + lazy R3F hero)

## 1. Goal

Build a production-ready, recruiter-friendly single-page portfolio for **Yoseph Getahun** that feels like a high-end security operations interface while presenting **accurate full-stack engineering proof** from the resume. Dark Electric Blue system, strong motion, interactive terminal, progressive 3D hero particles, Formspree contact.

## 2. Positioning (locked)

- **Identity:** Full Stack Developer (Node.js, TypeScript, React, Go, Flutter)
- **Visual language:** Cyber / SOC / HUD aesthetic only — do **not** claim cybersecurity analyst job experience
- **Headline direction:** `Full Stack Developer | Scalable Systems & Secure Delivery`
- **Education callout:** B.S. Cybersecurity (SNHU, Expected Nov 2026) in Education section — not framed as professional SOC tenure

## 3. Decisions (locked)

| Topic | Choice |
|---|---|
| Positioning | A — Full-stack proof + security-ops UI |
| Accent | Electric Blue (`#00D4FF` / `#3B82F6`) |
| Photo | Placeholder silhouette until replaced |
| Code links | GitHub `https://github.com/josephgetahun` + live product links |
| Contact | Formspree via `NEXT_PUBLIC_FORMSPREE_ID` (placeholder until set) |
| Architecture | Approach 3+ Progressive 3D |

## 4. Tech stack

- **Framework:** Next.js (App Router) + TypeScript (existing `portfolio-website` scaffold)
- **Styling:** Tailwind CSS
- **Motion:** Framer Motion
- **Icons:** Lucide React
- **3D:** `@react-three/fiber` + `@react-three/drei` — hero only, dynamically imported
- **Fonts:** JetBrains Mono (mono/terminal/tags) + Geist Sans (body/headlines)
- **Deploy:** Vercel-optimized (standard Next app; no hard dependency on static export)

## 5. Design system

### Color

- Background: `#05070A` / `#0A0E17`
- Surface/cards: `rgba(10, 20, 40, 0.6)` + backdrop blur
- Primary accent: `#00D4FF` / `#3B82F6`
- Secondary: `#60A5FA` / `#1E40AF`
- Text: `#E2E8F0` / `#94A3B8`
- Glow: soft cyan/blue shadows on CTAs, focused borders, timeline dots

### Visual language

- Dark theme only
- Glassmorphism cards, subtle borders, accent glows used with restraint
- Terminal / HUD motifs (scanline or grid overlay optional, low opacity)
- High contrast, generous whitespace, precise alignment
- Micro-interactions on interactive elements

### Typography

- Headlines: bold, tight tracking; optional one-shot glitch/gradient accent
- Body: clean, readable sans
- Mono: skills tags, terminal, metrics, system-info labels
- Body/UI sans is **Geist Sans** only (no Inter fallback in branding)

## 6. Information architecture

Single route: `app/page.tsx` assembles sections. Optional deep routes deferred (YAGNI for v1).

### Sections (in order)

1. **Hero** — full viewport; headline; tagline from summary; silhouette + accent ring; CTAs (View Projects scroll, Download Resume PDF); progressive 3D particle ground; corner interactive terminal (`help`, `whoami`, `skills`, `projects`, `clear`); skippable short boot line
2. **About** — bio from summary; system-info card (role, focus, 3+ years, Moorhead MN, open status); 3–4 differentiators (scale, cost optimization, healthtech impact, polyglot delivery)
3. **Skills** — filterable bento from resume skill groups (Languages; Frontend & Mobile; Backend & APIs; Data & Caching; Cloud & DevOps; Security & Payments; Messaging & Observability; Architecture)
4. **Experience** — vertical animated timeline for Tamcon, E-Reality, UNFPA, FanTech, Avetol (backend + mobile), Trust ICT; outcome-focused bullets rewritten from resume only
5. **Projects** — Ethiolottery, Kuas24, Digital Maternity Package, Loche/Derby Fantasy; expandable detail (Objective, Approach, Tools, Outcome, Lessons); live links where known; GitHub for code presence
6. **Education** — B.S. Cybersecurity, SNHU, Expected Nov 2026; certifications empty state clearly labeled `[placeholder / coming]` — no invented certs
7. **Blog** — “Coming soon” with 2–3 skeleton cards for future MDX/Medium
8. **Contact** — name, email, message; client validation; Formspree submit; loading/success/error states; links: email, LinkedIn, GitHub; open-to-opportunities indicator
9. **Footer** — nav anchors, copyright, last updated, small terminal-style easter egg line

### Navigation

- Desktop: sticky top bar with section anchors + status chip
- Mobile: hamburger drawer (same anchors)
- Smooth scroll; desktop-only thin section indicator dots (right edge)
- Skip-to-content link

## 7. Progressive 3D (Approach 3+)

**Goal:** Desktop “3D wow” without punishing first paint or mobile.

1. Capability gate: WebGL available AND reduced-motion off AND device heuristic (e.g. not coarse-pointer-only / min width)
2. Pass → dynamic `import()` of R3F particle network (points + soft links); low particle budget; capped DPR; pause when tab hidden or hero not intersecting viewport
3. Fail → 2D canvas constellation in the same Electric Blue language (intentional, not a broken blank)
4. Three.js / R3F never load for below-fold sections

## 8. Motion & interaction

- Framer Motion staggered entrances; scroll-triggered timeline and skill reveals
- Card/button hover: ~2px lift + cyan border glow
- Terminal typing / caret; headline glitch used once sparingly
- Respect `prefers-reduced-motion`: disable glitch, R3F, and heavy scroll choreography; keep simple opacity/position fades or none

## 9. Component structure

```
app/
  layout.tsx          # fonts, SEO/OG metadata, global shell
  page.tsx            # section composition
  globals.css         # tokens, scanline/grid utilities, reduced-motion
components/
  Navigation.tsx
  Hero.tsx
  ParticleField.tsx          # R3F scene (client, dynamic)
  ParticleFieldFallback.tsx  # 2D canvas
  Terminal.tsx
  About.tsx
  Skills.tsx
  Experience.tsx
  Projects.tsx
  Education.tsx
  Blog.tsx
  Contact.tsx
  Footer.tsx
  ui/SectionHeading.tsx
  ui/GlassCard.tsx
lib/
  portfolio.ts        # typed resume-derived content
  formspree.ts        # submit helper (optional)
public/
  Yoseph_Getahun_Full_Stack_Developer_Resume.pdf
  (future headshot)
```

## 10. Content rules

- Extract and rewrite from resume only; outcome-focused, concise bullets
- Never invent jobs, metrics, or certifications
- Mark missing assets clearly: photo silhouette, Formspree ID, empty certs, blog stubs
- Professional language; no live exploits or sensitive operational detail
- Contact: `josephgetahun67@gmail.com`, LinkedIn `linkedin.com/in/yoseph-getahun-3623b534a`, GitHub `github.com/josephgetahun`
- Location display: Moorhead, Minnesota (city/region only in UI copy)

## 11. Accessibility, SEO, performance

- Semantic landmarks; keyboard navigation for nav, terminal input, form
- Visible focus rings using accent color; sufficient contrast on dark surfaces
- Metadata: title, description, Open Graph; favicon
- Lazy-load below-fold; optimize future images; keep hero 3D off critical path via dynamic import

## 12. Contact / Formspree

- Env: `NEXT_PUBLIC_FORMSPREE_ID` (document in README; ship with clear placeholder behavior if unset — disable submit or show setup hint)
- Validate name/email/message client-side
- Loading → success panel; on API failure keep values and show inline error

## 13. Out of scope (v1)

- Real blog CMS / MDX content
- Dedicated `/projects/[slug]` routes
- Theme toggle (light mode)
- Invented cybersecurity analyst case studies
- Shipping Three.js below the fold

## 14. Success criteria

- Looks production-ready and distinctive (not a generic template)
- All visible experience/skills/projects traceable to the resume
- Hero 3D impresses on capable desktops; fallbacks remain polished
- Form works once Formspree ID is set
- Responsive, accessible keyboard path, reduced-motion safe
- Resume PDF downloadable from hero CTA
