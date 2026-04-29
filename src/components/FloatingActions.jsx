import { useEffect, useState } from 'react';
import brand from '../data/brand.json';

export default function FloatingActions() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const wa = `https://wa.me/${brand.brand.whatsapp}?text=${encodeURIComponent("Hi Grace Events! I'd love to talk about decor for my upcoming event.")}`;

  return (
    <div className={`fixed bottom-5 right-5 z-50 flex flex-col gap-3 transition-all duration-500 ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
      <button
        onClick={() => window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className="grid place-items-center w-12 h-12 rounded-full glass text-gold hover:bg-gold hover:text-ink transition"
      >
        ↑
      </button>
      <a
        href={wa}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp us"
        className="group relative grid place-items-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-[0_18px_40px_-12px_rgba(37,211,102,0.7)] animate-pulse-glow hover:scale-110 transition"
      >
        <svg width="26" height="26" viewBox="0 0 32 32" fill="currentColor"><path d="M19.11 17.36c-.27-.13-1.6-.79-1.85-.88-.25-.09-.43-.13-.61.13-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.13-1.13-.42-2.16-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.41.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.13-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.27 0 1.34.97 2.63 1.11 2.81.14.18 1.91 2.91 4.63 4.08.65.28 1.15.45 1.55.58.65.21 1.24.18 1.71.11.52-.08 1.6-.65 1.83-1.29.23-.63.23-1.18.16-1.29-.07-.11-.25-.18-.52-.32zM16.02 4C9.39 4 4 9.39 4 16.02c0 2.12.55 4.18 1.6 6L4 28l6.18-1.62a12 12 0 0 0 5.84 1.49h.01c6.63 0 12.02-5.39 12.02-12.02C28.05 9.4 22.66 4 16.02 4zm0 21.7h-.01a9.7 9.7 0 0 1-4.95-1.36l-.36-.21-3.67.96.98-3.58-.23-.37a9.7 9.7 0 0 1-1.49-5.18c0-5.36 4.36-9.72 9.73-9.72 2.6 0 5.04 1.01 6.88 2.85a9.66 9.66 0 0 1 2.85 6.88c-.01 5.36-4.37 9.73-9.73 9.73z"/></svg>
        <span className="absolute right-16 bg-ink text-cream px-3 py-1.5 rounded-lg text-xs whitespace-nowrap border border-gold/20 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition pointer-events-none">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  );
}
