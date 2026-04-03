import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const INTERACTIVE_SELECTOR =
  'a, button, input, select, textarea, [data-cursor="hover"], [role="button"]';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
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

    const moveCursor = (event) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };

    const updateHoverState = (event) => {
      setHovered(Boolean(event.target?.closest?.(INTERACTIVE_SELECTOR)));
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', updateHoverState);
    window.addEventListener('focusin', updateHoverState);
    window.addEventListener('mouseout', updateHoverState);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', updateHoverState);
      window.removeEventListener('focusin', updateHoverState);
      window.removeEventListener('mouseout', updateHoverState);
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <motion.div
      className="custom-cursor"
      animate={{
        x: position.x - 9,
        y: position.y - 9,
        scale: hovered ? 1.85 : 1,
      }}
      transition={{
        x: { type: 'spring', stiffness: 520, damping: 34, mass: 0.24 },
        y: { type: 'spring', stiffness: 520, damping: 34, mass: 0.24 },
        scale: { type: 'spring', stiffness: 360, damping: 24 },
      }}
    />
  );
}
