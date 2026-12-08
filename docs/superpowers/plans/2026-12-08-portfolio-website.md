# Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (inline) or subagent-driven-development. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship Yoseph Getahun’s Electric Blue, security-ops-styled single-page portfolio with progressive R3F hero, resume-accurate content, and Formspree contact.

**Architecture:** Next.js App Router page composes section components; typed content in `lib/portfolio.ts`; hero loads R3F via dynamic import behind a capability gate with 2D canvas fallback; Formspree via `NEXT_PUBLIC_FORMSPREE_ID`.

**Tech Stack:** Next.js 16 + React 19 + TypeScript + Tailwind 4 + Framer Motion + Lucide + `@react-three/fiber` + `@react-three/drei` + Three.js + Geist Sans + JetBrains Mono

## Global Constraints

- Positioning: Full Stack Developer proof + SOC/HUD aesthetic only — no invented analyst experience
- Palette: BG `#05070A` / `#0A0E17`, accent `#00D4FF` / `#3B82F6`, text `#E2E8F0` / `#94A3B8`
- Content: resume-only; placeholders for photo, Formspree ID, certs, blog
- Respect `prefers-reduced-motion`; gate 3D; never load Three below the fold
- No commits unless user requests (session git rule)

---

### Task 1: Dependencies & design tokens

**Files:**
- Modify: `package.json` (via npm install)
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`
- Create: `.env.example`
- Create: `README.md` (Formspree + run notes)

- [x] Install `framer-motion` `lucide-react` `three` `@types/three` `@react-three/fiber` `@react-three/drei`
- [x] Replace globals with Electric Blue tokens, glass utilities, grid/scanline, reduced-motion
- [x] Layout: JetBrains Mono + Geist, SEO/OG metadata, dark html
- [x] `.env.example` with `NEXT_PUBLIC_FORMSPREE_ID=`

### Task 2: Portfolio data module

**Files:**
- Create: `lib/portfolio.ts`
- Create: `lib/formspree.ts`

- [x] Typed profile, skills, experience, projects, education, nav, socials from resume
- [x] Formspree submit helper using env ID

### Task 3: Shared UI + navigation chrome

**Files:**
- Create: `components/ui/GlassCard.tsx`
- Create: `components/ui/SectionHeading.tsx`
- Create: `components/Navigation.tsx`
- Create: `components/SectionIndicator.tsx`
- Create: `components/Footer.tsx`

### Task 4: Hero system (3D + terminal)

**Files:**
- Create: `components/ParticleFieldFallback.tsx`
- Create: `components/ParticleField.tsx`
- Create: `components/Terminal.tsx`
- Create: `components/Hero.tsx`

- [x] Capability gate + dynamic R3F import
- [x] Terminal commands: help, whoami, skills, projects, clear
- [x] CTAs: scroll to projects, download PDF

### Task 5: Content sections

**Files:**
- Create: `components/About.tsx`
- Create: `components/Skills.tsx`
- Create: `components/Experience.tsx`
- Create: `components/Projects.tsx`
- Create: `components/Education.tsx`
- Create: `components/Blog.tsx`
- Create: `components/Contact.tsx`

### Task 6: Assemble page + verify

**Files:**
- Modify: `app/page.tsx`

- [x] Compose all sections
- [x] `npm run build` passes
- [x] Dev smoke check

---

**Execution:** Inline in this session (user requested implement).
