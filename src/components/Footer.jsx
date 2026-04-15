import { ChevronRight, Facebook, Instagram } from 'lucide-react';
import BrandMark from './BrandMark';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Reels', href: '#reels' },
  { label: 'Contact', href: '#contact' },
];

const serviceLinks = [
  'Box Cricket',
  'Football Turf',
  'Basketball',
  'Volleyball',
  'Multi-Sport',
  'Acrylic Flooring',
];

export default function Footer() {
  return (
    <footer className="border-t-2 border-cyan-400 bg-[#070A12] px-4 pb-8 pt-16 sm:px-6 md:px-12 lg:px-24">
      <div className="mx-auto mb-12 grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <BrandMark className="h-10 w-10 text-cyan-400" />
            <div>
              <p className="font-display text-xl uppercase tracking-wider text-white">RK SPORTS INFRA</p>
              <p className="font-body text-xs uppercase tracking-widest text-cyan-400">WE BUILD YOUR FUTURE</p>
            </div>
          </div>
          <p className="mt-3 max-w-xs font-body text-sm leading-relaxed text-white/50">
            Cinematic sports infrastructure with architectural precision, built for communities, athletes,
            and ambitious brands.
          </p>
          <div className="mt-4 flex gap-3">
            <a
              href="https://www.facebook.com/rk_sports_infra/"
              target="_blank"
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/60 transition hover:border-cyan-400 hover:bg-cyan-400 hover:text-[#0B0F1A]"
              aria-label="Facebook"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href="https://www.instagram.com/rk_sports_infra/"
              target="_blank"
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/60 transition hover:border-cyan-400 hover:bg-cyan-400 hover:text-[#0B0F1A]"
              aria-label="Instagram"
            >
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <p className="mb-4 font-display text-lg uppercase tracking-wider text-white">QUICK LINKS</p>
          <div className="space-y-3">
            {quickLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="flex min-h-[44px] items-center gap-2 font-body text-sm text-white/50 transition hover:text-cyan-400"
              >
                <ChevronRight className="h-3 w-3" />
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-4 font-display text-lg uppercase tracking-wider text-white">SERVICES</p>
          <div className="space-y-3">
            {serviceLinks.map((service) => (
              <p key={service} className="font-body text-sm text-white/50">
                {service}
              </p>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-4 font-display text-lg uppercase tracking-wider text-white">CONTACT</p>
          <div className="space-y-3 font-body text-sm text-white/50">
            <p>Madhurawada, Visakhapatnam</p>
            <p>+91 99634 45851</p>
            <p>rksportsinfra123@gmail.com</p>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 text-center md:flex-row">
        <p className="font-body text-xs uppercase tracking-widest text-white/30">
          &copy; 2025 RK SPORTS INFRA. ALL RIGHTS RESERVED.
        </p>
        <p className="font-body text-xs uppercase tracking-widest text-white/30">
          VISAKHAPATNAM, ANDHRA PRADESH
        </p>
        <a
          href="https://staffarc.in"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 font-body text-xs uppercase tracking-widest text-white/30 transition hover:text-cyan-300"
          aria-label="Built by StaffArc"
        >
          <span>Built by</span>
          <img src="https://www.staffarc.in/images/Staffarc-logo.png" alt="StaffArc" className="h-4 w-auto" />
        </a>
      </div>
    </footer>
  );
}
