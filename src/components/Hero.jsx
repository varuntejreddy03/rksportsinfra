import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import { useCountUp } from '../hooks/useCountUp';

function HeroStat({ value, label, prefix = '', suffix = '', enabled, delay = 0 }) {
  const count = useCountUp({ end: value, enabled, duration: 1800 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="flex flex-col"
    >
      <span className="font-display text-5xl text-brand-cyan drop-shadow-[0_0_20px_rgba(0,194,255,0.6)]">
        {prefix}
        {count}
        {suffix}
      </span>
      <span className="font-body text-xs uppercase tracking-[0.2em] text-white/50">{label}</span>
    </motion.div>
  );
}

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const [statsRef, statsInView] = useInView({ threshold: 0.3, triggerOnce: true });
  const headingLines = [
    ['WE', 'BUILD'],
    ['YOUR', 'FUTURE'],
  ];

  return (
    <section
      ref={sectionRef}
      id="home"
      data-section
      className="relative h-screen overflow-hidden px-6 clip-diagonal-down md:px-12 lg:px-24"
    >
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 scale-110 bg-cover bg-center"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1459865264687-595d652de67e?w=1600')",
          }}
        />
      </motion.div>
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-5" />

      <div className="relative z-10 flex h-full flex-col justify-center pt-24 sm:pt-28 md:pt-32">
        <div className="max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 px-3 py-1"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
            <span className="font-body text-xs uppercase tracking-widest text-cyan-400">AS SEEN ON CITY NEWS</span>
          </motion.div>

          <div className="leading-none">
            {headingLines.map((words, lineIndex) => (
              <div
                key={words.join(' ')}
                className={`flex flex-wrap gap-x-4 font-display text-6xl uppercase tracking-wider sm:text-7xl md:text-[140px] ${
                  lineIndex === 1 ? 'text-cyan-400' : 'text-white'
                }`}
              >
                {words.map((word, wordIndex) => (
                  <motion.span
                    key={word}
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: (lineIndex * 2 + wordIndex) * 0.15 }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                ))}
              </div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-4 max-w-xl font-body text-sm text-white/70 md:text-lg"
          >
            Andhra Pradesh&apos;s #1 Sports Infrastructure Developer - From Box Cricket Arenas to World-Class
            Multi-Sport Courts.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="mt-8 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="#projects"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-cyan-400 px-8 py-3 font-body text-sm font-bold uppercase tracking-widest text-[#0B0F1A] transition hover:scale-105"
            >
              EXPLORE PROJECTS
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/40 px-8 py-3 font-body text-sm uppercase tracking-widest text-white transition hover:border-cyan-400 hover:text-cyan-400"
            >
              GET FREE QUOTE
            </a>
          </motion.div>

          <div
            ref={statsRef}
            className="mt-16 grid grid-cols-2 gap-4 md:flex md:flex-wrap md:items-start md:gap-8"
          >
            <HeroStat value={50} suffix="+" label="Projects" enabled={statsInView} />
            <div className="hidden h-8 w-px bg-cyan-400/30 md:block" />
            <HeroStat value={100} suffix="%" label="Satisfaction" enabled={statsInView} delay={0.1} />
            <div className="hidden h-8 w-px bg-cyan-400/30 md:block" />
            <HeroStat value={5} suffix="+" label="Years" enabled={statsInView} delay={0.2} />
            <div className="hidden h-8 w-px bg-cyan-400/30 md:block" />
            <HeroStat value={1} prefix="AP #" label="Choice" enabled={statsInView} delay={0.3} />
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center text-white/40"
      >
        <span className="font-body text-xs uppercase tracking-widest">SCROLL</span>
        <ChevronDown className="mt-2 h-5 w-5 animate-bounce text-cyan-400" />
      </a>
    </section>
  );
}
