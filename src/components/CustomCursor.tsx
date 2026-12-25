import { useEffect, useRef, useState } from 'react';

/**
 * Precision desktop custom cursor with smooth spring-lerped halo ring and
 * contextual labels ("VIEW", "DRAG", "OPEN") when hovering interactive regions.
 * Automatically disabled on touch devices and prefers-reduced-motion.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState('');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const canUse =
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canUse) return;
    setEnabled(true);

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let visible = false;
    let lastVisible = false;
    let rafId = 0;
    let lastTime = performance.now();
    let lastLabel = '';

    const setVisibility = (next: boolean) => {
      if (next === lastVisible) return;
      lastVisible = next;
      const op = next ? '1' : '0';
      if (dotRef.current) dotRef.current.style.opacity = op;
      if (ringRef.current) ringRef.current.style.opacity = op;
    };

    const updateLabel = (target: EventTarget | null) => {
      let next = '';
      if (target instanceof Element) {
        const labeled = target.closest<HTMLElement>('[data-cursor]');
        if (labeled?.dataset.cursor) {
          next = labeled.dataset.cursor;
        } else if (target.closest('a, button, [role="tab"], input, select, textarea')) {
          next = '•';
        }
      }
      if (next !== lastLabel) {
        lastLabel = next;
        setLabel(next);
      }
    };

    const wakeLoop = () => {
      if (rafId || document.hidden) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(loop);
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const alpha = 1 - Math.exp(-10.5 * dt);

      rx += (mx - rx) * alpha;
      ry += (my - ry) * alpha;

      const settled = Math.abs(mx - rx) < 0.08 && Math.abs(my - ry) < 0.08;
      if (settled) {
        rx = mx;
        ry = my;
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0) translate(-50%, -50%)`;
      }

      setVisibility(visible);

      if (settled || document.hidden) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const firstEntry = !visible && rx === -100 && ry === -100;
      mx = e.clientX;
      my = e.clientY;
      if (firstEntry) {
        rx = mx;
        ry = my;
      }
      visible = true;
      updateLabel(e.target);
      wakeLoop();
    };

    const onLeave = () => {
      visible = false;
      setVisibility(false);
      if (lastLabel !== '') {
        lastLabel = '';
        setLabel('');
      }
    };

    const onVisibility = () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  const hasTextLabel = label.length > 1;
  const isInteractive = label.length > 0;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] hidden md:block">
      <div
        ref={dotRef}
        style={{ opacity: 0 }}
        className={`fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#F2B263] transition-opacity duration-200 will-change-transform ${
          hasTextLabel ? 'scale-0' : 'scale-100'
        }`}
      />
      <div
        ref={ringRef}
        style={{ opacity: 0 }}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color,opacity] duration-200 ease-out will-change-transform ${
          hasTextLabel
            ? 'h-16 w-16 border-[#F2B263] bg-[#F2B263]/20'
            : isInteractive
              ? 'h-11 w-11 border-[#F2B263]/90 bg-transparent'
              : 'h-8 w-8 border-[#FAF7F1]/36 bg-transparent'
        }`}
      >
        {hasTextLabel && (
          <span className="font-mono text-[9px] font-medium tracking-[0.2em] text-[#FFFDF5]">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
