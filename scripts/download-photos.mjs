// Downloads curated, verified Indian wedding & decor photos from Pexels (no auth needed)
// and writes them to public/images/. All photos are free under the Pexels License.
// Run: node scripts/download-photos.mjs
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const out = (p) => resolve(__dirname, '..', 'public', p);

// Pexels CDN — direct, public, no auth
const url = (id, w = 1800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fit=crop`;

const PHOTOS = [
  // -------- HERO (4 wide, dramatic) --------
  { path: 'images/hero/hero-1.jpg', id: 36943221, w: 2400, credit: 'Vishv Shah / Pexels'        }, // festive outdoor decor
  { path: 'images/hero/hero-2.jpg', id: 34079355, w: 2400, credit: 'TheVisionaryVows / Pexels'  }, // luxurious chandelier mandap
  { path: 'images/hero/hero-3.jpg', id: 33417236, w: 2400, credit: 'TheVisionaryVows / Pexels'  }, // ornate fort mandap
  { path: 'images/hero/hero-4.jpg', id: 30184621, w: 2400, credit: 'Fotographiya / Pexels'      }, // outdoor floral mandap

  // -------- SIGNATURE STYLES (5) --------
  { path: 'images/styles/royal-floral.jpg',     id: 33417236, w: 1600, credit: 'TheVisionaryVows / Pexels'   },
  { path: 'images/styles/minimal-nikah.jpg',    id: 31307956, w: 1600, credit: 'The Event Designer / Pexels' },
  { path: 'images/styles/luxury-lights.jpg',    id: 34079355, w: 1600, credit: 'TheVisionaryVows / Pexels'   },
  { path: 'images/styles/pastel-wedding.jpg',   id: 31307957, w: 1600, credit: 'The Event Designer / Pexels' },
  { path: 'images/styles/regal-engagement.jpg', id: 12432503, w: 1600, credit: 'Banu Film Ads / Pexels'      },

  // -------- PORTFOLIO (9) --------
  { path: 'images/portfolio/wedding-1.jpg',    id: 30884055, w: 1600, credit: 'Pixel Matrix / Pexels'        }, // Hyderabad bride
  { path: 'images/portfolio/wedding-2.jpg',    id: 33508474, w: 1600, credit: 'TheVisionaryVows / Pexels'    }, // marigold archway
  { path: 'images/portfolio/nikah-1.jpg',      id: 27635468, w: 1600, credit: 'Sabir Khan Shourov / Pexels'  }, // bride on couch
  { path: 'images/portfolio/nikah-2.jpg',      id: 30482895, w: 1600, credit: 'Abhishek Nigam / Pexels'      }, // floral decor couple
  { path: 'images/portfolio/birthday-1.jpg',   id: 33331302, w: 1600, credit: 'TheVisionaryVows / Pexels'    }, // colorful canopy
  { path: 'images/portfolio/birthday-2.jpg',   id: 31002035, w: 1600, credit: 'Naresh99 / Pexels'            }, // haldi marigold
  { path: 'images/portfolio/engagement-1.jpg', id: 30215316, w: 1600, credit: 'Fotographiya / Pexels'        }, // floral stage couple
  { path: 'images/portfolio/luxury-1.jpg',     id: 14395559, w: 1600, credit: 'Banu Film Ads / Pexels'       }, // golden columns stage
  { path: 'images/portfolio/luxury-2.jpg',     id: 36836730, w: 1600, credit: 'FramesByGaurav / Pexels'      }, // night decorative lights

  // -------- REELS (4 portrait posters) --------
  { path: 'images/reels/reel-1.jpg', id: 35124359, w: 900, credit: 'Sunannya Das / Pexels'  }, // marigold garlands
  { path: 'images/reels/reel-2.jpg', id: 30373941, w: 900, credit: 'Stuti / Pexels'         }, // moody marigold
  { path: 'images/reels/reel-3.jpg', id: 8887257,  w: 900, credit: 'Lara Jameson / Pexels'  }, // garlands market
  { path: 'images/reels/reel-4.jpg', id: 36943227, w: 900, credit: 'Vishv Shah / Pexels'    }, // floral lantern decor

  // -------- STORY chapters (3) --------
  { path: 'images/story/chapter-1.jpg', id: 36782322, w: 1600, credit: 'Kanishkamg / Pexels'           }, // joyful traditional
  { path: 'images/story/chapter-2.jpg', id: 30184678, w: 1600, credit: 'Fotographiya / Pexels'         }, // ritual red gold
  { path: 'images/story/chapter-3.jpg', id: 7685849,  w: 1600, credit: 'RDNE Stock / Pexels'           }, // candles ganesha
];

async function download(item) {
  const dest = out(item.path);
  mkdirSync(dirname(dest), { recursive: true });
  if (existsSync(dest)) {
    console.log(`↺ exists  ${item.path}`);
    return { ok: true, skipped: true };
  }
  const u = url(item.id, item.w);
  try {
    const res = await fetch(u, { headers: { 'user-agent': 'Mozilla/5.0' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    writeFileSync(dest, buf);
    const kb = (buf.length / 1024).toFixed(0);
    console.log(`✓ ${kb.padStart(4)} KB  ${item.path}  (${item.credit})`);
    return { ok: true };
  } catch (e) {
    console.log(`✗ FAILED   ${item.path}  → ${e.message}`);
    return { ok: false, error: e.message };
  }
}

console.log(`\nDownloading ${PHOTOS.length} photos to public/images/ …\n`);

const results = [];
// Sequential to be polite to the CDN
for (const p of PHOTOS) {
  results.push(await download(p));
}

const ok = results.filter(r => r.ok).length;
const skipped = results.filter(r => r.skipped).length;
const failed = results.filter(r => !r.ok).length;
console.log(`\nDone — ${ok}/${PHOTOS.length} ok (${skipped} already existed, ${failed} failed)`);

// Write CREDITS file
const credits = [
  '# Photo Credits',
  '',
  'All photos sourced from [Pexels](https://www.pexels.com) under the [Pexels License](https://www.pexels.com/license/) (free for commercial use, no attribution required — but listed below as a courtesy).',
  '',
  '| File | Photographer | Source |',
  '| --- | --- | --- |',
  ...PHOTOS.map(p => `| \`${p.path}\` | ${p.credit} | https://www.pexels.com/photo/${p.id}/ |`),
  '',
];
writeFileSync(out('images/CREDITS.md'), credits.join('\n'));
console.log('✓ Wrote public/images/CREDITS.md');
