import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import reels from '../data/reels.json';

export default function Reels() {
  return (
    <section id="reels" className="relative py-28 md:py-36 overflow-hidden">
      <div className="container-luxe mb-14">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="eyebrow">— Reels & Films</div>
            <h2 className="h-display text-4xl md:text-6xl mt-4">
              Cinema, in <span className="gold-text h-italic">motion.</span>
            </h2>
          </div>
          <p className="md:max-w-sm text-cream/60">A glimpse from our latest weddings — best experienced with sound, savoured in silence.</p>
        </div>
      </div>

      <div className="container-luxe">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {reels.map((r, i) => (
            <ReelCard key={r.id} reel={r} index={i} />
          ))}
        </div>
      </div>

      {/* Marquee */}
      <div className="mt-20 border-y border-gold/15 py-6 overflow-hidden">
        <div className="marquee whitespace-nowrap font-display italic text-3xl md:text-5xl text-cream/30">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex items-center gap-12 pr-12">
              {['Weddings', 'Nikah', 'Engagements', 'Birthdays', 'Sangeet', 'Receptions', 'Corporate'].map((w, j) => (
                <span key={`${k}-${j}`} className="flex items-center gap-12">
                  <span>{w}</span>
                  <span className="text-gold">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReelCard({ reel, index }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.7, delay: index * 0.06 }}
      onMouseEnter={() => { setHovered(true); ref.current?.play?.(); }}
      onMouseLeave={() => { setHovered(false); ref.current?.pause?.(); }}
      className="card-tilt relative aspect-[9/16] overflow-hidden rounded-2xl border border-gold/15 group"
    >
      {/* If a real /videos/{id}.mp4 exists, drop it in and uncomment <video/>.
          We default to the poster so the build is self-contained. */}
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        poster={reel.poster}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <img
        src={reel.poster}
        alt={reel.caption}
        loading="lazy"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${hovered ? 'opacity-0' : 'opacity-100'}`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent opacity-90"/>
      <div className="absolute top-3 right-3 grid place-items-center w-9 h-9 rounded-full bg-ink/60 border border-gold/30 text-gold text-[11px]">▶</div>
      <div className="absolute inset-x-0 bottom-0 p-4">
        <div className="text-cream/85 text-sm font-medium">{reel.caption}</div>
        <div className="text-gold/80 text-[10px] tracking-widest2 uppercase mt-1">Hover to play</div>
      </div>
    </motion.div>
  );
}
