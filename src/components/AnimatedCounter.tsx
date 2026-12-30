import { useEffect, useState } from 'react';

interface AnimatedCounterProps {
  value: string;
  delayMs?: number;
}

/**
 * Smoothly animates simple numeric Hero metrics (e.g., "2+", "10+", "3–7", "<1h")
 * on initial reveal with zero layout jitter.
 */
export function AnimatedCounter({ value, delayMs = 260 }: AnimatedCounterProps) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const match = value.match(/^([^\d]*)(\d+)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }

    const prefix = match[1] ?? '';
    const target = Number(match[2]);
    const suffix = match[3] ?? '';

    if (Number.isNaN(target) || target <= 0) {
      setDisplay(value);
      return;
    }

    let rafId = 0;
    const timeoutId = window.setTimeout(() => {
      const start = performance.now();
      const duration = 1050;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = Math.round(eased * target);
        setDisplay(t >= 1 ? value : `${prefix}${current}${suffix}`);
        if (t < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };
      rafId = requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      window.clearTimeout(timeoutId);
      cancelAnimationFrame(rafId);
    };
  }, [value, delayMs]);

  return <span>{display}</span>;
}
