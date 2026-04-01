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

export default function Navbar({ activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [activeSection]);

  return (
    <>
      <header
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${
          isScrolled ? 'bg-[#0B0F1A]/90 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto grid max-w-[1600px] grid-cols-[auto_1fr_auto] items-center gap-4 px-4 py-3 sm:px-6 md:px-10 lg:px-16">
          <a href="#home" className="flex min-h-[56px] shrink-0 items-center gap-3">
            <img
              src="/favicon.svg"
              alt="RK Sports Infra logo"
              className="h-10 w-10 shrink-0 object-contain sm:h-11 sm:w-11"
            />
            <div className="min-w-0 leading-none">
              <p className="whitespace-nowrap font-display text-lg uppercase tracking-[0.08em] text-white sm:text-xl xl:text-[1.65rem]">
                RK SPORTS INFRA
              </p>
              <p className="mt-1 whitespace-nowrap font-body text-[10px] uppercase tracking-[0.24em] text-brand-cyan sm:text-[11px]">
                WE BUILD YOUR FUTURE
              </p>
            </div>
          </a>

          <nav className="hidden min-w-0 items-center justify-center gap-6 lg:flex xl:gap-8">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden min-h-[44px] shrink-0 items-center rounded-full bg-brand-cyan px-5 py-2 font-body text-sm font-bold uppercase tracking-[0.18em] text-brand-navy transition hover:bg-white lg:inline-flex"
          >
            GET QUOTE
          </a>

          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setIsOpen((current) => !current)}
            className="relative col-start-3 flex h-11 w-11 justify-self-end lg:hidden"
          >
            <span
              className={`absolute block h-0.5 w-6 bg-white transition-all duration-300 ${
                isOpen ? 'translate-y-2 rotate-45' : ''
              }`}
            />
            <span className={`absolute block h-0.5 w-6 bg-white transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
            <span
              className={`absolute block h-0.5 w-6 bg-white transition-all duration-300 ${
                isOpen ? '-translate-y-2 -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/60 md:hidden"
          >
            <motion.aside
              initial={{ x: 300 }}
              animate={{ x: 0 }}
              exit={{ x: 300 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="ml-auto flex h-full w-[80vw] max-w-sm flex-col bg-[#0B0F1A] px-8 py-10"
            >
              <div className="mb-10 flex items-center gap-3">
                <img
                  src="/favicon.svg"
                  alt="RK Sports Infra logo"
                  className="h-11 w-11 shrink-0 object-contain"
                />
                <div>
                  <p className="font-display text-2xl uppercase tracking-[0.08em] text-white">
                    RK SPORTS INFRA
                  </p>
                  <p className="mt-1 font-body text-[10px] uppercase tracking-[0.24em] text-brand-cyan">
                    WE BUILD YOUR FUTURE
                  </p>
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-5">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    className="flex min-h-[44px] items-center font-display text-2xl uppercase tracking-widest text-white"
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <a
                href="#contact"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-brand-cyan px-5 py-3 font-body text-sm font-bold uppercase tracking-widest text-brand-navy"
              >
                GET QUOTE
              </a>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
