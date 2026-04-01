import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

export default function About() {
  return (
    <section
      id="about"
      data-section
      className="-mt-8 bg-brand-steel section-shell clip-diagonal-up"
    >
      <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="order-2 lg:order-1"
        >
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-[30px] bg-brand-cyan/50" />
            <span className="font-body text-xs uppercase tracking-[0.3em] text-cyan-400">
              PRECISION-LED SPORTS INFRASTRUCTURE
            </span>
            <span className="h-px w-[30px] bg-brand-cyan/50" />
          </div>

          <h2 className="font-display text-5xl uppercase leading-none tracking-widest text-white md:text-8xl">
            WHO WE{' '}
            <span className="relative inline-block">
              ARE
              <span className="absolute bottom-1 left-0 h-[3px] w-full bg-cyan-400" />
            </span>
          </h2>

          <div className="mt-6 space-y-4 font-body text-sm leading-relaxed text-white/70 md:text-base">
            <p>
              RK SPORTS INFRA is a leading sports infrastructure development company committed to
              building high-quality, performance-driven sports facilities across Andhra Pradesh. With a
              strong foundation in design, planning, and execution, we specialize in delivering
              end-to-end solutions for modern sports environments.
            </p>
            <p>
              From box cricket arenas and football turfs to basketball, volleyball, and multi-sport
              courts, we bring ideas to life with precision and professionalism. Our expertise includes
              acrylic flooring systems, synthetic turf installation, and complete ground development
              tailored to meet professional standards.
            </p>
            <p>
              We believe every project is more than construction - it is about creating a space where
              passion for sports comes alive. Our team focuses on durability, safety, and performance,
              continuously adopting the latest technologies to stay ahead in the sports infrastructure
              industry.
            </p>
            <p>
              Our vision is to become the most trusted and preferred sports infrastructure company in
              Andhra Pradesh, delivering world-class facilities that inspire athletes and communities.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="order-1 lg:order-2"
        >
          <div className="relative h-64 md:h-[600px]">
            <div
              className="absolute inset-0 rounded-2xl ring-2 ring-cyan-400/30"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 100% 90%, 85% 100%, 0 100%)',
                boxShadow: '0 0 60px rgba(0,194,255,0.15)',
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1567958451986-2de427a4a0be?w=800"
                alt="Sports turf field"
                loading="lazy"
                className="h-full w-full rounded-2xl object-cover"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 90%, 85% 100%, 0 100%)' }}
              />
            </div>

            <div className="absolute bottom-6 left-6 right-6 flex items-center gap-4 rounded-xl bg-[#0B0F1A]/90 p-4 backdrop-blur-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10">
                <Zap className="h-5 w-5 text-cyan-400" />
              </div>
              <div>
                <p className="font-display text-2xl uppercase tracking-wider text-cyan-400">BUILT TO LAST</p>
                <p className="font-body text-sm text-white/70">
                  Surfaces, systems, and site planning designed for durability, safety, and elite use.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
