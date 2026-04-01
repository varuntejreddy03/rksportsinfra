import { useEffect, useState } from 'react';
import SectionHeading from './SectionHeading';
import { testimonials } from '../data/testimonials';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentIndex((previous) => (previous + 1) % testimonials.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="-mt-8 bg-[#070A12] section-shell clip-diagonal-down" data-section>
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <SectionHeading
            eyebrow="WORDS FROM THE GROUND"
            title="CLIENT LOVE"
            description="A premium facility has to perform on day one and keep performing later. That is what our clients remember."
            align="center"
          />
        </div>

        <div className="overflow-hidden md:hidden">
          <div
            className="flex transition-transform duration-500"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {testimonials.map((testimonial) => (
              <article
                key={testimonial.client}
                className="min-w-full rounded-2xl border border-cyan-400/40 bg-[#0D1B2A] p-8 shadow-[0_0_50px_rgba(0,194,255,0.15)]"
              >
                <p className="mb-4 text-7xl leading-none text-cyan-400">&quot;</p>
                <p className="mb-6 font-body text-base italic leading-relaxed text-white/80">
                  {testimonial.quote}
                </p>
                <p className="font-display text-xl uppercase tracking-wider text-white">{testimonial.client}</p>
                <p className="font-body text-xs uppercase tracking-widest text-cyan-400">{testimonial.location}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="hidden grid-cols-1 gap-6 md:grid md:grid-cols-3">
          {testimonials.map((testimonial, index) => {
            const isActive = index === currentIndex;

            return (
              <article
                key={testimonial.client}
                className={`rounded-2xl border bg-[#0D1B2A] p-8 transition-all duration-500 ${
                  isActive
                    ? 'scale-105 border-cyan-400/40 shadow-[0_0_50px_rgba(0,194,255,0.15)]'
                    : 'scale-100 border-white/5 opacity-60'
                }`}
              >
                <p className="mb-4 text-7xl leading-none text-cyan-400">&quot;</p>
                <p className="mb-6 font-body text-base italic leading-relaxed text-white/80">
                  {testimonial.quote}
                </p>
                <p className="font-display text-xl uppercase tracking-wider text-white">{testimonial.client}</p>
                <p className="font-body text-xs uppercase tracking-widest text-cyan-400">{testimonial.location}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex justify-center gap-3">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.client}
              type="button"
              onClick={() => setCurrentIndex(index)}
              className="flex min-h-[44px] min-w-[44px] items-center justify-center"
              aria-label={`Go to testimonial ${index + 1}`}
            >
              <span
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === index ? 'w-8 bg-cyan-400' : 'w-2 bg-white/20'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
