import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function Loader() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[100] bg-ink grid place-items-center"
        >
          <div className="text-center">
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="font-display italic text-7xl md:text-8xl gold-text"
            >
              Grace
            </motion.div>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '180px' }}
              transition={{ duration: 1.1, delay: 0.2 }}
              className="h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-4"
            />
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-3 text-[10px] uppercase tracking-widest2 text-gold/70"
            >
              By M&H · Bhopal
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
