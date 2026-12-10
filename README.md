# Slow Days — Ahangama (concept storefront)

A minimal, editorial 2D storefront concept for Slow Days, the resort-wear boutique on Galle Road, Ahangama.
Unofficial design proposal: products, prices, stock and exchange rates are illustrative.

## Stack
React 18, Vite 5, TypeScript, Tailwind CSS 3, GSAP + ScrollTrigger, Lenis smooth scroll. No 3D, no image files:
garments are vector "technical flats" drawn in SVG and coloured per colourway.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## What's inside
- Wordmark and sun monogram as SVG (`src/components/Logo.tsx`, `public/logo.svg`, `public/favicon.svg`)
- Home: line-drawn sunset hero, new arrivals, women/men, the linen edit, colour story, services, visit map
- Collections with category filter, sort and grid density; product pages with gallery, sizes and size guide
- Currency switcher (USD, EUR, GBP, AUD, LKR)
- Bag that reserves via WhatsApp for in-store try-on or villa delivery. Set the number in `STORE.whatsapp` (`src/data/products.ts`).

## Real photos later
Replace `ProductVisual` with an `<img>` per product and colourway when photography is ready.

Live demo: https://hirunuyanage.github.io/slow-days-ahangama-demo-web/
