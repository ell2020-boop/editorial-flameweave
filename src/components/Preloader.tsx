import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

type IntroPhase = 'loading' | 'split' | 'done';

const INTRO_SPARKS: { left: string; top: string; size: number; delay: string; dur: string }[] = [
  { left: '16%', top: '58%', size: 2, delay: '60ms', dur: '1700ms' },
  { left: '24%', top: '44%', size: 3, delay: '220ms', dur: '1900ms' },
  { left: '31%', top: '63%', size: 2, delay: '140ms', dur: '1600ms' },
  { left: '38%', top: '39%', size: 2, delay: '320ms', dur: '1800ms' },
  { left: '46%', top: '66%', size: 3, delay: '90ms', dur: '2000ms' },
  { left: '54%', top: '35%', size: 2, delay: '260ms', dur: '1750ms' },
  { left: '61%', top: '61%', size: 3, delay: '180ms', dur: '1850ms' },
  { left: '69%', top: '43%', size: 2, delay: '350ms', dur: '1650ms' },
  { left: '76%', top: '56%', size: 3, delay: '120ms', dur: '1950ms' },
  { left: '84%', top: '46%', size: 2, delay: '290ms', dur: '1700ms' },
];

/**
 * Elevated cinema-grade split-shutter opening sequence (~2.0s total, zero WebGL cost):
 *   1. Molten gold crest ring & floating diamond sparks illuminate over pure #000000
 *   2. Metallic-shimmered "FLAMEWEAVE" title card glides up above the lit seam while 00..100 ticks
 *   3. Twin obsidian cinema shutters part vertically straight into the live 3D hero sculpture
 * Skips immediately under prefers-reduced-motion.
 */
export function Preloader() {
  const { t } = useLanguage();
  const percentRef = useRef<HTMLSpanElement | null>(null);
  const seamBarRef = useRef<HTMLDivElement | null>(null);
  const [ignited, setIgnited] = useState(false);
  const [phase, setPhase] = useState<IntroPhase>(() => {
    if (typeof window === 'undefined') return 'done';
    const isDesktopFine = window.matchMedia('(pointer: fine)').matches;
    return isDesktopFine && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'done'
      : 'loading';
  });

  useEffect(() => {
    if (phase === 'done') return;

    const duration = 560;
    let startTime: number | null = null;
    let rafId = 0;
    let igniteRafA = 0;
    let igniteRafB = 0;
    let holdTimer = 0;
    let doneTimer = 0;
    let lastShown = -1;

    igniteRafA = window.requestAnimationFrame(() => {
      igniteRafB = window.requestAnimationFrame(() => {
        setIgnited(true);
      });
    });

    const tick = (now: number) => {
      if (startTime === null) {
        startTime = now;
      }
      const t = Math.max(0, Math.min(1, (now - startTime) / duration));
      const eased = 1 - Math.pow(1 - t, 3);
      const nextPercent = Math.round(eased * 100);

      if (seamBarRef.current) {
        seamBarRef.current.style.transform = `scaleX(${Math.max(0.04, eased).toFixed(4)})`;
      }
      if (percentRef.current && nextPercent !== lastShown) {
        lastShown = nextPercent;
        percentRef.current.textContent = String(nextPercent).padStart(2, '0');
      }

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        holdTimer = window.setTimeout(() => {
          setPhase('split');
          doneTimer = window.setTimeout(() => setPhase('done'), 460);
        }, 60);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (igniteRafA) window.cancelAnimationFrame(igniteRafA);
      if (igniteRafB) window.cancelAnimationFrame(igniteRafB);
      window.clearTimeout(holdTimer);
      window.clearTimeout(doneTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (phase === 'done') return null;

  const isSplitting = phase === 'split';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
    >
      {/* Top obsidian shutter door */}
      <div
        className={`absolute inset-x-0 top-0 h-1/2 overflow-hidden bg-[#000000] transition-transform duration-[420ms] ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform ${
          isSplitting ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        {/* Subtle warm golden studio halo crest centered along bottom seam */}
        <div
          className={`absolute -bottom-32 left-1/2 h-64 w-[min(92vw,760px)] -translate-x-1/2 rounded-full transition-all duration-700 ease-out ${
            ignited ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
          }`}
          style={{
            background:
              'radial-gradient(ellipse at 50% 100%, rgba(232,168,97,0.24) 0%, rgba(232,168,97,0.05) 45%, rgba(0,0,0,0) 75%)',
          }}
        />

        {/* Fine corner framing metadata */}
        <div className="relative z-10 flex items-center justify-between px-6 pt-7 text-[12px] font-medium uppercase tracking-[0.26em] text-[#F5F2EC] md:px-12 md:pt-10">
          <span
            className={`inline-flex items-center gap-2.5 transition-all duration-500 ease-out ${
              ignited ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
            }`}
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#FFC973] shadow-[0_0_12px_#FFC973]" />
            <span>Flameweave Digital</span>
          </span>
          <span
            className={`font-mono text-[12px] tracking-[0.22em] text-[#F5F2EC] transition-all duration-500 ease-out ${
              ignited ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
            }`}
          >
            Est. 2024
          </span>
        </div>

        {/* Sculptural geometric crest & metallic-sheen title wordmark */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center overflow-hidden pb-6 md:pb-8">
          {/* Delicate double-arc emblem */}
          <div
            className={`mb-4 flex items-center gap-3 transition-all duration-500 ease-out ${
              ignited && !isSplitting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
          >
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#FFC46B]/70" />
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#FFC46B]/65 font-serif text-[12px] italic text-[#FFDC85]">
              F
            </span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#FFC46B]/70" />
          </div>

          <p
            className={`intro-gold-sheen font-serif text-[clamp(2.9rem,8.8vw,7.2rem)] font-normal leading-[0.88] transition-all duration-[620ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
              ignited
                ? isSplitting
                  ? 'opacity-0 -translate-y-10 tracking-[0.26em]'
                  : 'opacity-100 translate-y-0 tracking-[0.12em]'
                : 'opacity-0 translate-y-full tracking-[0.34em]'
            }`}
          >
            FLAME<span className="italic text-[#FFDC85]">WEAVE</span>
          </p>
        </div>

        {/* Architectural subtle bottom-corner border brackets */}
        <span className="absolute bottom-5 left-6 h-4 w-4 border-b border-l border-[#FFC46B]/30 md:left-12" />
        <span className="absolute bottom-5 right-6 h-4 w-4 border-b border-r border-[#FFC46B]/30 md:right-12" />
      </div>

      {/* Bottom obsidian shutter door */}
      <div
        className={`absolute inset-x-0 bottom-0 h-1/2 overflow-hidden bg-[#000000] transition-transform duration-[420ms] ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform ${
          isSplitting ? 'translate-y-full' : 'translate-y-0'
        }`}
      >
        {/* Mirrored warm glow crest reflecting downward from the seam */}
        <div
          className={`absolute -top-32 left-1/2 h-64 w-[min(92vw,760px)] -translate-x-1/2 rounded-full transition-all duration-1000 ease-out ${
            ignited ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
          }`}
          style={{
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(232,168,97,0.18) 0%, rgba(232,168,97,0.04) 45%, rgba(0,0,0,0) 75%)',
          }}
        />

        {/* Quiet poetic tagline below the molten horizon */}
        <div className="absolute inset-x-0 top-0 z-10 flex flex-col items-center overflow-hidden px-6 pt-6 text-center md:pt-8">
          <p
            className={`text-[12px] font-semibold uppercase tracking-[0.28em] text-[#FFFFFF] transition-all duration-[780ms] delay-100 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              ignited
                ? isSplitting
                  ? 'opacity-0 translate-y-6'
                  : 'opacity-100 translate-y-0'
                : 'opacity-0 -translate-y-full'
            }`}
          >
            {t.preloader.tagline}
          </p>
          <p
            className={`mt-2.5 text-[12px] tracking-[0.14em] text-[#F5F2EC] transition-all duration-700 delay-200 ${
              ignited && !isSplitting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            }`}
          >
            {t.preloader.subline}
          </p>
        </div>

        {/* Bottom framing hairlines & oversized serif forge counter */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between px-6 pb-7 md:px-12 md:pb-10">
          <div
            className={`text-[12px] font-medium uppercase tracking-[0.22em] text-[#F5F2EC] transition-all duration-700 ${
              ignited ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            }`}
          >
            {t.preloader.pillars}
          </div>

          <div className="flex items-baseline gap-1.5">
            <span
              ref={percentRef}
              className={`font-serif text-[clamp(3.2rem,7.2vw,5.8rem)] font-normal leading-[0.82] tabular-nums tracking-[-0.03em] text-[#FFDC85] transition-all duration-500 ${
                isSplitting ? 'opacity-0 scale-110' : 'opacity-100 scale-100'
              }`}
            >
              00
            </span>
            <span
              className={`font-mono text-[13px] font-medium text-[#FFF0C2] transition-opacity duration-500 ${
                isSplitting ? 'opacity-0' : 'opacity-100'
              }`}
            >
              %
            </span>
          </div>
        </div>

        {/* Architectural top-corner border brackets */}
        <span className="absolute left-6 top-5 h-4 w-4 border-l border-t border-[#FFC46B]/30 md:left-12" />
        <span className="absolute right-6 top-5 h-4 w-4 border-r border-t border-[#FFC46B]/30 md:right-12" />
      </div>

      {/* Subtle floating champagne-gold sparks (pure CSS compositor transforms, no expensive blur shadow) */}
      {!isSplitting &&
        INTRO_SPARKS.map((spark, i) => (
          <span
            key={i}
            className="intro-spark absolute rounded-full bg-[#FFE8C4]"
            style={
              {
                left: spark.left,
                top: spark.top,
                width: `${spark.size}px`,
                height: `${spark.size}px`,
                '--delay': spark.delay,
                '--dur': spark.dur,
              } as React.CSSProperties
            }
          />
        ))}

      {/* Razor-sharp molten gold ignition hairline slicing horizontally across the split seam */}
      <div
        className={`absolute inset-x-0 top-1/2 -translate-y-1/2 transition-opacity duration-500 ${
          isSplitting ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div
          ref={seamBarRef}
          style={{
            transform: 'scaleX(0.04)',
          }}
          className="mx-auto h-px w-full origin-center bg-gradient-to-r from-transparent via-[#FFE8C4] to-transparent shadow-[0_0_26px_rgba(232,168,97,0.95)] will-change-transform"
        />
      </div>
    </div>
  );
}
