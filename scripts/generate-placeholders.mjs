// Generates atmospheric SVG placeholders for portfolio/styles/reels/hero.
// Run: node scripts/generate-placeholders.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const out = (p) => resolve(__dirname, '..', 'public', p);

const PALETTES = {
  amber:    ['#0A0907', '#3a2410', '#8C6E2F', '#E8C987'],
  ivory:    ['#1c1a17', '#3a342a', '#cbb88a', '#F6EFE3'],
  emerald:  ['#04140f', '#0d3a2d', '#3f8a6a', '#d6c98a'],
  pastel:   ['#1a1416', '#3b2a33', '#c97b8e', '#f3d6d2'],
  royal:    ['#0a0a18', '#1a1a3a', '#6e4caa', '#e8c987'],
  crystal:  ['#0a0d12', '#1a2433', '#6f8aa6', '#f6f1e3'],
  rose:     ['#15090a', '#3a1518', '#a04050', '#e8c987'],
  blush:    ['#1a1314', '#43282b', '#c97b6e', '#f3d6c0'],
  garden:   ['#0b1208', '#22381a', '#7aa055', '#e8d987'],
  pink:     ['#180a14', '#3b1730', '#cf5a9a', '#f5d8e8'],
};

function svg({ w = 1600, h = 1200, palette, label, sub = '', accent = 'orb' }) {
  const [c0, c1, c2, c3] = palette;
  const id = Math.random().toString(36).slice(2, 8);
  const decor = accent === 'mandap' ? `
    <g opacity="0.85">
      <path d="M${w*0.15} ${h} Q ${w*0.5} ${h*0.18} ${w*0.85} ${h}" stroke="${c2}" stroke-width="3" fill="none"/>
      <g fill="${c3}">
        ${Array.from({length: 28}, (_, i) => {
          const t = i / 27;
          const x = w*0.15 + (w*0.7)*t;
          const y = h - 4*(t*(1-t))*h*0.82;
          const r = 6 + Math.sin(i)*2;
          return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" opacity="${0.6 + (i%3)*0.12}"/>`;
        }).join('')}
      </g>
    </g>` :
    accent === 'chandelier' ? `
    <g opacity="0.85" stroke="${c3}" stroke-width="1.2" fill="none">
      ${Array.from({length: 14}, (_, i) => {
        const x = w*0.5 + (i-7)*30;
        return `<line x1="${x}" y1="0" x2="${x}" y2="${h*0.55}" opacity="${0.25 + (i%4)*0.1}"/>`;
      }).join('')}
      <g fill="${c3}">
        ${Array.from({length: 60}, (_, i) => {
          const x = (i*53) % w;
          const y = (i*97) % (h*0.6);
          return `<circle cx="${x}" cy="${y}" r="${1.5 + (i%3)}" opacity="${0.35 + (i%4)*0.12}"/>`;
        }).join('')}
      </g>
    </g>` :
    accent === 'arch' ? `
    <g opacity="0.9">
      <path d="M${w*0.2} ${h} L${w*0.2} ${h*0.55} Q ${w*0.5} ${h*0.15} ${w*0.8} ${h*0.55} L${w*0.8} ${h}" fill="${c1}" opacity="0.65"/>
      <path d="M${w*0.22} ${h} L${w*0.22} ${h*0.57} Q ${w*0.5} ${h*0.18} ${w*0.78} ${h*0.57} L${w*0.78} ${h}" fill="none" stroke="${c3}" stroke-width="2"/>
      <g fill="${c3}" opacity="0.85">
        ${Array.from({length: 20}, (_, i) => {
          const t = i/19;
          const ang = Math.PI*(1+t);
          const x = w*0.5 + Math.cos(ang)*(w*0.3);
          const y = h*0.55 + Math.sin(ang)*(h*0.4);
          return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${5+(i%3)*2}" opacity="${0.5+(i%3)*0.15}"/>`;
        }).join('')}
      </g>
    </g>` :
    /* default orb */ `
    <g>
      <circle cx="${w*0.7}" cy="${h*0.35}" r="${h*0.42}" fill="url(#glow${id})" opacity="0.65"/>
      <circle cx="${w*0.25}" cy="${h*0.75}" r="${h*0.25}" fill="${c2}" opacity="0.18"/>
    </g>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="bg${id}" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="${c0}"/>
      <stop offset="0.55" stop-color="${c1}"/>
      <stop offset="1" stop-color="${c0}"/>
    </linearGradient>
    <radialGradient id="glow${id}" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${c3}" stop-opacity="0.85"/>
      <stop offset="0.5" stop-color="${c2}" stop-opacity="0.35"/>
      <stop offset="1" stop-color="${c0}" stop-opacity="0"/>
    </radialGradient>
    <filter id="grain${id}"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.18 0"/></filter>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#bg${id})"/>
  ${decor}
  <g opacity="0.6"><rect width="${w}" height="${h}" filter="url(#grain${id})"/></g>
  <g font-family="Playfair Display, Georgia, serif" fill="${c3}">
    <text x="${w*0.06}" y="${h*0.88}" font-size="${h*0.07}" font-style="italic" opacity="0.95">${label}</text>
    <text x="${w*0.06}" y="${h*0.94}" font-size="${h*0.022}" font-family="Inter, sans-serif" letter-spacing="6" opacity="0.7">${sub.toUpperCase()}</text>
  </g>
  <rect x="0" y="0" width="${w}" height="${h}" fill="none" stroke="${c2}" stroke-opacity="0.15" stroke-width="2"/>
</svg>`;
}

const items = [
  // portfolio
  ['images/portfolio/wedding-1.svg',     { palette: PALETTES.amber,   label: 'Marigold Mandap',  sub: 'Wedding · Bhopal',     accent: 'mandap' }],
  ['images/portfolio/wedding-2.svg',     { palette: PALETTES.garden,  label: 'Garden Vows',      sub: 'Wedding · Outdoor',    accent: 'arch'   }],
  ['images/portfolio/nikah-1.svg',       { palette: PALETTES.ivory,   label: 'Ivory Nikah',      sub: 'Nikah',                accent: 'arch'   }],
  ['images/portfolio/nikah-2.svg',       { palette: PALETTES.emerald, label: 'Emerald Nikah',    sub: 'Nikah',                accent: 'orb'    }],
  ['images/portfolio/birthday-1.svg',    { palette: PALETTES.pastel,  label: 'Pastel Birthday',  sub: 'Celebration',          accent: 'orb'    }],
  ['images/portfolio/birthday-2.svg',    { palette: PALETTES.pink,    label: 'Sweet Sixteen',    sub: 'Birthday',             accent: 'chandelier' }],
  ['images/portfolio/engagement-1.svg',  { palette: PALETTES.blush,   label: 'Engagement in Bloom', sub: 'Engagement',        accent: 'arch'   }],
  ['images/portfolio/luxury-1.svg',      { palette: PALETTES.crystal, label: 'Crystal Reception',sub: 'Luxury Event',         accent: 'chandelier' }],
  ['images/portfolio/luxury-2.svg',      { palette: PALETTES.royal,   label: 'Royal Sangeet',    sub: 'Luxury Event',         accent: 'mandap' }],
  // styles
  ['images/styles/royal-floral.svg',     { palette: PALETTES.amber,   label: 'Royal Floral',     sub: 'Signature Style',      accent: 'mandap' }],
  ['images/styles/minimal-nikah.svg',    { palette: PALETTES.ivory,   label: 'Minimal Nikah',    sub: 'Signature Style',      accent: 'arch'   }],
  ['images/styles/luxury-lights.svg',    { palette: PALETTES.crystal, label: 'Luxury Lights',    sub: 'Signature Style',      accent: 'chandelier' }],
  ['images/styles/pastel-wedding.svg',   { palette: PALETTES.pastel,  label: 'Pastel Wedding',   sub: 'Signature Style',      accent: 'orb'    }],
  ['images/styles/regal-engagement.svg', { palette: PALETTES.royal,   label: 'Regal Engagement', sub: 'Signature Style',      accent: 'arch'   }],
  // reels (portrait)
  ['images/reels/reel-1.svg', { w: 720, h: 1280, palette: PALETTES.amber,   label: 'Marigold',  sub: 'Reel · 0:32', accent: 'mandap' }],
  ['images/reels/reel-2.svg', { w: 720, h: 1280, palette: PALETTES.ivory,   label: 'Ivory',     sub: 'Reel · 0:24', accent: 'arch' }],
  ['images/reels/reel-3.svg', { w: 720, h: 1280, palette: PALETTES.crystal, label: 'Crystal',   sub: 'Reel · 0:41', accent: 'chandelier' }],
  ['images/reels/reel-4.svg', { w: 720, h: 1280, palette: PALETTES.pastel,  label: 'Pastel',    sub: 'Reel · 0:28', accent: 'orb' }],
  // hero
  ['images/hero/hero-1.svg', { w: 2400, h: 1400, palette: PALETTES.amber,   label: 'Crafted by Grace', sub: 'Wedding · Bhopal', accent: 'mandap' }],
  ['images/hero/hero-2.svg', { w: 2400, h: 1400, palette: PALETTES.crystal, label: 'A Room of Light',  sub: 'Reception',        accent: 'chandelier' }],
  ['images/hero/hero-3.svg', { w: 2400, h: 1400, palette: PALETTES.ivory,   label: 'Sacred & Still',   sub: 'Nikah',            accent: 'arch' }],
  ['images/hero/hero-4.svg', { w: 2400, h: 1400, palette: PALETTES.blush,   label: 'In Full Bloom',    sub: 'Engagement',       accent: 'arch' }],
];

for (const [path, opts] of items) {
  const full = out(path);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, svg(opts));
  console.log('✓', path);
}
console.log(`Done — ${items.length} files generated.`);
