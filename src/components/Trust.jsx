import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import testimonials from '../data/testimonials.json';

const STATS = [
  { n: 180, suffix: '+', label: 'Events Crafted' },
  { n: 12,  suffix: '',  label: 'Cities Travelled' },
  { n: 98,  suffix: '%', label: 'Five-Star Reviews' },
  { n: 7,   suffix: 'yr', label: 'Atelier Heritage' },
];

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-15%' });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf, start;
    const dur = 1600;
    const step = (t) => {
      if (!start) start = t;
      const p = Math.min((t - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return <span ref={ref}>{n}{suffix}</span>;
}

export default function Trust() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % testimonials.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative py-28 md:py-36">
      <div className="container-luxe">
        <div className="grid lg:grid-cols-12 gap-14 items-center">
          {/* Stats */}
          <div className="lg:col-span-7">
            <div className="eyebrow">— Trusted by families across India</div>
            <h2 className="h-display text-4xl md:text-6xl mt-4 leading-tight">
              Quietly building <span className="gold-text h-italic">heirlooms</span> since 2018.
            </h2>

            <div className="mt-12 grid grid-cols-2 gap-y-10 gap-x-6 max-w-xl">
              {STATS.map((s, idx) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                >
                  <div className="font-display text-5xl md:text-6xl gold-text">
                    <Counter value={s.n} suffix={s.suffix} />
                  </div>
                  <div className="mt-2 text-cream/55 text-xs tracking-widest2 uppercase">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Testimonial */}
          <div className="lg:col-span-5">
            <div className="relative glass rounded-[1.75rem] p-8 md:p-10">
              <div className="absolute -top-6 left-8 font-display italic text-7xl text-gold/80 select-none">“</div>
              <motion.blockquote
                key={testimonials[i].id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-lg md:text-xl text-cream/85 leading-relaxed font-light"
              >
                {testimonials[i].quote}
              </motion.blockquote>
              <div className="mt-7 flex items-center justify-between">
                <div>
                  <div className="text-gold tracking-widest2 uppercase text-xs">{testimonials[i].name}</div>
                  <div className="text-cream/50 text-sm mt-1">{testimonials[i].event}</div>
                </div>
                <div className="text-gold tracking-widest2 text-sm">★★★★★</div>
              </div>
              <div className="mt-6 flex gap-2">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setI(idx)}
                    aria-label={`Testimonial ${idx + 1}`}
                    className={`h-[2px] transition-all duration-500 ${idx === i ? 'w-8 bg-gold' : 'w-4 bg-cream/20'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
