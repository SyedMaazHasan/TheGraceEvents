import { motion } from 'framer-motion';

/**
 * Word-by-word reveal heading.
 */
export default function RevealText({ text, className = '', as: Tag = 'span', delay = 0, stagger = 0.08 }) {
  const words = text.split(' ');
  return (
    <Tag className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="reveal-mask align-baseline" aria-hidden="true">
          <motion.span
            initial={{ y: '110%' }}
            whileInView={{ y: '0%' }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1], delay: delay + i * stagger }}
            className="inline-block pr-[0.25em]"
          >
            {w}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
