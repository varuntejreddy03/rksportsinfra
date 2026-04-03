import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ChevronDown, MapPin, Phone } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import { useCountUp } from '../hooks/useCountUp';

const HERO_IMAGES = [
  '/hero-bg-1.jpg',
  '/hero-bg-2.jpg',
  '/hero-bg-3.jpg',
  '/hero-bg-4.jpg'
];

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
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const headingLines = [
    ['RK SPORTS', 'INFRA'],
    ['BUILDING WORLD-CLASS', 'INFRASTRUCTURE'],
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
        className="absolute inset-0 scale-110"
      >
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${HERO_IMAGES[currentImageIndex]}')` }}
          />
        </AnimatePresence>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40" />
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
            <span className="font-body text-xs uppercase tracking-widest text-cyan-400">TURNKEY SPORTS PROJECTS</span>
          </motion.div>

          <div className="leading-tight">
            <h1 className="flex flex-col gap-1 font-display uppercase tracking-wider">
              <span className="text-5xl text-white sm:text-6xl md:text-[90px]">
                <motion.span
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="inline-block"
                >
                  RK SPORTS INFRA
                </motion.span>
              </span>
              <span className="text-3xl text-cyan-400 sm:text-4xl md:text-[60px] md:mt-2">
                <motion.span
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="inline-block"
                >
                  Building World-Class Sports Infrastructure
                </motion.span>
              </span>
            </h1>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-6 max-w-2xl font-body text-base text-white/80 leading-relaxed md:text-lg"
          >
            From Box Cricket Arenas to Professional Courts – We Design, Build & Deliver Complete Turnkey Sports Projects Across Andhra Pradesh, Telangana, Tamil Nadu, and Karnataka.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="mt-8 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="#contact"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-cyan-400 px-8 py-3 font-body text-sm font-bold uppercase tracking-widest text-[#0B0F1A] transition hover:scale-105"
            >
              <MapPin className="h-4 w-4" />
              GET FREE SITE VISIT
            </a>
            <a
              href="tel:+919963445851"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/40 px-8 py-3 font-body text-sm uppercase tracking-widest text-white transition hover:border-cyan-400 hover:text-cyan-400"
            >
              <Phone className="h-4 w-4" />
              CALL NOW
            </a>
          </motion.div>

          <div
            ref={statsRef}
            className="mt-12 grid grid-cols-2 gap-4 md:flex md:flex-wrap md:items-start md:gap-8"
          >
            <HeroStat value={50} suffix="+" label="Projects Delivered" enabled={statsInView} />
            <div className="hidden h-8 w-px bg-cyan-400/30 md:block" />
            <HeroStat value={100} suffix="%" label="Client Satisfaction" enabled={statsInView} delay={0.1} />
            <div className="hidden h-8 w-px bg-cyan-400/30 md:block" />
            <HeroStat value={1} label="Turnkey Solutions" enabled={statsInView} delay={0.2} />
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
