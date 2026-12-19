# SideQuest

**Local student & creative freelancer marketplace** built with an editorial neo-brutalist design system, complete multi-role workflows, custom inline SVG artwork, and client-side `localStorage` persistence.

> *"Good ideas deserve ridiculously good people."*

---

## Overview

SideQuest connects founders, clubs, indie artists, and campus teams with student builders who actually ship. Every listing, portfolio, order, message thread, and moderation action runs locally with zero external image dependencies and zero backend setup required—making it effortless to explore, demo, or deploy.

---

## Design Philosophy (Editorial Neo-Brutalism)

- **Print-zine meets studio tool**: Flat `#FAF8F5` paper canvas, `#FFFFFF` cards, crisp `2px solid #141416` ink borders, and hard offset shadows (`4px 4px 0 #141416`) with tactile press-down states (`translate(2px, 2px)`).
- **85%+ neutral palette**: Accents (`#7C3AED` Electric Purple, `#C8FF2E` Acid Lime, `#FF5A1F` Bright Orange, `#1D4ED8` Cobalt Blue) are strictly reserved for category identity, active states, and primary CTAs.
- **Typography discipline**: `Space Grotesk` for tight display headlines, `Plus Jakarta Sans` for crisp UI copy, and `JetBrains Mono` with `tabular-nums` for prices, ratings, turnaround times, and earnings.
- **Zero broken images**: All gig covers, gallery slides, category illustrations, hero accents, and freelancer portraits are deterministic inline SVGs.
- **Zero visual slop**: No neon glows, no glassmorphism, no floating blur orbs, no stacked badge clutter (strictly one earned badge per gig card).

---

## Core Features

1. **Interactive Navigation & Mascot Stamp**: Sticky single-row bar with live Saved/Messages/Orders counters, clickable rotating mascot tooltip, mobile drawer (`<768px`), and 1-click demo role switcher (`Buyer`, `Student Freelancer`, `Admin`).
2. **Editorial Hero**: Live search that smoothly filters the marketplace, a **"Surprise me"** random gig spotlight, 5 clickable trending tags (`Pitch Decks`, `Reels Edit`, `Next.js Fix`, `Notion AI`, `Album Cover`), and restrained desktop-only floating student cards.
3. **8 Creative Categories**: Custom inline SVG illustrations for Design, Development, Video Editing, AI & Automation, Marketing, Writing, Music & Audio, and Business.
4. **Discovery Marketplace**: Filter by search query, category, campus/city, saved-only toggle, and sort (`Relevance`, `Price: Low to High`, `Highest Rated`, `Fastest Turnaround`).
5. **Gig Detail & Portfolio Modals**:
   - Multi-slide inline SVG gallery (`01 Cover`, `02 Process`, `03 Deliverable`).
   - Interactive `Basic` / `Standard` / `Pro` package tabs, accordion FAQs, verified student reviews, and instant checkout with toast + lightweight canvas confetti burst.
   - Accessible dialogs (`Escape` to close, backdrop click to close, ARIA attributes).
6. **Multi-Role Workspace (`localStorage`-persisted under `sidequest_state_v1`)**:
   - **Buyer**: Active briefs/orders, saved gigs grid, and completed history.
   - **Seller**: Guided **4-Field Gig Builder** with live `GigCard` preview and First-Seller Launch Checklist, active/completed orders with **"Mark as Completed"** celebration, and a pure SVG earnings bar/line chart with hover tooltips.
   - **Messages**: Split-pane inbox tied to gigs/orders with persistent messaging, unread filters, archive controls, and realistic delayed freelancer auto-replies.
   - **Admin**: Moderation table to `Approve`, `Flag`, `Remove`, or toggle `Featured` status—immediately reflected in the live marketplace.
7. **Reset Demo Data**: Available in both the Workspace header and Footer to cleanly restore initial seed state.

---

## Architecture

```text
src/
├── types/index.ts              # Strict TypeScript domain models & state contracts
├── data/seed.ts                # 14 gigs, 10 freelancers, 8 categories, orders, inbox, FAQs
├── store/useSideQuestStore.tsx # React Context + useReducer synced to localStorage
├── components/
│   ├── EditorialArt.tsx        # Deterministic inline SVG covers, portraits & category art
│   ├── MascotBadge.tsx         # Interactive zine stamp mascot with micro-reactions
│   ├── ConfettiBurst.tsx       # Lightweight canvas confetti burst (reduced-motion safe)
│   ├── Toast.tsx               # Accessible toast notification stack
│   ├── Navbar.tsx              # Sticky nav, counters, mobile drawer & role switcher
│   ├── Hero.tsx                # Search, "Surprise me", trending tags, desktop cards
│   ├── CategoryGrid.tsx        # 8 interactive category cards
│   ├── GigCard.tsx             # Scannable card (strictly max 1 earned badge)
│   ├── Marketplace.tsx         # Search, filter pills, campus, saved toggle, sort
│   ├── GigDetailModal.tsx      # 3-slide SVG gallery, tiers, FAQs, reviews & checkout
│   ├── PortfolioModal.tsx      # Freelancer bio, traits, clickable samples & active gigs
│   ├── GigBuilder.tsx          # Guided 4-field builder + live preview + checklist
│   ├── Workspace.tsx           # Buyer, Seller (+ SVG earnings chart), Messages, Admin
│   └── AuthModal.tsx           # Sign-up / Log-in + 1-click demo role switcher
├── App.tsx                     # Root composition & modal/navigation coordination
├── main.tsx                    # React 19 entry point
└── index.css                   # Tailwind layers, noise grain overlay & tactile utilities
```

---

## Local Development

```bash
npm install
npm run dev
```

On Windows PowerShell environments where script execution policies restrict `npm.ps1`, use `npm.cmd` and `npx.cmd`.

### Typecheck & Production Build

```bash
npx tsc --noEmit
npm run build
npm run preview
```

---

## Deployment

### Vercel
1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new).
3. Framework Preset: **Vite** · Build Command: `npm run build` · Output Directory: `dist`.
4. `vercel.json` is preconfigured with SPA rewrites.

### Netlify
1. Connect the repository in [Netlify](https://app.netlify.com/).
2. Build Command: `npm run build` · Publish Directory: `dist`.
3. Add a redirect rule `/*  /index.html  200` for SPA routing.

---

## License

Built as a portfolio-ready full-stack frontend showcase. All seed data and artwork are fictional and self-contained.
