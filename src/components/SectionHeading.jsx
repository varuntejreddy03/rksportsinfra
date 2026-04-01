import { motion } from 'framer-motion';
import { fadeUp, useScrollReveal } from '../hooks/useScrollReveal';

export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const { ref, controls } = useScrollReveal();
  const isCenter = align === 'center';

  return (
    <div
      ref={ref}
      className={`flex flex-col gap-2 ${isCenter ? 'items-center text-center' : 'items-start text-left'}`}
    >
      <motion.div
        initial="hidden"
        animate={controls}
        variants={fadeUp}
        className={`flex items-center gap-3 ${isCenter ? 'justify-center' : 'justify-start'}`}
      >
        <span className="h-px w-[30px] bg-brand-cyan/50" />
        <span className="font-body text-xs uppercase tracking-[0.3em] text-brand-cyan">{eyebrow}</span>
        <span className="h-px w-[30px] bg-brand-cyan/50" />
      </motion.div>

      <h2 className="font-display text-5xl uppercase leading-none tracking-widest text-white md:text-7xl">
        {Array.from(title).map((character, index) => (
          <motion.span
            key={`${character}-${index}`}
            initial={{ opacity: 0, y: 18 }}
            animate={controls}
            transition={{ duration: 0.5, delay: 0.02 * index }}
            className="inline-block"
          >
            {character === ' ' ? '\u00A0' : character}
          </motion.span>
        ))}
      </h2>

      {description ? (
        <motion.p
          initial="hidden"
          animate={controls}
          variants={fadeUp}
          custom={0.14}
          className={`font-body text-sm leading-relaxed text-white/60 md:text-lg ${isCenter ? 'max-w-3xl' : 'max-w-2xl'}`}
        >
          {description}
        </motion.p>
      ) : null}
    </div>
  );
}
