# Sudhanva Kulkarni — Portfolio (Next.js + Framer Motion + Tailwind CSS)

Neo-brutalist developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 (`@theme inline` design tokens in `src/app/globals.css`)
- **Animations:** Framer Motion (`useScroll`, `useSpring`, `useMotionValue`, `AnimatePresence`, `whileInView`, `prefers-reduced-motion` support)
- **Fonts & Icons:** `next/font/google` (`Space Grotesk`, `JetBrains Mono`) and `remixicon`
- **Validation:** Zod (`src/app/api/contact/route.ts`)

## Local Development (Windows PowerShell)

```powershell
# 1. Install dependencies
npm install

# 2. Copy environment template and configure contact delivery
Copy-Item .env.example .env.local

# 3. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Configure these in `.env.local` (and in Vercel Project Settings for production):

| Variable | Required | Description |
| --- | --- | --- |
| `FORMSPREE_ENDPOINT` | Yes (if not using Resend) | Formspree form endpoint (e.g. `https://formspree.io/f/xnjbryde`) |
| `RESEND_API_KEY` | Optional | Resend API key; if set, `/api/contact` sends via Resend instead of Formspree |
| `CONTACT_FROM_EMAIL` | Optional | Sender address for Resend (defaults to `Portfolio <onboarding@resend.dev>`) |
| `CONTACT_TO_EMAIL` | Optional | Recipient address for Resend (defaults to `sudhanvakulkarni1305@gmail.com`) |

## Editing Content Without Touching Components

All resume and portfolio content lives in strictly typed data modules under `src/data/`:

- `src/data/profile.ts` — Name, headline, bio summary, contact info, social links, resume PDF path, and stats
- `src/data/skills.ts` — `TECH_STACK` grid items and hover colors
- `src/data/education.ts` — `Education_Log` timeline entries
- `src/data/projects.ts` — `Selected Works` cards (`SpecProbe`, `SaveState`, `Get-It`)
- `src/data/achievements.ts` — `ACHIEVEMENTS.txt` cards (hackathons, rankings, club mentorship)
- `src/data/navigation.ts` — Navbar links, footer sitemap, and marquee banner text

Static assets (resume PDF and project screenshots) live in `public/`.

## Scripts

```powershell
npm run dev        # Start local Next.js dev server
npm run typecheck  # Run strict TypeScript check (tsc --noEmit)
npm run lint       # Run ESLint
npm run build      # Create production build
npm run start      # Serve production build locally
```

## Deploying to Vercel

1. Push the repository to GitHub (`Sudhanva-Kulkarni/Sudhanva-Portfolio`).
2. Import the repository in Vercel (framework preset: **Next.js**).
3. Add `FORMSPREE_ENDPOINT` (or `RESEND_API_KEY`) under **Environment Variables**.
4. Deploy.
