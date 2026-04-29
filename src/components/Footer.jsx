import brand from '../data/brand.json';

export default function Footer() {
  return (
    <footer className="relative pt-24 pb-10 border-t border-gold/15 mt-10">
      <div className="container-luxe">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="grid place-items-center w-12 h-12 rounded-full bg-gradient-to-br from-gold-light to-gold-dark text-ink font-display italic text-2xl">G</span>
              <div>
                <div className="font-display text-xl">{brand.brand.name}</div>
                <div className="text-[10px] uppercase tracking-widest2 text-gold/80">{brand.brand.subtitle}</div>
              </div>
            </div>
            <p className="mt-6 text-cream/55 max-w-sm">{brand.brand.tagline} A boutique decor atelier crafting weddings, nikahs and unforgettable celebrations.</p>
          </div>

          <div className="md:col-span-3">
            <div className="eyebrow mb-4">Atelier</div>
            <ul className="space-y-2 text-cream/70 text-sm">
              <li><a href="#story" className="hover:text-gold transition">Our Story</a></li>
              <li><a href="#styles" className="hover:text-gold transition">Signature Styles</a></li>
              <li><a href="#portfolio" className="hover:text-gold transition">Portfolio</a></li>
              <li><a href="#pricing" className="hover:text-gold transition">Investment</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="eyebrow mb-4">Reach Us</div>
            <ul className="space-y-2 text-cream/70 text-sm">
              <li>{brand.brand.city}</li>
              <li><a href={`mailto:${brand.brand.email}`} className="hover:text-gold transition">{brand.brand.email}</a></li>
              <li><a href={`tel:${brand.brand.phone}`} className="hover:text-gold transition">{brand.brand.phone}</a></li>
              <li><a href={brand.brand.instagram} target="_blank" rel="noreferrer" className="hover:text-gold transition">@the_grace_events__</a></li>
            </ul>
          </div>
        </div>

        <div className="hairline mt-14"/>
        <div className="mt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-cream/40 text-xs">
          <div>© {new Date().getFullYear()} {brand.brand.name}. All rights reserved.</div>
          <div className="font-display italic text-gold/70">— Crafted with grace.</div>
        </div>
      </div>
    </footer>
  );
}
