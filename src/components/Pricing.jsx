import { motion } from 'framer-motion';
import pricing from '../data/pricing.json';

export default function Pricing({ onBook }) {
  return (
    <section id="pricing" className="relative py-28 md:py-36">
      <div className="container-luxe">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="eyebrow">— Investment</div>
          <h2 className="h-display text-4xl md:text-6xl mt-4">
            Three ways to <span className="gold-text h-italic">begin.</span>
          </h2>
          <p className="text-cream/60 mt-5">Every event is bespoke — these starting ranges help you align expectations. We’ll quote precisely after a consultation.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {pricing.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className={`relative rounded-[1.5rem] p-8 md:p-10 border transition-all card-tilt ${
                p.featured
                  ? 'border-gold/60 bg-gradient-to-b from-gold/[0.08] to-transparent shadow-[0_30px_80px_-30px_rgba(201,162,75,0.45)]'
                  : 'border-gold/15 bg-ink-800/40'
              }`}
            >
              {p.featured && (
                <div className="absolute -top-3 left-8 px-3 py-1 rounded-full bg-gold text-ink text-[10px] tracking-widest2 uppercase font-medium">Most Loved</div>
              )}
              <div className="eyebrow">{`Tier 0${i + 1}`}</div>
              <h3 className="font-display text-3xl md:text-4xl mt-3 text-cream">{p.name}</h3>
              <p className="text-cream/60 mt-2 text-sm">{p.tagline}</p>

              <div className="mt-7 flex items-baseline gap-2">
                <span className="text-cream/50 text-sm">Starting from</span>
              </div>
              <div className="font-display text-4xl md:text-5xl gold-text mt-1">{p.starting}</div>

              <div className="hairline my-7"/>

              <ul className="space-y-3 text-cream/75 text-[15px]">
                {p.includes.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={onBook}
                className={`mt-9 w-full ${p.featured ? 'btn-gold' : 'btn-ghost justify-center'}`}
              >
                Begin with {p.name.replace('The ', '')}
              </button>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-center text-cream/45 text-sm">Custom proposals available · Travel beyond Bhopal arranged on request.</p>
      </div>
    </section>
  );
}
