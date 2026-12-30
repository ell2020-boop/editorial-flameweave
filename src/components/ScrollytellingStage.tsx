import { useEffect, useRef, useState } from 'react';
import { CINEMA_ASSETS, CINEMA_CHAPTERS, getScrollChapter } from '../utils/portfolio';
import { OrbScene } from './OrbScene';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * Sticky scroll-linked cinema manifesto stage pairing the sculpted hands
 * photography with a LIVE Three.js 4,200-particle GLSL morphing orb that
 * continuously transforms Sphere → Double Torus → Portal Tunnel as you scroll.
 */
export function ScrollytellingStage() {
  const { locale, t } = useLanguage();
  const wrapperRef = useRef<HTMLElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const mediaRef = useRef<HTMLDivElement | null>(null);
  const progressLineRef = useRef<HTMLDivElement | null>(null);
  const morphProgressRef = useRef(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [manualOverride, setManualOverride] = useState<number | null>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    let rafId = 0;
    let wrapperTop = 0;
    let totalScrollable = 1;
    let viewportH = Math.max(1, stickyRef.current?.offsetHeight || window.innerHeight);
    let targetProgress = 0;
    let smoothProgress = 0;
    let initialized = false;
    let lastTime = performance.now();

    const applyVisuals = (progress: number) => {
      if (mediaRef.current) {
        // Gentle spatial push so the hands open outward as the camera dives into the portal
        const scale = 1.0 + progress * 0.26;
        const shiftY = (0.5 - progress) * 34;
        mediaRef.current.style.transform = `translate3d(0, ${shiftY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        mediaRef.current.style.opacity = `${(1 - progress * 0.22).toFixed(4)}`;
      }

      if (progressLineRef.current) {
        progressLineRef.current.style.transform = `scaleX(${Math.max(0.06, progress).toFixed(4)})`;
      }
    };

    const measureLayout = () => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;
      const rect = wrapper.getBoundingClientRect();
      wrapperTop = rect.top + window.scrollY;
      viewportH = Math.max(1, stickyRef.current?.offsetHeight || window.innerHeight);
      totalScrollable = Math.max(1, rect.height - viewportH);
    };

    const readProgress = () => {
      const relTop = wrapperTop - window.scrollY;
      const rawProgress = -relTop / totalScrollable;
      targetProgress = Math.min(1, Math.max(0, rawProgress));
      morphProgressRef.current = targetProgress;

      if (relTop <= viewportH * 0.6 && relTop + totalScrollable + viewportH >= viewportH * 0.25) {
        const nextChapter = getScrollChapter(targetProgress, CINEMA_CHAPTERS.length);
        setActiveChapter((prev) => {
          if (prev !== nextChapter) {
            setManualOverride(null);
            return nextChapter;
          }
          return prev;
        });
      }
    };

    const tick = (now: number) => {
      readProgress();
      const dt = Math.min(0.033, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const alpha = 1 - Math.exp(-14 * dt);
      smoothProgress += (targetProgress - smoothProgress) * alpha;

      if (Math.abs(targetProgress - smoothProgress) < 0.0004) {
        smoothProgress = targetProgress;
        applyVisuals(smoothProgress);
        rafId = 0;
        return;
      }

      applyVisuals(smoothProgress);
      rafId = window.requestAnimationFrame(tick);
    };

    const syncNow = () => {
      measureLayout();
      readProgress();
      if (!initialized) {
        initialized = true;
        smoothProgress = targetProgress;
        applyVisuals(smoothProgress);
      } else if (!rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      readProgress();
      if (!rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const ro = new ResizeObserver(syncNow);
    if (wrapperRef.current) ro.observe(wrapperRef.current);

    syncNow();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', syncNow, { passive: true });
    window.addEventListener('orientationchange', syncNow, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', syncNow);
      window.removeEventListener('orientationchange', syncNow);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const displayedChapter = manualOverride ?? activeChapter;

  const handleJump = (index: number) => {
    setManualOverride(index);
    const targetRatio = (index + 0.35) / CINEMA_CHAPTERS.length;
    morphProgressRef.current = targetRatio;
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const viewportH = stickyRef.current?.offsetHeight || window.innerHeight;
    const totalScrollable = Math.max(0, wrapper.offsetHeight - viewportH);
    if (totalScrollable <= 0) return;
    const wrapperTop = wrapper.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: wrapperTop + totalScrollable * targetRatio, behavior: 'smooth' });
  };

  return (
    <section
      id="manifesto"
      ref={wrapperRef}
      aria-label="Design Manifesto"
      className="relative h-[250svh] md:h-[265vh] bg-[#000000]"
    >
      <div
        ref={stickyRef}
        className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#000000]"
      >
        {/* Sculpted hands blended into pure #000000 (isolated so WebGL canvas stays on its own layer) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 isolate flex items-center justify-center overflow-hidden"
        >
          <div
            ref={mediaRef}
            className="relative h-full w-full max-w-[1680px] will-change-[transform,opacity]"
          >
            {!imgError && (
              <img
                src={CINEMA_ASSETS.handsOrb}
                alt=""
                decoding="async"
                fetchPriority="low"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-center opacity-[0.88] brightness-[1.12] contrast-[1.08] md:object-[center_48%]"
              />
            )}
          </div>
          {/* Vignette masks dissolving edges seamlessly into pure #000000 */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#000000] via-transparent to-[#000000]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#000000]/68 via-transparent to-[#000000]/68" />
        </div>

        {/* LIVE 3D GLSL morphing orb core */}
        <OrbScene progressRef={morphProgressRef} />

        {/* Light legibility vignette directly behind centered headline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[6]"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0.12) 48%, transparent 76%)',
          }}
        />

        {/* Top hairline label */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 pt-24 md:px-12 md:pt-28">
          <p className="text-[12px] font-semibold uppercase tracking-[0.24em] text-[#FFDC85]">
            {t.story.eyebrow}
          </p>
          <span className="font-mono text-[13px] font-semibold tabular-nums text-[#FFFFFF]">
            0{displayedChapter + 1} / 0{CINEMA_CHAPTERS.length}
          </span>
        </div>

        {/* Center cross-fading manifesto chapter */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1120px] flex-1 items-center justify-center px-6 md:px-12">
          <div className="relative w-full text-center" style={{ minHeight: '220px' }}>
            {CINEMA_CHAPTERS.map((chapter, idx) => {
              const copy = t.story.chapters[idx] ?? chapter;
              const isActive = idx === displayedChapter;
              const isPast = idx < displayedChapter;
              return (
                <article
                  key={`${locale}-${chapter.number}`}
                  aria-hidden={!isActive}
                  className={`flex flex-col items-center transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive
                      ? 'relative opacity-100 translate-y-0 scale-100 pointer-events-auto'
                      : isPast
                        ? 'absolute inset-0 opacity-0 -translate-y-4 scale-105 pointer-events-none'
                        : 'absolute inset-0 opacity-0 translate-y-8 scale-95 pointer-events-none'
                  }`}
                >
                  <p className="mb-5 text-[13px] font-semibold uppercase tracking-[0.22em] text-[#FFF0C2]">
                    {chapter.number} · {copy.eyebrow}
                  </p>
                  <h2 className="text-balance font-serif text-[clamp(2.65rem,6.4vw,5.6rem)] font-medium leading-[1.0] tracking-[-0.02em] text-[#FFFFFF] [text-shadow:0_4px_34px_rgba(0,0,0,0.88)]">
                    {copy.headline}
                  </h2>
                  <p className="mt-6 max-w-[620px] text-[16px] font-medium leading-[1.72] text-[#FFFFFF] [text-shadow:0_2px_24px_rgba(0,0,0,0.92)] md:text-[18px]">
                    {copy.body}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom chapter scrubber */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-10 md:px-12 md:pb-12">
          <div className="h-px w-full bg-[#3E3E4C]">
            <div
              ref={progressLineRef}
              style={{ transform: 'scaleX(0.33)' }}
              className="h-full w-full origin-left bg-[#FFC973] will-change-transform"
            />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-4 md:gap-8">
            {CINEMA_CHAPTERS.map((chapter, idx) => {
              const copy = t.story.chapters[idx] ?? chapter;
              const isActive = idx === displayedChapter;
              return (
                <button
                  key={chapter.number}
                  type="button"
                  onClick={() => handleJump(idx)}
                  aria-current={isActive ? 'step' : undefined}
                  className="group flex min-h-[44px] flex-col items-start text-start transition-colors cursor-pointer"
                >
                  <span
                    className={`font-mono text-[12px] font-semibold tabular-nums tracking-[0.14em] transition-colors ${
                      isActive ? 'text-[#FFDC85]' : 'text-[#F5F2EC] group-hover:text-[#FFFFFF]'
                    }`}
                  >
                    {chapter.number}
                  </span>
                  <span
                    className={`mt-1 text-[13px] font-semibold transition-colors md:text-[14px] ${
                      isActive ? 'text-[#FFFFFF]' : 'text-[#F5F2EC] group-hover:text-[#FFDC85]'
                    }`}
                  >
                    {copy.eyebrow}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
