import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import portfolio from '../data/portfolio.json';

const CATS = ['All', 'Wedding', 'Nikah', 'Birthday', 'Engagement', 'Luxury Events'];

export default function Portfolio() {
  const [cat, setCat] = useState('All');
  const [active, setActive] = useState(null);

  const items = useMemo(
    () => (cat === 'All' ? portfolio : portfolio.filter((p) => p.category === cat)),
    [cat]
  );

  const openIdx = active != null ? items.findIndex((i) => i.id === active.id) : -1;
  const next = () => openIdx >= 0 && setActive(items[(openIdx + 1) % items.length]);
  const prev = () => openIdx >= 0 && setActive(items[(openIdx - 1 + items.length) % items.length]);

  return (
    <section id="portfolio" className="relative py-28 md:py-36">
      <div className="container-luxe">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
          <div>
            <div className="eyebrow">— Portfolio</div>
            <h2 className="h-display text-4xl md:text-6xl mt-4">
              A gallery of <span className="gold-text h-italic">moments.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-widest2 border transition-all ${
                  cat === c
                    ? 'bg-gold text-ink border-gold'
                    : 'border-gold/25 text-cream/70 hover:border-gold/60 hover:text-gold'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
          <AnimatePresence>
            {items.map((p, i) => (
              <motion.button
                key={p.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, delay: (i % 6) * 0.05 }}
                onClick={() => setActive(p)}
                className={`group relative mb-5 w-full block break-inside-avoid overflow-hidden rounded-2xl border border-gold/10 bg-ink-800 ${
                  p.span === 'tall' ? 'aspect-[3/4]' : p.span === 'wide' ? 'aspect-[5/4]' : 'aspect-square'
                }`}
              >
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-[1.2s] group-hover:scale-110 group-hover:blur-[2px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 ring-0 group-hover:ring-1 ring-gold/40 rounded-2xl transition" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-left">
                  <div className="text-[10px] tracking-widest2 uppercase text-gold/80">{p.category}</div>
                  <div className="font-display text-2xl text-cream mt-1">{p.title}</div>
                  <div className="mt-2 text-cream/55 text-xs translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                    {p.tags.join(' · ')}
                  </div>
                </div>
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full grid place-items-center bg-ink/60 border border-gold/30 text-gold opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 13L13 1M13 1H4M13 1v9" stroke="currentColor" strokeWidth="1.5"/></svg>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-ink/95 backdrop-blur-2xl flex items-center justify-center p-4"
            onClick={() => setActive(null)}
          >
            <button onClick={(e)=>{e.stopPropagation();setActive(null);}} className="absolute top-6 right-6 text-gold text-2xl w-11 h-11 grid place-items-center rounded-full border border-gold/30 hover:bg-gold hover:text-ink transition">✕</button>
            <button onClick={(e)=>{e.stopPropagation();prev();}} className="absolute left-4 md:left-10 text-gold text-3xl w-12 h-12 grid place-items-center rounded-full border border-gold/30 hover:bg-gold hover:text-ink transition">‹</button>
            <button onClick={(e)=>{e.stopPropagation();next();}} className="absolute right-4 md:right-10 text-gold text-3xl w-12 h-12 grid place-items-center rounded-full border border-gold/30 hover:bg-gold hover:text-ink transition">›</button>

            <motion.div
              key={active.id}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.97, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
              className="max-w-6xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-gold/20">
                <img src={active.image} alt={active.title} className="w-full h-full object-cover" />
              </div>
              <div className="mt-5 flex flex-col md:flex-row md:items-end md:justify-between gap-3">
                <div>
                  <div className="eyebrow">{active.category}</div>
                  <h3 className="h-display text-3xl md:text-4xl text-cream mt-2">{active.title}</h3>
                  <p className="text-cream/70 mt-2 max-w-xl">{active.blurb}</p>
                </div>
                <div className="text-cream/50 text-xs tracking-widest2 uppercase">
                  {active.tags.join(' · ')}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
