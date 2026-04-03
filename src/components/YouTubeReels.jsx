import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { reels } from '../data/reels';

const EASE = [0.22, 1, 0.36, 1];

function extractId(url) {
  if (!url) return null;
  const match = url.match(/shorts\/([^?&/]+)/);
  return match ? match[1] : null;
}

function ReelCard({ reel, index }) {
  const [playing, setPlaying] = useState(false);
  const videoId = extractId(reel.youtubeUrl);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: EASE }}
      className="shrink-0 w-[185px] sm:w-[200px] md:w-[220px]"
    >
      <div className="rounded-[20px] border border-turf/30 bg-field-gray/30 p-2.5 transition duration-300 hover:border-turf hover:shadow-[0_0_24px_rgba(46,204,113,0.15)]">
        <div className="relative overflow-hidden rounded-[14px] bg-black" style={{ aspectRatio: '9/16' }}>
          {playing && videoId ? (
            <iframe
              title={reel.title}
              src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=0&controls=1&rel=0&modestbranding=1&playsinline=1`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          ) : (
            <button
              type="button"
              onClick={() => videoId && setPlaying(true)}
              className="group absolute inset-0 w-full h-full"
            >
              {videoId ? (
                <img
                  src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
                  alt={reel.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-b from-field-gray to-pitch-black" />
              )}
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition duration-300" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-turf shadow-[0_0_28px_rgba(46,204,113,0.55)] transition duration-300 group-hover:scale-110 group-hover:shadow-[0_0_40px_rgba(46,204,113,0.8)]">
                  <svg className="h-6 w-6 fill-[#050805] ml-1" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                </div>
              </div>
            </button>
          )}
        </div>
      </div>
      <div className="mt-3 px-1">
        <p className="font-accent text-[0.75rem] uppercase tracking-[0.18em] text-chalk">{reel.label}</p>
        <p className="mt-0.5 text-xs font-light text-chalk/50">{reel.location}</p>
      </div>
    </motion.div>
  );
}

export default function YouTubeReels() {
  return (
    <section id="reels" data-section className="section-shell scroll-mt-28 relative overflow-hidden"
      style={{
        backgroundImage: [
          'linear-gradient(180deg, rgba(5,8,5,0.90) 0%, rgba(5,8,5,0.95) 100%)',
          "url('/hero-bg-2.jpg')",
        ].join(', '),
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03]" />
      <div className="section-frame relative">
        <SectionHeading
          label="WATCH OUR WORK"
          title="Real Projects. Real Results."
          description="Live builds, surface finishes, and handovers from RK Sports Infra projects across South India."
        />
        <p className="mt-4 font-accent text-[0.72rem] uppercase tracking-[0.16em] text-chalk/40">Click to play · Drag to explore</p>
        <div className="scrollbar-hide -mx-5 mt-8 flex gap-5 overflow-x-auto px-5 pb-4 sm:-mx-6 sm:px-6 md:-mx-10 md:px-10 lg:-mx-16 lg:px-16 xl:-mx-24 xl:px-24 snap-x snap-mandatory">
          {reels.map((reel, index) => (
            <ReelCard key={reel.id} reel={reel} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
