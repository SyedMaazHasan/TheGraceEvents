import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from '../data/styles.json';

gsap.registerPlugin(ScrollTrigger);

export default function SignatureStyles() {
  const trackRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;
      const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
      if (!isDesktop) return;

      const distance = track.scrollWidth - window.innerWidth + 80;
      gsap.to(track, {
        x: -distance,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${distance + 200}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="styles" ref={sectionRef} className="relative py-24 md:py-32 overflow-hidden">
      <div className="container-luxe mb-16 md:mb-20">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="eyebrow">— Signature Styles</div>
            <h2 className="h-display text-4xl md:text-6xl mt-4 max-w-2xl">
              Five worlds we love to <span className="gold-text h-italic">build.</span>
            </h2>
          </div>
          <p className="md:max-w-sm text-cream/60">Choose a starting palette — every event is then composed around your story, venue and season.</p>
        </div>
      </div>

      <div className="lg:h-[80vh] flex items-center">
        <div ref={trackRef} className="flex gap-6 md:gap-8 px-6 md:px-10 lg:pl-[8vw] lg:pr-0">
          {styles.map((s, i) => (
            <motion.article
              key={s.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ duration: 0.8, delay: i * 0.05 }}
              className="card-tilt relative w-[78vw] sm:w-[58vw] md:w-[44vw] lg:w-[32vw] xl:w-[28vw] shrink-0 overflow-hidden rounded-[1.5rem] border border-gold/15"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={s.image}
                  alt={s.name}
                  className="w-full h-full object-cover transition-transform duration-[1.4s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                <div className="absolute top-5 left-5 eyebrow">0{i + 1}</div>
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                  <h3 className="h-display text-3xl md:text-4xl text-cream">{s.name}</h3>
                  <p className="mt-2 text-gold/90 text-sm italic">{s.tagline}</p>
                  <p className="mt-3 text-cream/65 text-sm leading-relaxed line-clamp-3">{s.description}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
