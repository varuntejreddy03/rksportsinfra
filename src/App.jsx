import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import YouTubeReels from './components/YouTubeReels';
import WhyUs from './components/WhyUs';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

function LandingPage() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = document.querySelectorAll('[data-section]');

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries[0]?.target?.id) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        threshold: [0.25, 0.45, 0.65],
        rootMargin: '-22% 0px -28% 0px',
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-brand-dark text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 opacity-[0.03] bg-[url('/noise.png')]"
      />
      <Navbar activeSection={activeSection} />

      <main className="relative">
        <Hero />
        <About />
        <Services />
        <Projects />
        <YouTubeReels />
        <WhyUs />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />

      <a
        href="https://wa.me/919963445851"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="group fixed bottom-6 left-6 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition hover:scale-110 hover:bg-green-400"
      >
        <MessageCircle className="h-7 w-7" />
        <span className="pointer-events-none absolute left-16 whitespace-nowrap rounded bg-white px-2 py-1 text-xs text-black opacity-0 transition group-hover:opacity-100">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
    </Routes>
  );
}
