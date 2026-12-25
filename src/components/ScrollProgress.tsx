import { useEffect, useRef } from 'react';

/**
 * Whisper-thin champagne-amber reading progress line fixed to the top edge.
 * Updates directly through DOM transform inside requestAnimationFrame so scrolling
 * never triggers React re-renders.
 */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const isDesktopFine = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced =
      isDesktopFine && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let docHeight = 0;
    let targetProgress = 0;
    let currentProgress = 0;
    let initialized = false;
    let lastTime = performance.now();

    const applyBar = (value: number) => {
      const el = barRef.current;
      if (el) {
        el.style.transform = `scaleX(${value.toFixed(5)})`;
      }
    };

    const measureDoc = () => {
      docHeight = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      targetProgress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      if (!initialized || prefersReduced) {
        initialized = true;
        currentProgress = targetProgress;
        applyBar(currentProgress);
      } else if (!rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const tick = (now: number) => {
      if (prefersReduced) {
        rafId = 0;
        currentProgress = targetProgress;
        applyBar(currentProgress);
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const alpha = 1 - Math.exp(-18 * dt);
      currentProgress += (targetProgress - currentProgress) * alpha;

      if (Math.abs(targetProgress - currentProgress) < 0.0004) {
        currentProgress = targetProgress;
        applyBar(currentProgress);
        rafId = 0;
        return;
      }

      applyBar(currentProgress);
      rafId = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      targetProgress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      if (!rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const ro = new ResizeObserver(measureDoc);
    ro.observe(document.documentElement);

    measureDoc();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measureDoc, { passive: true });
    window.addEventListener('orientationchange', measureDoc, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measureDoc);
      window.removeEventListener('orientationchange', measureDoc);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
    >
      <div
        ref={barRef}
        style={{ transform: 'scaleX(0)' }}
        className="h-full w-full origin-left bg-gradient-to-r from-[#E8A861]/70 via-[#E8A861] to-[#F4C384] will-change-transform"
      />
    </div>
  );
}
