# The Grace Events by M&H — Website

A premium, cinematic, fully-static React site for **The Grace Events by M&H** — a luxury wedding & event decor atelier in Bhopal.

> Elegance in every corner, crafted by Grace.

---

## ✨ Tech Stack

- **React 18** + **Vite** (static build → `dist/`)
- **Tailwind CSS** (dark luxury theme · gold + ink palette)
- **Framer Motion** (UI animation, modals, page reveals)
- **GSAP + ScrollTrigger** (parallax, pinned horizontal scroll, scrub)
- **Lenis** (buttery smooth scroll)
- **No backend. No external APIs. No runtime fetches.**

## 🚀 Run locally

```bash
npm install
npm run dev          # http://localhost:5173
```

## 📦 Build static site

```bash
npm run build        # → /dist (deployable anywhere)
npm run preview      # preview the production build
```

The `dist/` folder is fully self-contained — drop it on Netlify, Vercel, GitHub Pages, S3, or any static host.

## 🖼 Replacing placeholder assets with real photos & videos

The build currently ships with hand-generated atmospheric **SVG placeholders** so it looks complete out of the box. To use real photos:

1. Drop your real images & videos into `/public`:
   ```
   public/
     images/
       hero/        hero-1.webp ... hero-4.webp
       portfolio/   wedding-1.webp, nikah-1.webp ...
       styles/      royal-floral.webp ...
       reels/       reel-1.webp ... (poster frames)
     videos/        reel-1.mp4, reel-2.mp4, hero.mp4
   ```
2. Update the matching paths in:
   - `src/data/portfolio.json`
   - `src/data/styles.json`
   - `src/data/reels.json`
   - `src/components/Hero.jsx` (the `HERO_SLIDES` array)
3. *(optional)* In `src/components/Reels.jsx`, point the `<video>` `src` to your `.mp4` files for autoplay-on-hover.

## ✏️ Editing content

All copy & business info lives in JSON — no code changes needed:

- `src/data/brand.json` — phone, email, WhatsApp, Instagram
- `src/data/portfolio.json` — gallery items + categories
- `src/data/styles.json` — Signature Styles
- `src/data/testimonials.json` — testimonials
- `src/data/pricing.json` — pricing tiers
- `src/data/reels.json` — reels grid

## 📂 Project Structure

```
src/
  components/         UI components (Hero, Portfolio, BookModal, …)
  data/               JSON content
  hooks/              useLenis, useTheme
  App.jsx             Composes the experience
  main.jsx            Entry
  index.css           Tailwind + design system
public/
  images/             Static assets bundled into /dist
  favicon.svg
scripts/
  generate-placeholders.mjs   regenerates the SVG placeholders
```

## 🎨 Design System

- **Colors**: `ink` (deep black), `gold` (with `light/dark/deep`), `cream`, `rose`
- **Type**: Playfair Display (display, italic), Inter (body)
- **Components** in `index.css`: `.btn-gold`, `.btn-ghost`, `.glass`, `.gold-text`, `.eyebrow`, `.card-tilt`
- **Theme toggle**: dark by default, optional light mode (top-right of navbar)

## 🧩 Sections (storytelling order)

1. **Hero** — fullscreen ken-burns slideshow, word-by-word reveal, parallax CTA
2. **Story** — three pinned chapters (Emotion · Story · Craft) with parallax images
3. **Signature Styles** — pinned horizontal scroll of 5 styles (desktop)
4. **Portfolio** — masonry grid + category filters + cinematic lightbox
5. **Reels** — hover-to-play video grid + marquee
6. **Before / After** — drag slider built in vanilla JS
7. **Trust** — animated counters + auto-rotating testimonials
8. **Pricing** — 3 tiers (Essence · Signature · Heirloom)
9. **Contact** — mailto form + direct WhatsApp / phone / Instagram
10. **Footer**
11. **Floating** — WhatsApp FAB + back-to-top + multi-step Book Consultation modal

## ⚡ Performance

- Asset paths use Vite's `base: './'` for portable hosting
- Code-splitting (gsap & framer-motion in separate chunks)
- Lazy-loaded images (`loading="lazy"`)
- Minimal external requests (only Google Fonts; can be self-hosted)

---

© The Grace Events by M&H · Crafted with grace.
