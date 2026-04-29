import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

/**
 * Pure-JS before/after slider — no backend, no libs.
 */
export default function BeforeAfter({
  before = '/images/portfolio/nikah-1.jpg',
  after = '/images/portfolio/luxury-1.jpg',
}) {
  const wrapRef = useRef(null);
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);

  useEffect(() => {
    const onUp = () => (dragging.current = false);
    const onMove = (e) => {
      if (!dragging.current || !wrapRef.current) return;
      const r = wrapRef.current.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
      setPos(Math.max(0, Math.min(100, (x / r.width) * 100)));
    };
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchend', onUp);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onMove);
    return () => {
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchend', onUp);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onMove);
    };
  }, []);

  return (
    <section className="relative py-28 md:py-36">
      <div className="container-luxe">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4">
            <div className="eyebrow">— Before / After</div>
            <h2 className="h-display text-4xl md:text-5xl mt-4">
              The same room, <span className="gold-text h-italic">re-imagined.</span>
            </h2>
            <p className="text-cream/60 mt-5">Drag the divider to see how a bare hall transforms into a setting your guests will remember for a lifetime.</p>
            <div className="mt-7 hairline w-32"/>
            <ul className="mt-7 space-y-2 text-cream/65 text-sm">
              <li>· Layered florals & drapery</li>
              <li>· Custom-built mandap & seating</li>
              <li>· Cinematic warm-light wash</li>
            </ul>
          </div>

          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.9 }}
              ref={wrapRef}
              className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-gold/15 select-none cursor-ew-resize"
              onMouseDown={() => (dragging.current = true)}
              onTouchStart={() => (dragging.current = true)}
            >
              <img src={after} alt="After" className="absolute inset-0 w-full h-full object-cover" draggable="false"/>
              <div
                className="absolute inset-y-0 left-0 overflow-hidden"
                style={{ width: `${pos}%` }}
              >
                <img src={before} alt="Before" className="absolute inset-0 h-full w-[100vw] max-w-none object-cover" style={{ width: wrapRef.current ? wrapRef.current.offsetWidth : '100%' }} draggable="false"/>
              </div>

              {/* labels */}
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full glass text-[10px] tracking-widest2 uppercase text-cream/85">Before</div>
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-gold text-ink text-[10px] tracking-widest2 uppercase">After</div>

              {/* Divider */}
              <div className="absolute inset-y-0" style={{ left: `${pos}%` }}>
                <div className="absolute inset-y-0 -translate-x-1/2 w-[2px] bg-gradient-to-b from-gold-light via-gold to-gold-dark shadow-[0_0_24px_rgba(201,162,75,0.6)]"/>
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gold text-ink grid place-items-center font-bold animate-pulse-glow">
                  ⇆
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
