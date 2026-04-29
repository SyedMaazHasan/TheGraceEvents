import { useState } from 'react';
import { motion } from 'framer-motion';
import brand from '../data/brand.json';

export default function Contact({ onBook }) {
  const [form, setForm] = useState({ name: '', email: '', event: 'Wedding', date: '', message: '' });

  const handle = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Enquiry — ${form.event} (${form.date || 'Date TBD'})`);
    const body = encodeURIComponent(
      `Hi Grace Events team,\n\nName: ${form.name}\nEmail: ${form.email}\nEvent: ${form.event}\nDate: ${form.date}\n\n${form.message}\n\n— Sent from thegraceevents.in`
    );
    window.location.href = `mailto:${brand.brand.email}?subject=${subject}&body=${body}`;
  };

  const wa = `https://wa.me/${brand.brand.whatsapp}?text=${encodeURIComponent("Hi! I'd like to enquire about decor for my upcoming event.")}`;

  return (
    <section id="contact" className="relative py-28 md:py-36">
      <div className="container-luxe">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="eyebrow">— Begin Together</div>
            <h2 className="h-display text-4xl md:text-6xl mt-4 leading-tight">
              Let’s craft <span className="gold-text h-italic">your moment.</span>
            </h2>
            <p className="text-cream/65 mt-6 max-w-md">
              Tell us about your day — we’ll respond within 24 hours with a moodboard and an honest conversation about your investment.
            </p>

            <div className="mt-10 space-y-5 text-cream/80">
              <a href={`tel:${brand.brand.phone}`} className="flex items-center gap-4 group">
                <span className="grid place-items-center w-11 h-11 rounded-full border border-gold/30 text-gold group-hover:bg-gold group-hover:text-ink transition">☎</span>
                <span><span className="block text-[10px] uppercase tracking-widest2 text-gold/70">Call</span>{brand.brand.phone}</span>
              </a>
              <a href={`mailto:${brand.brand.email}`} className="flex items-center gap-4 group">
                <span className="grid place-items-center w-11 h-11 rounded-full border border-gold/30 text-gold group-hover:bg-gold group-hover:text-ink transition">✉</span>
                <span><span className="block text-[10px] uppercase tracking-widest2 text-gold/70">Email</span>{brand.brand.email}</span>
              </a>
              <a href={brand.brand.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
                <span className="grid place-items-center w-11 h-11 rounded-full border border-gold/30 text-gold group-hover:bg-gold group-hover:text-ink transition">◎</span>
                <span><span className="block text-[10px] uppercase tracking-widest2 text-gold/70">Instagram</span>@the_grace_events__</span>
              </a>
              <a href={wa} target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
                <span className="grid place-items-center w-11 h-11 rounded-full border border-gold/30 text-gold group-hover:bg-gold group-hover:text-ink transition">⌬</span>
                <span><span className="block text-[10px] uppercase tracking-widest2 text-gold/70">WhatsApp</span>Message us instantly</span>
              </a>
            </div>

            <div className="mt-10 hairline w-32"/>
            <p className="mt-6 text-cream/45 text-sm">{brand.brand.city} · Available pan-India</p>
          </div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.8 }}
            onSubmit={submit}
            className="lg:col-span-7 glass rounded-[1.75rem] p-8 md:p-10 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Your Name" value={form.name} onChange={handle('name')} required />
              <Field label="Email" type="email" value={form.email} onChange={handle('email')} required />
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-[10px] uppercase tracking-widest2 text-gold/70 mb-2">Event Type</label>
                <select value={form.event} onChange={handle('event')} className="w-full bg-ink-700/60 border border-gold/15 rounded-xl px-4 py-3.5 text-cream focus:border-gold focus:outline-none transition">
                  {['Wedding', 'Nikah', 'Engagement', 'Birthday', 'Sangeet / Reception', 'Corporate / Other'].map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
              <Field label="Tentative Date" type="date" value={form.date} onChange={handle('date')} />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-widest2 text-gold/70 mb-2">Your Vision</label>
              <textarea
                rows={5}
                value={form.message}
                onChange={handle('message')}
                placeholder="Tell us about your day — palette, venue, guest count, anything you’re dreaming of..."
                className="w-full bg-ink-700/60 border border-gold/15 rounded-xl px-4 py-3.5 text-cream placeholder:text-cream/35 focus:border-gold focus:outline-none transition resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button type="submit" className="btn-gold flex-1 justify-center">Send Enquiry</button>
              <button type="button" onClick={onBook} className="btn-ghost justify-center">Book Consultation</button>
            </div>
            <p className="text-cream/40 text-xs">By sending, you agree to be contacted regarding your enquiry. No spam — ever.</p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, ...props }) {
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-widest2 text-gold/70 mb-2">{label}</label>
      <input
        {...props}
        className="w-full bg-ink-700/60 border border-gold/15 rounded-xl px-4 py-3.5 text-cream placeholder:text-cream/35 focus:border-gold focus:outline-none transition"
      />
    </div>
  );
}
