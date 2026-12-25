import { useEffect, useMemo, useRef, useState } from 'react';

export interface LuxurySegment {
  text: string;
  className?: string;
  sheen?: boolean;
}

interface LuxuryTextProps {
  text?: string;
  segments?: LuxurySegment[];
  variant?: 'display' | 'body' | 'eyebrow';
  baseDelay?: number;
  staggerMs?: number;
  maxTotalStaggerMs?: number;
  className?: string;
  as?: 'span' | 'div' | 'p' | 'h2' | 'h3' | 'h4';
  threshold?: number;
  trigger?: boolean;
}

interface Token {
  word: string;
  className?: string;
  sheen?: boolean;
  index: number;
}

// Single shared IntersectionObserver pool keyed by threshold to keep scroll cost near zero
const observerCallbacks = new WeakMap<Element, () => void>();
const observerPool = new Map<number, IntersectionObserver>();

function getSharedObserver(threshold: number): IntersectionObserver {
  let observer = observerPool.get(threshold);
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cb = observerCallbacks.get(entry.target);
            if (cb) {
              observerCallbacks.delete(entry.target);
              observer?.unobserve(entry.target);
              cb();
            }
          }
        }
      },
      { threshold, rootMargin: '0px 0px 0px 0px' },
    );
    observerPool.set(threshold, observer);
  }
  return observer;
}

/**
 * Editorial word-by-word scroll reveal component.
 * Uses a shared IntersectionObserver pool and memoized token splitting so
 * scrolling and sibling UI updates stay effortless and fluid.
 */
export function LuxuryText({
  text,
  segments,
  variant = 'body',
  baseDelay = 0,
  staggerMs,
  maxTotalStaggerMs = 680,
  className = '',
  as = 'span',
  threshold = 0,
  trigger,
}: LuxuryTextProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    const isDesktopFine = window.matchMedia('(pointer: fine)').matches;
    if (isDesktopFine && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return true;
    }
    return false;
  });

  useEffect(() => {
    if (typeof trigger === 'boolean') {
      if (!trigger) {
        setVisible(false);
        return;
      }
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          setVisible(true);
        });
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }
    if (visible) return;
    const el = ref.current;
    if (!el) return;

    const io = getSharedObserver(threshold);
    observerCallbacks.set(el, () => setVisible(true));
    io.observe(el);
    return () => {
      observerCallbacks.delete(el);
      io.unobserve(el);
    };
  }, [threshold, trigger, visible]);

  const tokens = useMemo<Token[]>(() => {
    const resolvedSegments: LuxurySegment[] = segments ?? (text ? [{ text }] : []);
    const out: Token[] = [];
    let wordIndex = 0;
    for (const seg of resolvedSegments) {
      const words = seg.text.split(/\s+/).filter(Boolean);
      for (const word of words) {
        out.push({
          word,
          className: seg.className,
          sheen: seg.sheen,
          index: wordIndex++,
        });
      }
    }
    return out;
  }, [segments, text]);

  const Tag = as;

  if (variant === 'eyebrow') {
    const eyebrowText = text ?? (segments ? segments.map((s) => s.text).join(' ') : '');
    return (
      <Tag
        ref={ref as React.RefObject<never>}
        style={{ transitionDelay: `${baseDelay}ms` }}
        className={`lux-eyebrow ${visible ? 'is-visible' : ''} ${className}`}
      >
        {eyebrowText}
      </Tag>
    );
  }

  const defaultStep = variant === 'display' ? 62 : 24;
  const rawStep = staggerMs ?? defaultStep;
  const effectiveStep =
    tokens.length > 1 ? Math.min(rawStep, maxTotalStaggerMs / (tokens.length - 1)) : 0;

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      className={`${visible ? 'lux-group is-visible' : 'lux-group'} ${className}`}
    >
      {tokens.map((tok, i) => {
        const delay = Math.round(baseDelay + tok.index * effectiveStep);
        const isLast = i === tokens.length - 1;

        if (variant === 'display') {
          return (
            <span key={`${tok.word}-${i}`}>
              <span className="lux-mask">
                <span
                  style={{ '--lux-delay': `${delay}ms` } as React.CSSProperties}
                  className={`lux-word-display ${tok.className ?? ''} ${
                    tok.sheen ? 'lux-gold-sweep' : ''
                  }`}
                >
                  {tok.word}
                </span>
              </span>
              {!isLast ? ' ' : null}
            </span>
          );
        }

        return (
          <span key={`${tok.word}-${i}`}>
            <span
              style={{ '--lux-delay': `${delay}ms` } as React.CSSProperties}
              className={`lux-word-body ${tok.className ?? ''}`}
            >
              {tok.word}
            </span>
            {!isLast ? ' ' : null}
          </span>
        );
      })}
    </Tag>
  );
}
