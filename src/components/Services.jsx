import { motion } from 'framer-motion';
import {
  ArrowRight,
  Target,
  Layers,
  Leaf,
  Activity,
  Box,
  Smile,
  Lightbulb,
  Shield,
  Building2,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { services, specialtyTags } from '../data/services';

const iconMap = {
  Target,
  Layers,
  Leaf,
  Activity,
  Box,
  Smile,
  Lightbulb,
  Shield,
  Building2,
};

export default function Services() {
  return (
    <section
      id="services"
      data-section
      className="-mt-8 bg-brand-navy section-shell clip-diagonal-down"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <SectionHeading
            eyebrow="PERFORMANCE-DRIVEN CONSTRUCTION"
            title="WHAT WE BUILD"
            description="Every venue is designed to perform under pressure, look premium in daylight and at night, and hold up through real use."
            align="center"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];

            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/5 bg-[#0D1B2A] p-8 transition-all duration-500 hover:border-cyan-400/40 hover:shadow-[0_0_40px_rgba(0,194,255,0.1)]"
              >
                <div className="absolute left-0 top-0 h-20 w-20 rounded-br-full bg-cyan-400/5" />
                <div className="relative z-10">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 transition group-hover:bg-cyan-400/20">
                    <Icon className="h-6 w-6 text-cyan-400 transition-transform duration-300 group-hover:rotate-12" />
                  </div>
                  <h3 className="mb-3 font-display text-2xl uppercase tracking-wider text-white">
                    {service.title}
                  </h3>
                  <p className="mb-6 font-body text-sm leading-relaxed text-white/60">{service.description}</p>
                  <div className="inline-flex items-center gap-2 font-body text-xs uppercase tracking-widest text-cyan-400 transition-all hover:gap-3">
                    <span>LEARN MORE</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          {specialtyTags.map((tag) => (
            <span
              key={tag}
              className="mx-2 inline-block rounded-full border border-cyan-400/30 px-5 py-2 font-body text-xs uppercase tracking-widest text-cyan-400/70"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
