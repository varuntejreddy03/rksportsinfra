import { motion } from 'framer-motion';
import { CheckCircle, Clock3, MapPin, Shield } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import SectionHeading from './SectionHeading';
import { useCountUp } from '../hooks/useCountUp';

const features = [
  {
    icon: CheckCircle,
    title: 'END-TO-END EXECUTION',
    desc: 'Design, planning, surfacing, civil work, lighting, and delivery handled under one roof.',
  },
  {
    icon: Shield,
    title: 'PREMIUM MATERIALS',
    desc: 'International-grade synthetic turf and acrylic systems selected for durability and play quality.',
  },
  {
    icon: Clock3,
    title: 'ON-TIME DELIVERY',
    desc: 'Transparent milestones, tight coordination, and disciplined execution from kickoff to handover.',
  },
  {
    icon: MapPin,
    title: 'TRUSTED ACROSS AP',
    desc: 'A growing regional footprint with installs spanning Visakhapatnam, Hyderabad, Kerala, and beyond.',
  },
];

function CountStat({ value, label, enabled, prefix = '', suffix = '' }) {
  const count = useCountUp({ end: value, enabled, duration: 1800 });

  return (
    <div className="rounded-xl bg-[#0B0F1A] p-6">
      <p className="font-display text-6xl text-cyan-400 drop-shadow-[0_0_20px_rgba(0,194,255,0.5)]">
        {prefix}
        {count}
        {suffix}
      </p>
      <p className="mt-1 font-body text-xs uppercase tracking-[0.2em] text-white/40">{label}</p>
    </div>
  );
}

export default function WhyUs() {
  const [statsRef, statsInView] = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section className="-mt-8 bg-[#0B0F1A] section-shell clip-diagonal-up" data-section>
      <div className="absolute bottom-0 left-0 top-0 w-1 bg-cyan-400" />
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 max-w-3xl">
          <SectionHeading
            eyebrow="WHY PREMIUM CLIENTS CHOOSE US"
            title="BUILT TO A HIGHER STANDARD"
          />
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-5 rounded-2xl border border-white/5 bg-[#0D1B2A] p-6 transition hover:border-cyan-400/20 hover:shadow-[0_0_30px_rgba(0,194,255,0.08)]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10">
                    <Icon className="h-5 w-5 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-display text-xl uppercase tracking-wider text-white">
                      {feature.title}
                    </h3>
                    <p className="font-body text-sm leading-relaxed text-white/60">{feature.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div ref={statsRef} className="h-full rounded-2xl border border-white/5 bg-[#0D1B2A] p-8">
            <p className="mb-8 font-body text-xs uppercase tracking-[0.3em] text-cyan-400">
              VERIFIED PERFORMANCE
            </p>
            <div className="grid grid-cols-2 gap-6">
              <CountStat value={50} suffix="+" label="Projects" enabled={statsInView} />
              <CountStat value={100} suffix="%" label="Satisfaction" enabled={statsInView} />
              <CountStat value={5} suffix="+" label="Years" enabled={statsInView} />
              <CountStat value={1} prefix="AP #" label="Ranked" enabled={statsInView} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
