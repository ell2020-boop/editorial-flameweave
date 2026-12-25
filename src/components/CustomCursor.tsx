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
    let rafId = 0;

    let lastLabel = '';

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

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX;
      my = e.clientY;
      visible = true;
      updateLabel(e.target);
    };

    const onLeave = () => {
      visible = false;
      if (lastLabel !== '') {
        lastLabel = '';
        setLabel('');
      }
    };

    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
        dotRef.current.style.opacity = visible ? '1' : '0';
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
        ringRef.current.style.opacity = visible ? '1' : '0';
      }
      rafId = window.requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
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
        className={`fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#E8A861] transition-opacity duration-200 ${
          hasTextLabel ? 'scale-0' : 'scale-100'
        }`}
      />
      <div
        ref={ringRef}
        style={{ opacity: 0 }}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color,opacity] duration-200 ease-out ${
          hasTextLabel
            ? 'h-16 w-16 border-[#E8A861] bg-[#E8A861]/18'
            : isInteractive
              ? 'h-11 w-11 border-[#E8A861]/80 bg-transparent'
              : 'h-8 w-8 border-[#F4F1EA]/28 bg-transparent'
        }`}
      >
        {hasTextLabel && (
          <span className="font-mono text-[9px] font-medium tracking-[0.2em] text-[#FFF3DE]">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
