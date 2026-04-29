import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import RevealText from './RevealText';

const HERO_SLIDES = [
  { src: '/images/hero/hero-1.jpg', kicker: 'Wedding · Bhopal' },
  { src: '/images/hero/hero-2.jpg', kicker: 'Reception' },
  { src: '/images/hero/hero-3.jpg', kicker: 'Mandap' },
  { src: '/images/hero/hero-4.jpg', kicker: 'Outdoor Ceremony' },
];

export default function Hero({ onBook }) {
  const [i, setI] = useState(0);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 200]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % HERO_SLIDES.length), 5500);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="top" className="relative h-[100svh] w-full overflow-hidden">
      {/* Slideshow with ken-burns + crossfade */}
      <div className="absolute inset-0">
        <AnimatePresence>
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: [0.4, 0, 0.2, 1] }}
            className="absolute inset-0"
          >
            <img
              src={HERO_SLIDES[i].src}
              alt=""
              className="w-full h-full object-cover kenburns"
              draggable="false"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Vignette + gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/30 to-ink pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.7)_100%)] pointer-events-none" />

      {/* Content */}
      <motion.div
        style={{ y, opacity }}
        className="container-luxe relative z-10 h-full flex flex-col justify-end pb-24 md:pb-32"
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="eyebrow"
        >
          The Grace Events  ·  By M&H  ·  Bhopal
        </motion.span>

        <h1 className="h-display text-cream mt-5 text-[14vw] md:text-[7.5vw] lg:text-[6.4vw] leading-[0.92]">
          <RevealText text="Elegance in" className="block" />
          <span className="block">
            <RevealText text="every" className="gold-text h-italic" delay={0.3} />{' '}
            <RevealText text="corner" delay={0.45} />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-6 max-w-xl text-cream/70 text-base md:text-lg leading-relaxed"
        >
          A boutique decor atelier crafting cinematic weddings, intimate nikahs and
          unforgettable celebrations — petal by petal, candle by candle.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <a href="#portfolio" onClick={(e)=>{e.preventDefault();window.__lenis?.scrollTo('#portfolio',{offset:-40});}} className="btn-gold">
            Explore Our Creations
            <svg width="18" height="12" viewBox="0 0 18 12" fill="none"><path d="M1 6h16m0 0L12 1m5 5l-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
          </a>
          <button onClick={onBook} className="btn-ghost">Book a Consultation</button>
        </motion.div>

        {/* slide kicker + dots */}
        <div className="mt-12 flex items-center justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={HERO_SLIDES[i].kicker}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.5 }}
              className="text-cream/60 text-xs tracking-widest2 uppercase"
            >
              — {HERO_SLIDES[i].kicker}
            </motion.div>
          </AnimatePresence>
          <div className="flex gap-2">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-[2px] transition-all duration-500 ${idx === i ? 'w-10 bg-gold' : 'w-5 bg-cream/30 hover:bg-cream/60'}`}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}
        className="absolute left-1/2 -translate-x-1/2 bottom-6 z-10 flex flex-col items-center gap-2 text-gold/70"
      >
        <span className="text-[10px] tracking-widest2 uppercase">Scroll</span>
        <span className="block w-px h-10 bg-gradient-to-b from-gold to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}
