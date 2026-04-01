import { useEffect, useState } from 'react';

export function useCountUp({ end, duration = 1800, start = 0, enabled = true }) {
  const [value, setValue] = useState(start);

  useEffect(() => {
    if (!enabled) {
      return undefined;
    }

    let rafId;
    let startTime;

    const tick = (timestamp) => {
      if (!startTime) {
        startTime = timestamp;
      }

      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setValue(start + (end - start) * eased);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(rafId);
  }, [duration, enabled, end, start]);

  return Math.round(value);
}
