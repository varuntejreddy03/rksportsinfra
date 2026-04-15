import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Mail, Menu, X } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import BrandMark from './components/BrandMark';
import {
  ABOUT_PARAGRAPHS,
  CONTACT_INFO,
  HERO_VIDEO_ID,
  LINEN_TEXTURE,
  NAV_LINKS,
  PROJECT_TYPES,
  PROJECT_GALLERY,
  QUICK_LINKS,
  SERVICE_CARDS,
  SHOWCASE_VIDEOS,
  STATS,
  TRUST_ITEMS,
  WHY_POINTS,
} from './data/siteContent';
import { useCountUp } from './hooks/useCountUp';

const EASE = [0.22, 1, 0.36, 1];

const heroBackground = {
  backgroundImage: [
    'linear-gradient(180deg, rgba(5,8,5,0.55) 0%, rgba(5,8,5,0.82) 100%)',
    "url('/hero-bg-1.jpg')",
  ].join(', '),
  backgroundSize: 'cover',
  backgroundPosition: 'center',
};

const aboutBackground = {
  backgroundImage: [
    'linear-gradient(180deg, rgba(5,8,5,0.88) 0%, rgba(10,15,10,0.93) 100%)',
    "url('/hero-bg-2.jpg')",
  ].join(', '),
  backgroundSize: 'cover',
  backgroundPosition: 'center top',
};

const servicesBackground = {
  backgroundImage: [
    'linear-gradient(180deg, rgba(5,8,5,0.91) 0%, rgba(10,15,10,0.95) 100%)',
    "url('/hero-bg-3.jpg')",
  ].join(', '),
  backgroundSize: 'cover',
  backgroundPosition: 'center',
};

const showcaseBackground = {
  backgroundImage: [
    'linear-gradient(180deg, rgba(5,8,5,0.90) 0%, rgba(5,8,5,0.95) 100%)',
    "url('/hero-bg-4.jpg')",
  ].join(', '),
  backgroundSize: 'cover',
  backgroundPosition: 'center',
};

const whyBackground = {
  backgroundImage: [
    'linear-gradient(135deg, rgba(5,8,5,0.88) 0%, rgba(13,43,26,0.92) 100%)',
    "url('/hero-bg-1.jpg')",
  ].join(', '),
  backgroundSize: 'cover',
  backgroundPosition: 'center bottom',
};

const ctaBackground = {
  backgroundImage: [
    'linear-gradient(180deg, rgba(5,8,5,0.87) 0%, rgba(5,8,5,0.95) 100%)',
    "url('/hero-bg-2.jpg')",
  ].join(', '),
  backgroundSize: 'cover',
  backgroundPosition: 'center',
};

const footerBackground = {
  backgroundImage: [
    'linear-gradient(180deg, rgba(5,8,5,0.95) 0%, rgba(5,8,5,0.98) 100%)',
    "url('/hero-bg-3.jpg')",
  ].join(', '),
  backgroundSize: 'cover',
  backgroundPosition: 'center',
};

function makeShortEmbedUrl(id, { autoplay = false, controls = 1 } = {}) {
  const params = new URLSearchParams({
    autoplay: autoplay ? '1' : '0',
    mute: '1',
    loop: autoplay ? '1' : '0',
    playlist: autoplay ? id : '',
    controls: String(controls),
    rel: '0',
    modestbranding: '1',
    playsinline: '1',
  });

  if (!autoplay) {
    params.delete('playlist');
  }

  return `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`;
}

function makeThumbnailUrl(id) {
  return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
}

function useHorizontalDragScroll() {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    let isDragging = false;
    let startX = 0;
    let initialScrollLeft = 0;

    const handlePointerDown = (event) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      isDragging = true;
      startX = event.clientX;
      initialScrollLeft = node.scrollLeft;
      node.classList.add('is-dragging');
    };

    const handlePointerMove = (event) => {
      if (!isDragging) return;
      node.scrollLeft = initialScrollLeft - (event.clientX - startX);
    };

    const handlePointerUp = () => {
      isDragging = false;
      node.classList.remove('is-dragging');
    };

    node.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      node.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, []);

  return ref;
}

function SectionHeading({ label, title, description, titleClassName = '' }) {
  return (
    <div className="max-w-3xl">
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="eyebrow"
      >
        {label}
      </motion.p>
      <div className="mt-4 overflow-hidden">
        <motion.div
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: EASE }}
        >
          <motion.h2
            initial={{ y: 86 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85, ease: EASE }}
            className={`font-display text-[clamp(3.6rem,7vw,4.5rem)] uppercase leading-[0.92] tracking-[0.03em] text-chalk ${titleClassName}`}
          >
            {title}
          </motion.h2>
        </motion.div>
      </div>
      {description ? (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, delay: 0.12, ease: EASE }}
          className="mt-5 max-w-2xl text-base font-light leading-7 text-chalk/68 md:text-lg"
        >
          {description}
        </motion.p>
      ) : null}
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 0.8, delay: 0.18, ease: EASE }}
        className="mt-7 block h-px w-28 origin-left bg-turf"
      />
    </div>
  );
}

function StatCard({ value, suffix, lines, enabled }) {
  const count = useCountUp({ end: value, duration: 2200, enabled });

  return (
    <div className="border-l border-turf/14 pl-5">
      <p className="font-display text-[clamp(3.2rem,7vw,4rem)] leading-none tracking-[0.04em] text-turf">
        {count}
        {suffix}
      </p>
      <div className="mt-3 font-accent text-[0.72rem] uppercase tracking-[0.16em] text-chalk">
        {lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </div>
    </div>
  );
}

function ServiceCard({ icon: Icon, title, description, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.24 }}
      transition={{ duration: 0.72, delay: index * 0.05, ease: EASE }}
      className="group relative h-full overflow-hidden rounded-[22px] border border-white/6 bg-field-gray p-7 transition duration-300 hover:-translate-y-1"
    >
      <span className="absolute inset-x-0 top-0 h-px bg-[#00e876] transition-all duration-300 group-hover:h-[3px]" />
      <span
        aria-hidden="true"
        className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100"
        style={{ background: 'radial-gradient(circle at top left, rgba(46, 204, 113, 0.14), transparent 48%)' }}
      />
      <div className="relative z-10 flex h-full flex-col">
        <div className="flex h-14 w-14 items-center justify-center rounded-[18px] border border-turf/15 bg-[var(--muted-turf)]">
          <Icon className="h-8 w-8 text-chalk" strokeWidth={1.7} />
        </div>
        <span className="mt-7 font-accent text-[0.7rem] uppercase tracking-[0.16em] text-turf/72">0{index + 1}</span>
        <h3 className="mt-3 font-heading text-[1.4rem] font-semibold leading-tight text-chalk">{title}</h3>
        <p className="mt-4 text-sm font-light leading-7 text-chalk/64">{description}</p>
      </div>
    </motion.article>
  );
}

function VideoCard({ id, label, location, index }) {
  const [playing, setPlaying] = useState(false);

  return (
    <motion.article
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 3.2, repeat: Number.POSITIVE_INFINITY, repeatType: 'mirror', ease: 'easeInOut', delay: index * 0.14 }}
      className="w-[200px] shrink-0 snap-start sm:w-[220px]"
    >
      <div className="rounded-[20px] border border-turf/30 bg-field-gray/30 p-3 transition duration-300 hover:scale-[1.02] hover:border-turf">
        <div className="relative overflow-hidden rounded-[16px] bg-black" style={{ aspectRatio: '9/16' }}>
          {playing ? (
            <iframe
              title={`${label} ${location}`}
              src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=0&controls=1&rel=0&modestbranding=1&playsinline=1`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="group absolute inset-0 w-full h-full"
            >
              <img
                src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`}
                alt={label}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition duration-300" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-turf shadow-[0_0_24px_rgba(46,204,113,0.6)] transition duration-300 group-hover:scale-110">
                  <svg className="h-6 w-6 fill-pitch-black ml-1" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                </div>
              </div>
            </button>
          )}
        </div>
      </div>
      <div className="mt-4">
        <p className="font-accent text-[0.78rem] uppercase tracking-[0.16em] text-chalk">{label}</p>
        <p className="mt-1 text-sm font-light text-chalk/60">{location}</p>
      </div>
    </motion.article>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', city: '', projectType: PROJECT_TYPES[0] });
  const galleryRef = useHorizontalDragScroll();
  const { ref: statsRef, inView: statsInView } = useInView({ triggerOnce: true, threshold: 0.35 });

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('[data-section]'));
    const observer = new IntersectionObserver((entries) => {
      const visibleEntries = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visibleEntries[0]?.target?.id) setActiveSection(visibleEntries[0].target.id);
    }, { threshold: [0.24, 0.44, 0.64], rootMargin: '-20% 0px -28% 0px' });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 32);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setSubmitted(false);
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const message = ['Hello RK Sports Infra,', '', 'I want a free site visit and custom quote.', `Name: ${formData.name}`, `Phone: ${formData.phone}`, `City: ${formData.city}`, `Project Type: ${formData.projectType}`].join('\n');
    window.open(`${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
    setFormData({ name: '', phone: '', city: '', projectType: PROJECT_TYPES[0] });
  };

  return (
    <div className="min-h-screen bg-pitch-black text-chalk">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1] bg-[url('/noise.png')] opacity-[0.045]" />

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 border-b border-[#00e8761a] ${scrolled ? 'bg-[#0d1117]/95 shadow-[0_4px_30px_rgba(0,0,0,0.6)] backdrop-blur-xl' : 'bg-[#0d1117]/85 backdrop-blur-md'
          }`}
      >
        <div className="section-frame flex items-center justify-between px-5 py-2 sm:px-6 md:px-10 lg:px-16 xl:px-24">
          <motion.a
            href="#home"
            data-cursor="hover"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="group flex items-center gap-4 shrink-0 focus:outline-none"
          >
            <div className="relative flex h-[48px] w-[48px] shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#00e87655] shadow-[0_0_15px_rgba(0,232,118,0.2)] transition-all duration-300 group-hover:border-[#00e87699] group-hover:shadow-[0_0_20px_rgba(0,232,118,0.35)]">
              <img
                src="/rklogo.png"
                alt="RK Sports Infra"
                className="h-full w-full scale-[1.65] translate-y-2 object-cover transition-transform duration-500 group-hover:scale-[1.75]"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-[16px] font-bold uppercase tracking-[2px] leading-none text-white transition-colors group-hover:text-[#00e876]">
                RK Sports Infra
              </span>
              <span className="mt-1 font-heading text-[9px] font-medium uppercase tracking-[1.5px] text-[#00e876]">
                we build your future
              </span>
            </div>
          </motion.a>

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <a key={link.id} href={`#${link.id}`} data-cursor="hover" className={`nav-link ${activeSection === link.id ? 'is-active !text-[#00e876]' : ''}`}>
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              data-cursor="hover"
              className="button-primary min-h-[38px] px-6 py-1.5 !bg-[#00e876] !border-[#00e876] !text-black shadow-[0_0_20px_rgba(0,232,118,0.3)] hover:!shadow-[0_0_30px_rgba(0,232,118,0.5)]"
            >
              Get Quote
            </a>
          </nav>

          <button
            type="button"
            data-cursor="hover"
            onClick={() => setMenuOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] border border-[#00e87633] text-chalk lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-[rgba(5,8,5,0.98)] lg:hidden">
            <motion.div initial={{ x: '14%' }} animate={{ x: 0 }} exit={{ x: '14%' }} transition={{ duration: 0.45, ease: EASE }} className="section-shell flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative flex h-[62px] w-[62px] shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#00e87655] shadow-[0_0_12px_rgba(0,232,118,0.2)]">
                    <img
                      src="/rklogo.png"
                      alt="RK Sports Infra"
                      className="h-full w-full scale-[1.5] translate-y-1.5 object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-heading text-[16px] font-bold uppercase tracking-[2px] leading-none text-white">
                      RK Sports Infra
                    </span>
                    <span className="mt-1 font-heading text-[9px] font-medium uppercase tracking-[1px] text-[#00e876]">
                      we build your future
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  data-cursor="hover"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-[16px] border border-turf/20 text-chalk"
                  aria-label="Close navigation menu"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-center gap-5">
                {NAV_LINKS.map((link, index) => (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    data-cursor="hover"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: index * 0.05, ease: EASE }}
                    onClick={() => setMenuOpen(false)}
                    className="font-heading text-[clamp(2.4rem,8vw,4rem)] uppercase leading-none tracking-[0.06em] text-chalk transition hover:text-[#00e876]"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>

              <div className="space-y-4">
                <a href="#contact" data-cursor="hover" onClick={() => setMenuOpen(false)} className="button-primary w-full">Get Free Site Visit</a>
                <a href={CONTACT_INFO.phoneHref} data-cursor="hover" className="button-secondary w-full">Call Now</a>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <main className="relative z-[2]">
        <section id="home" data-section className="relative scroll-mt-28 overflow-hidden" style={heroBackground}>
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.04]" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-turf" />
          <div className="section-frame relative grid min-h-screen gap-8 px-5 pb-10 pt-20 sm:px-6 md:px-10 lg:grid-cols-[1.2fr_minmax(260px,320px)] lg:items-center lg:px-16 xl:px-24">
            <div className="pointer-events-none absolute left-0 top-[16%] font-display text-[20vw] uppercase leading-none text-chalk/[0.03]">SPORTS</div>
            <div className="absolute right-5 top-28 flex gap-3 sm:right-6 md:right-10 lg:right-16 xl:right-24">
              {[0, 1, 2].map((dot) => <span key={dot} className="h-2.5 w-2.5 rounded-full bg-turf animate-radar" style={{ animationDelay: `${dot * 0.35}s` }} />)}
            </div>

            <motion.div initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.16 } } }} className="relative z-10 max-w-3xl">
              <motion.p variants={{ hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }} className="eyebrow">
                ANDHRA PRADESH · TELANGANA · TAMIL NADU · KARNATAKA
              </motion.p>
              <div className="mt-3 overflow-hidden">
                <motion.h1 variants={{ hidden: { opacity: 0, y: 86 }, show: { opacity: 1, y: 0, transition: { duration: 0.95, ease: EASE } } }} className="font-display text-[clamp(4.3rem,9vw,6rem)] uppercase leading-[0.88] tracking-[0.03em] text-chalk">
                  Andhra's No.1 Sports Infra Developers
                </motion.h1>
              </div>
              <motion.p variants={{ hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }} className="mt-3 font-heading text-[clamp(1.3rem,2.1vw,1.55rem)] font-semibold text-turf">
                From Box Cricket Arenas to Professional Courts
              </motion.p>
              <motion.p variants={{ hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }} className="mt-3 max-w-2xl text-base font-light leading-8 text-chalk/70 md:text-lg">
                We design, build, and deliver complete turnkey sports projects across South India for venue owners, academies, clubs, and sports entrepreneurs.
              </motion.p>
              <motion.div variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }} className="mt-6 flex flex-col gap-4 sm:flex-row">
                <a href="#contact" data-cursor="hover" className="button-primary">Get Free Site Visit</a>
                <a href={CONTACT_INFO.phoneHref} data-cursor="hover" className="button-secondary">Call Now</a>
              </motion.div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.4, ease: EASE }} className="relative z-10 flex flex-col items-center lg:items-end">
              <p className="mb-3 font-accent text-[0.8rem] uppercase tracking-[0.16em] text-chalk/70">Recent Project</p>
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }} className="w-full max-w-[240px] rounded-[20px] border border-turf/50 bg-[rgba(5,8,5,0.84)] p-2 shadow-[0_20px_60px_rgba(46,204,113,0.15)]">
                <div className="overflow-hidden rounded-[14px] bg-black">
                  <iframe
                    title="Recent RK Sports Infra project"
                    src={makeShortEmbedUrl(HERO_VIDEO_ID, { autoplay: true, controls: 0 })}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="aspect-[9/16] w-full"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section id="about" data-section className="section-shell scroll-mt-28 relative" style={aboutBackground}>
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03]" />
          <div className="section-frame relative">
            <div className="pointer-events-none absolute left-0 top-0 font-display text-[28vw] leading-none text-turf/[0.08] lg:hidden">01</div>
            <div className="grid gap-12 lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-20">
              <div className="relative hidden lg:block">
                <div className="font-display text-[15vw] leading-none text-turf/[0.08]">01</div>
                <div className="absolute left-0 top-1/2 -translate-y-1/2 -rotate-90 origin-left font-accent text-[0.82rem] uppercase tracking-[0.35em] text-turf">EST. 2020</div>
              </div>
              <div className="relative">
                <SectionHeading
                  label="ABOUT RK SPORTS INFRA"
                  title="Built For Performance. Planned For Returns."
                  description="A high-trust execution partner for sports facility investments in Andhra Pradesh, Telangana, Tamil Nadu, and Karnataka."
                />
                <div className="mt-10 grid gap-6 md:grid-cols-3">
                  {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                    <motion.p
                      key={paragraph}
                      initial={{ opacity: 0, y: 26 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.72, delay: index * 0.08, ease: EASE }}
                      className={`text-base font-light leading-8 text-chalk/72 ${index === 0 ? 'border-l border-turf pl-5 text-chalk' : ''}`}
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>
                <div ref={statsRef} className="mt-16 grid gap-8 border-t border-turf/12 pt-9 sm:grid-cols-2 xl:grid-cols-4">
                  {STATS.map((stat) => <StatCard key={stat.lines.join('-')} {...stat} enabled={statsInView} />)}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" data-section className="section-shell scroll-mt-28 relative" style={servicesBackground}>
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03]" />
          <div className="section-frame">
            <SectionHeading
              label="WHAT WE BUILD"
              title="What We Build"
              description="Premium sports infrastructure packages engineered for durability, play quality, and long-term commercial value."
            />
            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {SERVICE_CARDS.map((service, index) => <ServiceCard key={service.title} {...service} index={index} />)}
            </div>
          </div>
        </section>

        <section id="showcase" data-section className="section-shell scroll-mt-28 overflow-hidden relative" style={showcaseBackground}>
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03]" />
          <div className="section-frame relative">
            <SectionHeading
              label="WATCH OUR WORK"
              title="Real Projects. Real Results."
              description="A live look at the surfaces, structures, detailing, and delivery standards behind RK Sports Infra projects."
            />
            <div className="mt-6 flex items-center justify-between gap-6">
              <p className="font-accent text-[0.72rem] uppercase tracking-[0.16em] text-chalk/52">Drag to explore</p>
            </div>
            <div ref={galleryRef} className="gallery-track scrollbar-hide -mx-5 mt-10 flex gap-6 overflow-x-auto px-5 pb-4 sm:-mx-6 sm:px-6 md:-mx-10 md:px-10 lg:-mx-16 lg:px-16 xl:-mx-24 xl:px-24">
              {SHOWCASE_VIDEOS.map((video, index) => <VideoCard key={video.id} {...video} index={index} />)}
            </div>

            <div className="mt-16">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="eyebrow">ON-SITE GALLERY</p>
                  <h3 className="mt-4 font-display text-[clamp(2.4rem,4vw,3.4rem)] uppercase leading-[0.92] tracking-[0.04em] text-chalk">
                    Built Surfaces In The Wild
                  </h3>
                </div>
                <p className="max-w-md text-sm font-light leading-7 text-chalk/64">
                  A quick visual sweep of live builds, finish detailing, and handovers using RK Sports Infra materials.
                </p>
              </div>

              <div className="mt-10 columns-1 gap-6 md:columns-2 xl:columns-3">
                {PROJECT_GALLERY.map((item, index) => (
                  <motion.figure
                    key={`${item.title}-${item.location}`}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: index * 0.06, ease: EASE }}
                    className={`group relative mb-6 break-inside-avoid overflow-hidden rounded-[22px] border border-turf/18 bg-field-gray ${item.heightClass}`}
                  >
                    <img
                      src={item.src}
                      alt={`${item.title} in ${item.location}`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <figcaption className="absolute bottom-0 w-full px-5 pb-5 pt-10 opacity-0 transition duration-300 group-hover:opacity-100">
                      <p className="font-accent text-[0.72rem] uppercase tracking-[0.24em] text-turf">
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm font-light text-chalk/80">{item.location}</p>
                    </figcaption>
                  </motion.figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="why-us" data-section className="section-shell scroll-mt-28 relative" style={whyBackground}>
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03]" />
          <div className="section-frame grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.65, ease: EASE }}
                className="eyebrow"
              >
                WHY CHOOSE US
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.78, delay: 0.06, ease: EASE }}
                className="mt-8 max-w-2xl font-quote text-[clamp(2.2rem,4vw,2.5rem)] italic leading-[1.18] text-chalk"
              >
                We don&apos;t just build courts. We build the future of sports in South India.
              </motion.p>
            </div>
            <div className="grid gap-5">
              {WHY_POINTS.map((point, index) => (
                <motion.div
                  key={point}
                  initial={{ opacity: 0, x: 26 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.68, delay: index * 0.07, ease: EASE }}
                  className="flex items-start gap-4 rounded-[20px] border border-white/8 bg-[rgba(5,8,5,0.18)] px-5 py-5"
                >
                  <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--muted-turf)]">
                    <Check className="h-4 w-4 text-turf" />
                  </div>
                  <p className="font-heading text-[1.15rem] font-semibold text-chalk">{point}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" data-section className="section-shell scroll-mt-28 overflow-hidden relative" style={ctaBackground}>
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.04]" />
          <div className="section-frame relative grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <SectionHeading
                label="START YOUR PROJECT"
                title="Start Your Project Today."
                description="Get a free site visit and custom quote within 24 hours."
              />
              <div className="mt-10 space-y-4">
                <a href={CONTACT_INFO.phoneHref} data-cursor="hover" className="inline-block font-display text-[clamp(3rem,8vw,5rem)] uppercase leading-none tracking-[0.06em] text-turf">
                  {CONTACT_INFO.phoneDisplay}
                </a>
                <p className="max-w-xl text-base font-light leading-7 text-chalk/64">
                  Call directly or send your brief through the form. We coordinate site assessment, project scope, and quote planning without delay.
                </p>
                <div className="space-y-2 text-sm font-light text-chalk/60">
                  <p>{CONTACT_INFO.location}</p>
                  <a href={CONTACT_INFO.emailHref} data-cursor="hover" className="flex items-center gap-3 hover:text-turf">
                    <Mail className="h-4 w-4 text-turf" />
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-[28px] p-6 sm:p-8">
              <form onSubmit={handleSubmit}>
                <div className="grid gap-8 md:grid-cols-2">
                  <label className="field-shell block">
                    <span className="field-label">Name</span>
                    <input required name="name" value={formData.name} onChange={handleFieldChange} className="field-input" placeholder="Your name" />
                  </label>
                  <label className="field-shell block">
                    <span className="field-label">Phone Number</span>
                    <input required name="phone" value={formData.phone} onChange={handleFieldChange} className="field-input" placeholder="Your number" inputMode="tel" />
                  </label>
                  <label className="field-shell block">
                    <span className="field-label">City</span>
                    <input required name="city" value={formData.city} onChange={handleFieldChange} className="field-input" placeholder="Project city" />
                  </label>
                  <label className="field-shell block">
                    <span className="field-label">Type of Project</span>
                    <select name="projectType" value={formData.projectType} onChange={handleFieldChange} className="field-input">
                      {PROJECT_TYPES.map((option) => <option key={option} value={option} className="bg-dark-field">{option}</option>)}
                    </select>
                  </label>
                </div>

                <button type="submit" data-cursor="hover" className="button-primary group mt-10 w-full">
                  <span>Get Free Site Visit</span>
                  <ArrowRight className="h-5 w-5 transition duration-300 group-hover:translate-x-1" />
                </button>

                {submitted ? <p className="mt-4 text-sm font-light text-turf">Your details were prepared for WhatsApp delivery. Our team will respond within 24 hours.</p> : null}
              </form>

              <div className="mt-10 grid gap-4 border-t border-turf/12 pt-6 sm:grid-cols-2 xl:grid-cols-4">
                {TRUST_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.text} className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--muted-turf)]">
                        <Icon className="h-4 w-4 text-turf" />
                      </div>
                      <p className="text-sm font-light leading-6 text-chalk/70">{item.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="section-shell pb-8 pt-16 relative" style={footerBackground}>
        <div className="pointer-events-none absolute inset-0 bg-[url('/noise.png')] opacity-[0.03]" />
        <div className="section-frame grid gap-12 lg:grid-cols-[1.1fr_0.7fr_1.2fr] lg:gap-16">
          <div>
            <div>
              <img
                src="/rklogo.png"
                alt="RK Sports Infra"
                className="h-16 w-auto object-contain"
              />
            </div>
            <p className="mt-6 max-w-md text-base font-light leading-7 text-chalk/64">
              Premium sports infrastructure delivery for ambitious venues, academies, schools, clubs, and sports entrepreneurs across South India.
            </p>
          </div>

          <div>
            <p className="font-accent text-[0.78rem] uppercase tracking-[0.16em] text-turf">Quick Links</p>
            <div className="mt-6 grid gap-3">
              {QUICK_LINKS.map((item) => <a key={item} href="#services" data-cursor="hover" className="text-sm font-light text-chalk/70 transition hover:text-turf">{item}</a>)}
            </div>
          </div>

          <div>
            <p className="font-accent text-[0.78rem] uppercase tracking-[0.16em] text-turf">Contact & Shorts</p>
            <div className="mt-6 space-y-3 text-sm font-light text-chalk/68">
              <a href={CONTACT_INFO.phoneHref} data-cursor="hover" className="block transition hover:text-turf">{CONTACT_INFO.phoneDisplay}</a>
              <a href={CONTACT_INFO.emailHref} data-cursor="hover" className="block transition hover:text-turf">{CONTACT_INFO.email}</a>
              <p>{CONTACT_INFO.location}</p>
            </div>
            <div className="mt-7 grid grid-cols-5 gap-2">
              {SHOWCASE_VIDEOS.map((video) => (
                <a key={video.id} href={`https://youtube.com/shorts/${video.id}`} target="_blank" rel="noreferrer" data-cursor="hover" className="overflow-hidden rounded-[14px] border border-turf/20">
                  <img src={makeThumbnailUrl(video.id)} alt={video.label} loading="lazy" className="h-16 w-full object-cover transition duration-300 hover:scale-110" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="section-frame mt-12 flex flex-col items-center gap-2 border-t border-turf/18 pt-6 text-sm font-light text-chalk/48">
          <a
            href="https://staffarc.in"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-sm font-light text-chalk/60 transition hover:text-turf"
            aria-label="Made with love by StaffArc"
          >
            <span>Made with</span>
            <span aria-hidden="true" className="text-[#ff6b6b]">{'\u2665'}</span>
            <span>by</span>
            <img src="https://www.staffarc.in/images/Staffarc-logo.png" alt="StaffArc" className="h-4 w-auto" />
            <span className="text-chalk/70">StaffArc</span>
          </a>
          <p className="text-sm font-light text-chalk/48">© {new Date().getFullYear()} RK Sports Infra. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
