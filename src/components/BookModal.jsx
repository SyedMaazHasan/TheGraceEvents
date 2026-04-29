import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import brand from '../data/brand.json';

const STEPS = ['event', 'date', 'budget', 'contact', 'review'];

export default function BookModal({ open, onClose }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    event: '', date: '', guests: '', budget: '', name: '', phone: '', notes: '',
  });
  const [done, setDone] = useState(false);

  const set = (k) => (e) => setData({ ...data, [k]: typeof e === 'string' ? e : e.target.value });

  const close = () => {
    onClose();
    setTimeout(() => { setStep(0); setDone(false); }, 400);
  };

  const submit = () => {
    const text = encodeURIComponent(
`Hi Grace Events! Booking enquiry —
Event: ${data.event}
Date: ${data.date}
Guests: ${data.guests}
Budget: ${data.budget}
Name: ${data.name}
Phone: ${data.phone}
Notes: ${data.notes}`);
    window.open(`https://wa.me/${brand.brand.whatsapp}?text=${text}`, '_blank');
    setDone(true);
  };

  const canNext =
    (step === 0 && data.event) ||
    (step === 1 && data.date) ||
    (step === 2 && data.budget) ||
    (step === 3 && data.name && data.phone) ||
    step === 4;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] bg-ink/85 backdrop-blur-xl grid place-items-center p-4"
          onClick={close}
        >
          <motion.div
            initial={{ y: 30, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl glass rounded-[1.75rem] p-7 md:p-9"
          >
            <button onClick={close} className="absolute top-5 right-5 text-gold w-9 h-9 grid place-items-center rounded-full border border-gold/25 hover:bg-gold hover:text-ink transition">✕</button>

            <div className="eyebrow">— Book a Consultation</div>
            <h3 className="h-display text-3xl md:text-4xl mt-3">Let’s design your <span className="gold-text h-italic">moment.</span></h3>

            {/* Progress */}
            <div className="mt-6 flex gap-1.5">
              {STEPS.map((_, i) => (
                <div key={i} className={`h-[3px] flex-1 rounded-full transition-all duration-500 ${i <= step ? 'bg-gold' : 'bg-cream/15'}`} />
              ))}
            </div>

            {done ? (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-10 text-center">
                <div className="text-5xl mb-4">✦</div>
                <h4 className="h-display text-2xl">Thank you.</h4>
                <p className="text-cream/65 mt-3">We’ve opened WhatsApp with your details. Our team will reply within 24 hours.</p>
                <button onClick={close} className="btn-gold mt-7">Close</button>
              </motion.div>
            ) : (
              <div className="mt-7 min-h-[230px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.35 }}
                  >
                    {step === 0 && (
                      <Group label="What are we celebrating?">
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                          {['Wedding','Nikah','Engagement','Birthday','Sangeet','Other'].map(o => (
                            <Chip key={o} active={data.event===o} onClick={()=>set('event')(o)}>{o}</Chip>
                          ))}
                        </div>
                      </Group>
                    )}

                    {step === 1 && (
                      <Group label="Tentative date">
                        <input type="date" value={data.date} onChange={set('date')} className="input"/>
                        <input type="text" placeholder="Approx. guest count" value={data.guests} onChange={set('guests')} className="input mt-3"/>
                      </Group>
                    )}

                    {step === 2 && (
                      <Group label="Decor budget range">
                        <div className="grid sm:grid-cols-2 gap-2.5">
                          {['₹75K – 1.5L','₹1.5L – 3L','₹3L – 6L','₹6L+'].map(o => (
                            <Chip key={o} active={data.budget===o} onClick={()=>set('budget')(o)}>{o}</Chip>
                          ))}
                        </div>
                      </Group>
                    )}

                    {step === 3 && (
                      <Group label="How can we reach you?">
                        <input type="text" placeholder="Your name" value={data.name} onChange={set('name')} className="input"/>
                        <input type="tel" placeholder="Phone / WhatsApp" value={data.phone} onChange={set('phone')} className="input mt-3"/>
                        <textarea rows={3} placeholder="Anything you’re dreaming of? (optional)" value={data.notes} onChange={set('notes')} className="input mt-3 resize-none"/>
                      </Group>
                    )}

                    {step === 4 && (
                      <Group label="Review">
                        <ul className="text-cream/80 text-sm space-y-1.5">
                          <li><span className="text-gold/70 mr-2">Event</span> {data.event}</li>
                          <li><span className="text-gold/70 mr-2">Date</span> {data.date} · {data.guests || '—'} guests</li>
                          <li><span className="text-gold/70 mr-2">Budget</span> {data.budget}</li>
                          <li><span className="text-gold/70 mr-2">Contact</span> {data.name} · {data.phone}</li>
                          {data.notes && <li><span className="text-gold/70 mr-2">Notes</span> {data.notes}</li>}
                        </ul>
                        <p className="text-cream/45 text-xs mt-4">We’ll open WhatsApp with this enquiry pre-filled.</p>
                      </Group>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            )}

            {!done && (
              <div className="mt-7 flex items-center justify-between gap-3">
                <button
                  onClick={() => setStep(Math.max(0, step - 1))}
                  disabled={step === 0}
                  className="text-cream/60 hover:text-gold disabled:opacity-30 transition text-sm tracking-widest2 uppercase"
                >‹ Back</button>

                {step < STEPS.length - 1 ? (
                  <button onClick={() => canNext && setStep(step + 1)} disabled={!canNext} className="btn-gold disabled:opacity-50 disabled:cursor-not-allowed">
                    Continue
                  </button>
                ) : (
                  <button onClick={submit} className="btn-gold">Send via WhatsApp</button>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Group({ label, children }) {
  return (
    <div>
      <div className="eyebrow mb-3">{label}</div>
      {children}
      <style>{`
        .input{ width:100%; background:rgba(28,26,23,0.6); border:1px solid rgba(201,162,75,0.18); border-radius:0.75rem; padding:0.85rem 1rem; color:#F6EFE3; outline:none; transition:border-color .25s; }
        .input::placeholder{ color:rgba(246,239,227,0.35); }
        .input:focus{ border-color:#C9A24B; }
      `}</style>
    </div>
  );
}

function Chip({ active, children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-4 py-3 rounded-xl text-sm border text-left transition ${active ? 'border-gold bg-gold/10 text-gold' : 'border-gold/15 text-cream/75 hover:border-gold/40'}`}
    >
      {children}
    </button>
  );
}
