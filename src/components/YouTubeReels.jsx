import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import ReactPlayer from 'react-player';
import SectionHeading from './SectionHeading';
import { reels } from '../data/reels';

export default function YouTubeReels() {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const [dragLimit, setDragLimit] = useState(0);

  useEffect(() => {
    const updateDragLimit = () => {
      if (!viewportRef.current || !trackRef.current) {
        return;
      }

      setDragLimit(
        Math.max(trackRef.current.scrollWidth - viewportRef.current.offsetWidth, 0),
      );
    };

    updateDragLimit();
    window.addEventListener('resize', updateDragLimit);
    return () => window.removeEventListener('resize', updateDragLimit);
  }, []);

  return (
    <section id="reels" data-section className="-mt-8 bg-[#070A12] section-shell clip-diagonal-down">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <SectionHeading
            eyebrow="LIVE BUILD MOMENTS"
            title="ON THE GROUND"
            description="Watch our latest builds and installations across South India."
            align="center"
          />
        </div>

        <div ref={viewportRef} className="overflow-hidden">
          <motion.div
            ref={trackRef}
            drag="x"
            dragConstraints={{ left: -dragLimit, right: 0 }}
            className="scrollbar-hide flex gap-6 overflow-x-auto px-4 pb-4 snap-x snap-mandatory"
          >
            {reels.map((reel) => (
              <div
                key={reel.id}
                className="snap-start shrink-0"
              >
                <div className="group relative flex h-[340px] w-[160px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[24px] border border-white/5 bg-[#0D1B2A] transition duration-300 hover:scale-[1.02] hover:border-cyan-400/30 hover:shadow-[0_0_40px_rgba(0,194,255,0.15)] sm:h-[380px] sm:w-[200px] md:h-[420px] md:w-[220px]">
                  {reel.youtubeUrl ? (
                    <ReactPlayer url={reel.youtubeUrl} width="100%" height="100%" playing={false} controls />
                  ) : (
                    <>
                      <div className="absolute inset-0 bg-gradient-to-b from-[#0D1B2A] to-[#070A12]" />
                      <div className="relative z-10 flex flex-col items-center justify-center">
                        <div className="flex h-16 w-16 animate-pulse items-center justify-center rounded-full border-2 border-cyan-400/40">
                          <Play className="h-6 w-6 fill-cyan-400 text-cyan-400" />
                        </div>
                        <p className="mt-4 font-display text-lg uppercase tracking-widest text-white/60">
                          COMING SOON
                        </p>
                        <div className="mt-4 flex gap-2">
                          {[0, 1, 2].map((dot) => (
                            <span
                              key={dot}
                              className="h-2 w-2 rounded-full bg-cyan-400"
                              style={{
                                animation: 'pulse 1.2s ease-in-out infinite',
                                animationDelay: `${dot * 0.15}s`,
                              }}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="absolute bottom-5 w-full text-center">
                        <p className="font-display text-sm uppercase tracking-widest text-white/40">
                          {reel.label}
                        </p>
                        <p className="mt-1 font-body text-xs uppercase tracking-widest text-cyan-400">
                          {reel.location}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <p className="mt-6 text-center font-body text-xs uppercase tracking-widest text-white/20">
          &larr; Drag to explore &rarr;
        </p>
      </div>
    </section>
  );
}
