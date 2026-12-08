# Yoseph Getahun — Portfolio

Electric Blue, security-ops-styled single-page portfolio (Next.js App Router). Content sourced from the resume in `public/`.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Formspree

1. Create a form at [formspree.io](https://formspree.io).
2. Copy `.env.example` to `.env.local`.
3. Set `NEXT_PUBLIC_FORMSPREE_ID` to your form id.

Until that is set, the contact UI validates locally and shows a clear configuration error on submit.

## Resume PDF

Served from:

`public/Yoseph_Getahun_Full_Stack_Developer_Resume.pdf`

## Photo

Hero uses a monogram placeholder. Drop a headshot into `public/` and wire it in `components/Hero.tsx` when ready.

## Stack

Next.js · TypeScript · Tailwind · Framer Motion · Lucide · React Three Fiber (progressive hero particles)
