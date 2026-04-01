import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [position, setPosition] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updateEnabled = () => setEnabled(media.matches);

    updateEnabled();
    media.addEventListener('change', updateEnabled);
    return () => media.removeEventListener('change', updateEnabled);
  }, []);

  useEffect(() => {
    if (!enabled) {
      return undefined;
    }

    const move = (event) => setPosition({ x: event.clientX, y: event.clientY });

    window.addEventListener('mousemove', move);

    return () => {
      window.removeEventListener('mousemove', move);
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <motion.div
      animate={{ x: position.x - 10, y: position.y - 10 }}
      transition={{ type: 'spring', stiffness: 520, damping: 34, mass: 0.25 }}
      className="custom-cursor"
    >
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-brand-cyan/80" />
      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-brand-cyan/80" />
    </motion.div>
  );
}
