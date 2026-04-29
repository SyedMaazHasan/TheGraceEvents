# Drop your real photos & videos here

This folder is bundled into the static `/dist` build automatically.

```
public/
  images/
    portfolio/   → wedding-1.svg, nikah-1.svg ...   (replace .svg with .webp/.jpg)
    styles/      → royal-floral.svg ...
    reels/       → reel posters
    hero/        → hero stills
  videos/        → hero.mp4, reels (mp4)
```

After replacing files, also update the matching paths in:

- `src/data/portfolio.json`
- `src/data/styles.json`
- `src/data/reels.json`
- `src/components/Hero.jsx` (HERO_SLIDES)

No code changes needed for like-for-like swaps.
