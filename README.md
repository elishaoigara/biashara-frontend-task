# Biashara Softwares: Hero and Pricing

Frontend intern task: the hero and pricing sections of the Biashara Softwares website, built from the supplied designs at 390, 768 and 1280 px.

**Live site:** https://biashara-frontend-task-omega.vercel.app

## Stack

React, TypeScript, Tailwind CSS v4, Vite. Deployed on Vercel.

## Run locally

```powershell
npm install
npm run dev
```

Production build:

```powershell
npm run build
```

## Structure

```
src/
  components/
    Navbar.tsx         responsive navbar with accessible mobile menu
    Hero.tsx           hero section with mascot and floating cards
    Pricing.tsx        pricing section, owns the billing state
    BillingToggle.tsx  One-off / Monthly toggle
    PricingCard.tsx    single plan card
    CheckIcon.tsx      shared check icon
  data/plans.ts        typed plan data and price formatter
```

## Decisions

- Design tokens (colours, radii, Inter font) are defined once in `src/index.css` under `@theme`.
- Pricing cards render from the typed `plans` array, so adding a plan means adding an object.
- The One-off / Monthly toggle switches the price shown on each card. The Custom plan has its own price type, so "Let's talk" does not change.
- Below 1024 px the navbar collapses into a menu button with `aria-expanded` and `aria-controls`. The menu closes on Escape, on link click and when the viewport grows to desktop.
- Mobile-first layout: pricing is 1 column on mobile, 2 on tablet (Custom full width) and 3 on desktop.
- Accessibility: semantic landmarks, one `h1`, alt text on images, visible focus states, a skip link and real buttons.

## With more time

- Add tests for the toggle and the menu.
- Compress the mascot image (about 500 KB) and serve modern formats.
- Wire up real section anchors and routing for the other nav links.