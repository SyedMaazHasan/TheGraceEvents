import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import brand from '../data/brand.json';

const links = [
  { href: '#story',     label: 'Story' },
  { href: '#styles',    label: 'Signature' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#reels',     label: 'Reels' },
  { href: '#pricing',   label: 'Investment' },
  { href: '#contact',   label: 'Contact' },
];

export default function Navbar({ onBook }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (href) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) {
      window.__lenis ? window.__lenis.scrollTo(el, { offset: -60 }) : el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? 'py-3' : 'py-5'}`}
      >
        <div className="container-luxe">
          <div className={`glass rounded-full flex items-center justify-between pl-5 pr-2 py-2 transition-all ${scrolled ? 'shadow-[0_20px_50px_-25px_rgba(201,162,75,0.4)]' : ''}`}>
            <a href="#top" onClick={(e)=>{e.preventDefault();go('#top');}} className="flex items-center gap-2.5 group">
              <span className="grid place-items-center w-9 h-9 rounded-full bg-gradient-to-br from-gold-light to-gold-dark text-ink font-display italic text-lg">G</span>
              <span className="hidden sm:flex flex-col leading-tight">
                <span className="font-display text-[15px] tracking-wide text-cream">{brand.brand.name}</span>
                <span className="text-[10px] tracking-widest2 text-gold/80 uppercase">{brand.brand.subtitle}</span>
              </span>
            </a>

            <nav className="hidden lg:flex items-center gap-7 text-[13px] uppercase tracking-widest2 text-cream/80">
              {links.map((l) => (
                <a key={l.href} href={l.href}
                  onClick={(e)=>{e.preventDefault();go(l.href);}}
                  className="relative hover:text-gold transition group">
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full"/>
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <button onClick={onBook} className="btn-gold !py-2.5 !px-5 text-[13px]">Book Consult</button>
              <button
                aria-label="Open menu"
                onClick={() => setOpen(true)}
                className="lg:hidden grid place-items-center w-10 h-10 rounded-full border border-gold/25 text-gold"
              >
                <svg width="18" height="14" viewBox="0 0 18 14" fill="none"><path d="M0 1h18M0 7h18M0 13h12" stroke="currentColor" strokeWidth="1.5"/></svg>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-ink/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex items-center justify-between p-5">
              <span className="font-display italic text-gold text-2xl">Grace</span>
              <button onClick={()=>setOpen(false)} className="text-gold text-2xl">✕</button>
            </div>
            <nav className="flex flex-col items-center gap-6 mt-16 font-display text-3xl">
              {links.map((l, i) => (
                <motion.a key={l.href} href={l.href}
                  initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.05 + i * 0.06 }}
                  onClick={(e)=>{e.preventDefault();go(l.href);}}
                  className="text-cream hover:text-gold transition italic"
                >
                  {l.label}
                </motion.a>
              ))}
              <button onClick={()=>{setOpen(false);onBook();}} className="btn-gold mt-6">Book Consult</button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
