import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const navItems = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Reels', href: '#reels', id: 'reels' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

function Logo() {
  return (
    <a href="#home" className="group shrink-0">
      <img
        src="/Gemini_Generated_Image_ve5sa0ve5sa0ve5s_50.png"
        alt="RK Sports Infra"
        className="h-12 w-auto object-contain transition-opacity duration-300 group-hover:opacity-80"
      />
    </a>
  );
}

export default function Navbar({ activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [activeSection]);

  return (
    <>
      <header
        className={`fixed top-0 z-50 w-full transition-all duration-500 ${
          isScrolled
            ? 'bg-[#050805]/95 backdrop-blur-lg shadow-[0_2px_30px_rgba(0,0,0,0.6)] border-b border-turf/10'
            : 'bg-transparent'
        }`}
      >
        {/* Top accent line */}
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-turf to-transparent opacity-80" />

        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-3 sm:px-6 md:px-10 lg:px-16">
          <Logo />

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`relative px-4 py-2 font-accent text-[0.85rem] uppercase tracking-[0.18em] transition-all duration-300 rounded-lg
                  ${activeSection === item.id
                    ? 'text-turf bg-turf/10'
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute bottom-1 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-turf" />
                )}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <a
            href="#contact"
            className="hidden lg:inline-flex items-center gap-2 rounded-lg border border-turf bg-turf/10 px-5 py-2.5 font-accent text-sm uppercase tracking-[0.18em] text-turf transition-all duration-300 hover:bg-turf hover:text-pitch-black hover:shadow-[0_0_20px_rgba(46,204,113,0.4)]"
          >
            Get Quote
          </a>

          {/* Hamburger */}
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setIsOpen((v) => !v)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          >
            <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${isOpen ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${isOpen ? '-translate-y-2 -rotate-45' : ''}`} />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm lg:hidden"
            onClick={() => setIsOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-[80vw] max-w-sm flex-col bg-[#050805] border-l border-turf/20 px-8 py-10"
            >
              {/* Top accent */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-turf to-transparent" />

              <div className="mb-10">
                <Logo />
              </div>

              <div className="flex flex-1 flex-col gap-2">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    className={`flex min-h-[48px] items-center rounded-lg px-4 font-accent text-xl uppercase tracking-widest transition-all duration-200
                      ${activeSection === item.id
                        ? 'bg-turf/10 text-turf border-l-2 border-turf'
                        : 'text-white/70 hover:text-white hover:bg-white/5'
                      }`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <a
                href="#contact"
                className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-lg border border-turf bg-turf/10 px-5 font-accent text-sm uppercase tracking-widest text-turf transition-all hover:bg-turf hover:text-pitch-black"
              >
                Get Quote
              </a>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
