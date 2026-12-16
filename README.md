# Unicorn Factory — Day 02: Startup Generator

A satirical Silicon Valley startup-idea generator. Enter a randomness level, an
industry, and a business model — get back a fully-formed, completely fictional
billion-dollar pitch deck, investor verdict, fake TAM, fake valuation, and a
"Raise Funding" button that simulates the emotional damage of fundraising.

> Every terrible idea is a billion-dollar opportunity. You just need better marketing.

**Live:** https://prof-bilal.github.io/unicorn-factory/

Local dev: `npm run dev` → http://localhost:5173

## Stack

- React 19 + Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- lucide-react icons
- No backend, no API keys, no real AI — the "AI" is a deck of cards and denial

## Getting started

```bash
npm install
npm run dev      # dev server
npm run build    # production build → dist/
npm run preview  # serve the production build
```

## Features

- **Generator** — Safe / Questionable / Completely Insane randomness, 6 industries,
  5 business models, optional custom idea input.
- **Pitch dashboard** — generated startup name, CSS/SVG logo, one-line pitch,
  problem vs. solution, audience, AI features, monetization, TAM, valuation,
  revenue chart, YC-style founder pitch, investor confidence score, verdict.
- **My Unicorns** — save pitches to `localStorage`, view/remove/clear.
- **Startup of the Day** — deterministic daily unicorn.
- **Raise Funding** — a multi-step fake fundraising simulator with outcomes
  ranging from "your mom's Roth IRA" to "a16z wants to tokenize it."
- **Copy / Share** — copies a plaintext pitch (`navigator.share` when available).
- **The Wall** — marquee of previously-funded (fictional) unicorns.
- **Ticker** — live fake valuation feed. All numbers labeled fictional.

## Project structure

```
src/
  data/content.js      # all curated satire content (names, pitches, verdicts…)
  lib/generate.js      # generation engine + startup-of-the-day + pitch text
  components/
    Nav.jsx  Hero.jsx  Ticker.jsx  IdeaWall.jsx
    Generator.jsx      # config form + actions + raise-funding simulator
    ResultsDashboard.jsx # investor pitch dashboard + SVG logo + chart
    Unicorns.jsx       # localStorage portfolio
    Footer.jsx
```

## Screenshots

See `screenshots/` — hero, idea wall, generated result, full page.

## Social post (Day 02)

> Day 02 of 30 days of AI slop: I built a startup that generates startups.
> Pick an industry, pick a business model, pick how unhinged you want to be —
> and get a fully-formed pitch with a fake TAM, a fake valuation, an investor
> confidence score, and a "Raise Funding" button that ends in your mom's Roth IRA.
>
> Every terrible idea is a billion-dollar opportunity. You just need better marketing.
>
> No AI was harmed. No APIs were called. The algorithm is a deck of cards and denial.
