import { useRef, type ReactNode } from 'react';

interface MagneticButtonProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Lightweight GPU-only magnetic pull wrapper active on fine-pointer desktops.
 * Leaves touch/mobile clicks completely crisp and unaffected.
 */
export function MagneticButton({
  children,
  strength = 0.24,
  className = '',
}: MagneticButtonProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef(0);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
  };

  const handlePointerLeave = () => {
    cancelAnimationFrame(rafRef.current);
    const el = wrapRef.current;
    if (!el) return;
    el.style.transform = 'translate3d(0px, 0px, 0px)';
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`inline-flex transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
