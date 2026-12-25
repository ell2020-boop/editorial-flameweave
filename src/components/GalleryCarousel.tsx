import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  CINEMA_ASSETS,
  type PortfolioProject,
  type ProjectCategory,
  PROJECTS,
  filterProjects,
  formatProjectCounter,
  getCategoryCounts,
  getRelativeCarouselOffset,
  wrapIndex,
} from '../utils/portfolio';
import { ProjectPlate } from './ProjectPlate';

interface GalleryCarouselProps {
  onSelectProject: (project: PortfolioProject) => void;
}

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'business', label: 'Architecture & Business' },
  { id: 'wellness', label: 'Health & Wellness' },
];

const AUTO_ADVANCE_MS = 2800;

/**
 * Full-bleed dark golden-arched museum corridor hosting an interactive
 * CSS 3D perspective carousel for all 7 real Flameweave client websites,
 * paired with a hairline index ledger below.
 */
export function GalleryCarousel({ onSelectProject }: GalleryCarouselProps) {
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [bgError, setBgError] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [timerResetKey, setTimerResetKey] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const hallBackdropRef = useRef<HTMLDivElement | null>(null);
  const dragStartX = useRef<number | null>(null);
  const dragStartY = useRef<number | null>(null);
  const isCompactRef = useRef(false);
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    const syncViewport = () => {
      const compact = window.innerWidth < 768;
      isCompactRef.current = compact;
      setIsCompact(compact);
    };
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setPrefersReduced(mq.matches);
    const syncVisibility = () => setIsTabHidden(document.hidden);

    syncViewport();
    syncMotion();
    syncVisibility();

    window.addEventListener('resize', syncViewport, { passive: true });
    mq.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', syncVisibility);
    return () => {
      window.removeEventListener('resize', syncViewport);
      mq.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setIsInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Spatial depth parallax on the golden exhibition archway (1:1 on touch, damped on desktop wheels)
  useEffect(() => {
    if (prefersReduced || !isInView) return;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    let rafId = 0;
    let sectionTop = 0;
    let sectionHeight = 1;
    let viewportH = Math.max(1, window.innerHeight);
    let lastMeasureW = 0;
    let targetProgress = 0;
    let smoothProgress = 0;
    let initialized = false;
    let lastTime = performance.now();

    const applyDepth = (progress: number) => {
      const bg = hallBackdropRef.current;
      if (!bg) return;
      const scale = 1.0 + progress * 0.12;
      const shiftY = (0.5 - progress) * 44;
      bg.style.transform = `translate3d(0, ${shiftY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
    };

    const readProgress = () => {
      const total = Math.max(1, viewportH + sectionHeight);
      const rectTop = sectionTop - window.scrollY;
      targetProgress = Math.min(1, Math.max(0, (viewportH - rectTop) / total));
    };

    const tick = (now: number) => {
      if (isTouch) {
        rafId = 0;
        smoothProgress = targetProgress;
        applyDepth(smoothProgress);
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const alpha = 1 - Math.exp(-14 * dt);
      smoothProgress += (targetProgress - smoothProgress) * alpha;

      if (Math.abs(targetProgress - smoothProgress) < 0.0004) {
        smoothProgress = targetProgress;
        applyDepth(smoothProgress);
        rafId = 0;
        return;
      }

      applyDepth(smoothProgress);
      rafId = window.requestAnimationFrame(tick);
    };

    const measure = (force = false) => {
      const el = sectionRef.current;
      if (!el) return;
      const nextW = window.innerWidth;
      if (!force && isTouch && initialized && nextW === lastMeasureW) {
        return;
      }
      lastMeasureW = nextW;
      viewportH = Math.max(1, window.innerHeight);
      const rect = el.getBoundingClientRect();
      sectionTop = rect.top + window.scrollY;
      sectionHeight = rect.height;
      readProgress();
      if (!initialized || isTouch) {
        initialized = true;
        smoothProgress = targetProgress;
        applyDepth(smoothProgress);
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

    const onResize = () => measure(false);
    const onOrientation = () => measure(true);

    const ro = new ResizeObserver(() => measure(false));
    if (sectionRef.current) ro.observe(sectionRef.current);

    measure(true);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('orientationchange', onOrientation, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onOrientation);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isInView, prefersReduced]);

  const counts = useMemo(() => getCategoryCounts(PROJECTS), []);
  const visibleProjects = useMemo(() => filterProjects(PROJECTS, category), [category]);

  const safeActiveIndex = wrapIndex(activeIndex, visibleProjects.length);
  const activeProject = visibleProjects[safeActiveIndex] ?? visibleProjects[0];

  const shouldAutoAdvance =
    !isDragging &&
    isInView &&
    !prefersReduced &&
    !isTabHidden &&
    visibleProjects.length > 1;

  useEffect(() => {
    if (!shouldAutoAdvance) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => wrapIndex(prev + 1, visibleProjects.length));
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(id);
  }, [shouldAutoAdvance, category, visibleProjects.length, timerResetKey]);

  const handleCategoryChange = (next: ProjectCategory) => {
    setCategory(next);
    setActiveIndex(0);
    setTimerResetKey((k) => k + 1);
  };

  const step = (delta: number) => {
    setActiveIndex((prev) => wrapIndex(prev + delta, visibleProjects.length));
    setTimerResetKey((k) => k + 1);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    dragStartX.current = e.clientX;
    dragStartY.current = e.clientY;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null || dragStartY.current === null) return;
    const dx = e.clientX - dragStartX.current;
    const dy = e.clientY - dragStartY.current;
    dragStartX.current = null;
    dragStartY.current = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      step(dx < 0 ? 1 : -1);
    }
  };

  const handleStageKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    } else if (e.key === 'Enter' && activeProject) {
      e.preventDefault();
      onSelectProject(activeProject);
    }
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="work-heading"
      className="relative overflow-hidden bg-[#000000] py-24 md:py-36"
    >
      {/* Curved obsidian & golden-lit exhibition gallery backdrop */}
      <div
        ref={hallBackdropRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        {!bgError && (
          <img
            src={CINEMA_ASSETS.galleryHall}
            alt=""
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setBgError(true)}
            className="h-full w-full object-cover object-center opacity-48"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#000000] via-[#000000]/42 to-[#000000]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#000000]/82 via-transparent to-[#000000]/82" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Top exhibition heading + minimalist underline filter tabs */}
        <div className="flex flex-col gap-8 border-b border-[#1F1F23] pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#E8A861]">
              The Exhibition
            </p>
            <h2
              id="work-heading"
              className="mt-4 font-serif text-[clamp(2.6rem,5.4vw,4.6rem)] font-light leading-[1.0] tracking-[-0.025em] text-[#F4F1EA]"
            >
              Selected <span className="italic text-[#E8A861]">Work.</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by industry"
            className="flex flex-wrap items-center gap-x-7 gap-y-3"
          >
            {FILTER_OPTIONS.map((opt) => {
              const selected = category === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleCategoryChange(opt.id)}
                  className={`relative min-h-[40px] pb-2 text-[13px] font-medium transition-colors cursor-pointer ${
                    selected ? 'text-[#F4F1EA]' : 'text-[#9A968E] hover:text-[#F4F1EA]'
                  }`}
                >
                  <span>{opt.label}</span>
                  <span className="ml-2 font-mono text-[11px] tabular-nums text-[#E8A861]">
                    {String(counts[opt.id]).padStart(2, '0')}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-[#E8A861] transition-transform duration-300 ease-out origin-left ${
                      selected ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Perspective Gallery Stage */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Portfolio project gallery"
          data-cursor="DRAG"
          tabIndex={0}
          onKeyDown={handleStageKeyDown}
          onPointerDown={(e) => {
            setIsDragging((prev) => (prev ? prev : true));
            handlePointerDown(e);
          }}
          onPointerUp={(e) => {
            setIsDragging((prev) => (prev ? false : prev));
            handlePointerUp(e);
          }}
          onPointerLeave={() => {
            dragStartX.current = null;
            dragStartY.current = null;
            setIsDragging((prev) => (prev ? false : prev));
          }}
          onPointerCancel={() => {
            dragStartX.current = null;
            dragStartY.current = null;
            setIsDragging((prev) => (prev ? false : prev));
          }}
          className="relative mt-14 flex h-[320px] touch-pan-y select-none items-center justify-center focus:outline-none sm:h-[400px] md:mt-20 md:h-[460px] lg:h-[510px]"
          style={{ perspective: '1450px' }}
        >
          {/* Subtle museum floor ambient pool reflection directly below active plate */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-1/2 h-24 w-[62%] -translate-x-1/2 rounded-full"
            style={{
              background:
                'radial-gradient(ellipse at 50% 50%, rgba(232,168,97,0.16) 0%, rgba(232,168,97,0.04) 48%, transparent 74%)',
            }}
          />

          {visibleProjects.map((project, idx) => {
            const offset = getRelativeCarouselOffset(idx, safeActiveIndex, visibleProjects.length);
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;
            const isHidden = isCompact ? absOffset > 1 : absOffset > 2;

            const translateX = isCompact ? offset * 76 : offset * (absOffset === 1 ? 58 : 94);
            const translateZ = isCenter ? 0 : absOffset === 1 ? -170 : -330;
            const rotateY = isCenter ? 0 : offset > 0 ? -24 : 24;
            const scale = isCenter ? 1 : absOffset === 1 ? 0.84 : 0.68;
            const opacity = isHidden ? 0 : isCenter ? 1 : absOffset === 1 ? 0.56 : 0.24;
            const zIndex = 30 - absOffset * 8;

            return (
              <div
                key={project.id}
                style={{
                  transform: `translate3d(${translateX}%, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                  pointerEvents: isHidden ? 'none' : 'auto',
                  backfaceVisibility: 'hidden',
                }}
                className="group absolute w-[84%] max-w-[700px] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[transform,opacity] sm:w-[70%] md:w-[60%]"
              >
                <button
                  type="button"
                  data-cursor={isCenter ? 'VIEW' : 'DRAG'}
                  onClick={() => {
                    if (isCenter) {
                      onSelectProject(project);
                    } else {
                      setActiveIndex(idx);
                    }
                  }}
                  aria-label={
                    isCenter
                      ? `Inspect ${project.client} case study`
                      : `Focus ${project.client}`
                  }
                  className={`relative block w-full overflow-hidden border bg-[#000000] text-left transition-colors duration-500 cursor-pointer ${
                    isCenter
                      ? 'border-[#E8A861]/65 shadow-[0_38px_110px_-22px_rgba(232,168,97,0.34)]'
                      : 'border-[#1F1F23] hover:border-[#E8A861]/40'
                  }`}
                >
                  <ProjectPlate
                    project={project}
                    aspectClass="aspect-[16/10]"
                    eager={isInView || absOffset <= 1}
                  />
                  {isCenter && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-[#F4C384]/6 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Active Slide Controls & Caption Bar */}
        {activeProject && (
          <div className="relative mt-10 flex flex-col gap-6 border-y border-[#1F1F23] py-8 md:mt-12 md:flex-row md:items-center md:justify-between">
            {/* Subtle top hairline auto-advance timer */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden">
              {shouldAutoAdvance && (
                <div
                  key={`${category}-${safeActiveIndex}-${timerResetKey}`}
                  className="carousel-progress-bar h-full w-full bg-[#E8A861]/90"
                />
              )}
            </div>

            <div className="max-w-[600px]">
              <p className="font-mono text-[11px] tabular-nums tracking-[0.16em] text-[#E8A861]">
                {formatProjectCounter(safeActiveIndex, visibleProjects.length)} ·{' '}
                {activeProject.categoryLabel} · {activeProject.year}
              </p>
              <h3 className="mt-2 font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-light leading-[1.08] tracking-[-0.015em] text-[#F4F1EA]">
                {activeProject.client}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#A5A096]">
                {activeProject.title} · {activeProject.location}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous project"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#2B2B31] bg-[#060607] text-[#F4F1EA] transition-colors hover:border-[#E8A861] hover:text-[#E8A861] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next project"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#2B2B31] bg-[#060607] text-[#F4F1EA] transition-colors hover:border-[#E8A861] hover:text-[#E8A861] cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onSelectProject(activeProject)}
                className="ml-1 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F4F1EA] px-6 py-2.5 text-[13px] font-semibold text-[#000000] transition-colors hover:bg-[#E8A861] cursor-pointer"
              >
                <span>Explore Case Study</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={activeProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 px-4 py-2.5 text-[13px] font-medium text-[#C8C3B9] transition-colors hover:text-[#E8A861]"
              >
                <span>Live Site</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}

        {/* Hairline Exhibition Index Ledger */}
        <div className="mt-4 divide-y divide-[#1F1F23]">
          {visibleProjects.map((project, idx) => {
            const isCurrent = idx === safeActiveIndex;
            return (
              <button
                key={project.id}
                type="button"
                onMouseEnter={() => {
                  setActiveIndex(idx);
                  setTimerResetKey((k) => k + 1);
                }}
                onFocus={() => {
                  setActiveIndex(idx);
                  setTimerResetKey((k) => k + 1);
                }}
                onClick={() => {
                  setActiveIndex(idx);
                  onSelectProject(project);
                }}
                className="group flex w-full items-center justify-between gap-4 py-5 text-left transition-colors cursor-pointer"
              >
                <div className="flex min-w-0 items-baseline gap-5 md:gap-8">
                  <span
                    className={`font-mono text-[12px] tabular-nums transition-colors ${
                      isCurrent ? 'text-[#E8A861]' : 'text-[#6D6A63] group-hover:text-[#E8A861]'
                    }`}
                  >
                    {project.indexLabel}
                  </span>
                  <span
                    className={`truncate font-serif text-[clamp(1.25rem,2.1vw,1.7rem)] font-light transition-colors ${
                      isCurrent ? 'text-[#F4F1EA]' : 'text-[#9A968E] group-hover:text-[#F4F1EA]'
                    }`}
                  >
                    {project.client}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-6">
                  <span className="hidden text-[13px] text-[#8B877E] md:inline">
                    {project.categoryLabel}
                  </span>
                  <span className="hidden font-mono text-[12px] tabular-nums text-[#6D6A63] sm:inline">
                    {project.year}
                  </span>
                  <ArrowUpRight
                    className={`h-4 w-4 transition-all ${
                      isCurrent
                        ? 'translate-x-0 text-[#E8A861]'
                        : '-translate-x-1 text-[#6D6A63] group-hover:translate-x-0 group-hover:text-[#E8A861]'
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
