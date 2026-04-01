import { useState } from 'react';
import { ArrowRight, CheckCircle, Facebook, Instagram, Mail, MapPin, Phone, Clock3 } from 'lucide-react';
import BrandMark from './BrandMark';
import SectionHeading from './SectionHeading';

const initialState = {
  fullName: '',
  phone: '',
  city: '',
  sportType: 'Box Cricket',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setSubmitted(false);
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setFormData(initialState);
  };

  const contactItems = [
    {
      icon: MapPin,
      label: 'ADDRESS',
      value: 'Kapulauppada, Bhimili Beach Road, Visakhapatnam - 531163',
      href: null,
    },
    {
      icon: Phone,
      label: 'PHONE',
      value: '+91 99634 45851',
      href: 'tel:+919963445851',
    },
    {
      icon: Mail,
      label: 'EMAIL',
      value: 'rksportsinfra1@gmail.com',
      href: 'mailto:rksportsinfra1@gmail.com',
    },
    {
      icon: Facebook,
      label: 'FACEBOOK',
      value: 'rk_sports_infra',
      href: 'https://www.facebook.com/rk_sports_infra/',
    },
    {
      icon: Instagram,
      label: 'INSTAGRAM',
      value: 'rk_sports_infra',
      href: 'https://www.instagram.com/rk_sports_infra/',
    },
    {
      icon: Clock3,
      label: 'BUSINESS HOURS',
      value: 'Mon-Fri: 9:00 AM - 9:00 PM\nSat-Sun: 9:00 AM - 2:00 PM',
      href: null,
    },
  ];

  return (
    <section
      id="contact"
      data-section
      className="-mt-8 bg-[#0B0F1A] section-shell clip-diagonal-up"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <SectionHeading
            eyebrow="BUILD WITH US"
            title="LET'S START YOUR PROJECT"
            description="Bring us the city, sport, and ambition. We will shape the space around it."
            align="center"
          />
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
          <div className="h-full rounded-2xl border border-white/5 bg-[#0D1B2A] p-8">
            <div className="mb-8 flex items-center gap-4">
              <BrandMark className="h-12 w-12 text-cyan-400" />
              <div>
                <p className="font-display text-3xl uppercase tracking-wider text-white">RK SPORTS INFRA</p>
                <p className="font-body text-xs uppercase tracking-widest text-cyan-400">
                  WE BUILD YOUR FUTURE
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const body = (
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10">
                      <Icon className="h-4 w-4 text-cyan-400" />
                    </div>
                    <div>
                      <p className="mb-1 font-body text-xs uppercase tracking-[0.2em] text-white/40">
                        {item.label}
                      </p>
                      <p className="whitespace-pre-line font-body text-sm text-white/80">{item.value}</p>
                    </div>
                  </div>
                );

                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="block min-h-[44px]"
                  >
                    {body}
                  </a>
                ) : (
                  <div key={item.label}>{body}</div>
                );
              })}
            </div>

            <div className="mt-8 h-48 overflow-hidden rounded-xl">
              <iframe
                src="https://maps.google.com/maps?q=17.8896,83.4515&z=15&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="RK Sports Infra map"
                className="rounded-xl"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-white/5 bg-[#0D1B2A] p-8">
            <p className="mb-2 font-display text-3xl uppercase tracking-wider text-white">SEND YOUR ENQUIRY</p>
            <p className="mb-8 font-body text-sm text-white/50">We respond within 24 hours.</p>

            {submitted ? (
              <div className="rounded-xl border border-green-400/30 bg-green-400/10 p-6 text-center">
                <CheckCircle className="mx-auto h-10 w-10 text-green-400" />
                <p className="mt-4 font-display text-3xl uppercase tracking-wider text-white">Message Sent!</p>
                <p className="mt-2 font-body text-sm text-white/70">We&apos;ll contact you within 24 hours.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <input
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Full Name"
                    className="w-full rounded-xl border border-white/10 bg-[#0B0F1A] px-4 py-3 font-body text-sm text-white outline-none transition placeholder:text-white/30 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30"
                  />
                  <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone Number"
                    className="w-full rounded-xl border border-white/10 bg-[#0B0F1A] px-4 py-3 font-body text-sm text-white outline-none transition placeholder:text-white/30 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <input
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="City"
                    className="w-full rounded-xl border border-white/10 bg-[#0B0F1A] px-4 py-3 font-body text-sm text-white outline-none transition placeholder:text-white/30 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30"
                  />
                  <select
                    name="sportType"
                    value={formData.sportType}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/10 bg-[#0B0F1A] px-4 py-3 font-body text-sm text-white outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30"
                  >
                    <option>Box Cricket</option>
                    <option>Football Turf</option>
                    <option>Basketball</option>
                    <option>Volleyball</option>
                    <option>Multi-Sport</option>
                    <option>Acrylic Flooring</option>
                    <option>Other</option>
                  </select>
                </div>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Message"
                  rows={5}
                  className="w-full rounded-xl border border-white/10 bg-[#0B0F1A] px-4 py-3 font-body text-sm text-white outline-none transition placeholder:text-white/30 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30"
                />

                <button
                  type="button"
                  onClick={handleSubmit}
                  className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 py-4 font-body text-sm font-bold uppercase tracking-widest text-[#0B0F1A] transition hover:bg-white"
                >
                  SEND ENQUIRY
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
