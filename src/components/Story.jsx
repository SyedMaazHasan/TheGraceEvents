import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import RevealText from './RevealText';

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  {
    eyebrow: 'Chapter I — Emotion',
    title: 'A feeling, before a frame.',
    body:
      'Every celebration begins with an emotion — a memory of grandmother’s jasmine, the gold of a Bhopal sunset, the hush before vows. We listen first, design second.',
  },
  {
    eyebrow: 'Chapter II — Story',
    title: 'Designed around your story.',
    body:
      'Mood-boards, sketches and 3D walk-throughs translate your story into spaces — so the room itself becomes part of the narrative your guests will remember.',
  },
  {
    eyebrow: 'Chapter III — Craft',
    title: 'Hand-built. Petal by petal.',
    body:
      'Our atelier handcrafts every drape, mandap and centerpiece. Florals are sourced fresh, lighting is layered live, and finishes are styled in-person — not ordered off a shelf.',
  },
];

export default function Story() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.story-block').forEach((el) => {
        gsap.from(el, {
          y: 80,
          opacity: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 82%' },
        });
      });

      gsap.utils.toArray('.story-img').forEach((el) => {
        gsap.to(el, {
          yPercent: -18,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="story" className="relative py-32 md:py-44">
      <div className="container-luxe">
        <div className="text-center mb-24">
          <div className="eyebrow">— The Atelier</div>
          <h2 className="h-display text-4xl md:text-6xl mt-4 max-w-3xl mx-auto">
            <RevealText text="Decor that feels" /> <RevealText text="like an" delay={0.15} /> <span className="gold-text h-italic"><RevealText text="heirloom." delay={0.3}/></span>
          </h2>
        </div>

        <div className="space-y-32 md:space-y-44">
          {chapters.map((c, idx) => (
            <div
              key={idx}
              className={`story-block grid md:grid-cols-12 gap-10 items-center ${idx % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}
            >
              <div className="md:col-span-6">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-gold/15">
                  <img
                    src={`/images/story/chapter-${idx + 1}.jpg`}
                    alt=""
                    className="story-img absolute inset-0 w-full h-[120%] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent"/>
                  <div className="absolute left-6 bottom-6 text-cream/80 text-xs tracking-widest2 uppercase">
                    {String(idx + 1).padStart(2, '0')} / 03
                  </div>
                </div>
              </div>
              <div className="md:col-span-6 md:px-8">
                <div className="eyebrow">{c.eyebrow}</div>
                <h3 className="h-display text-3xl md:text-5xl mt-4 leading-tight">
                  {c.title.split(' ').slice(0, -1).join(' ')}{' '}
                  <span className="gold-text h-italic">{c.title.split(' ').slice(-1)}</span>
                </h3>
                <p className="mt-6 text-cream/70 leading-relaxed text-lg max-w-lg">{c.body}</p>
                <div className="mt-8 hairline w-32" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
