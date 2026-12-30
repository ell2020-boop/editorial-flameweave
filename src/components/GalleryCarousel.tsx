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
import { LuxuryText } from './LuxuryText';
import { MagneticButton } from './MagneticButton';
import { useLanguage } from '../i18n/LanguageContext';

interface GalleryCarouselProps {
  onSelectProject: (project: PortfolioProject) => void;
}

const AUTO_ADVANCE_MS = 2800;

/**
 * Full-bleed dark golden-arched museum corridor hosting an interactive
 * CSS 3D perspective carousel for all 7 real Flameweave client websites,
 * paired with a hairline index ledger below.
 */
export function GalleryCarousel({ onSelectProject }: GalleryCarouselProps) {
  const { locale, t } = useLanguage();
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
    const isDesktopFine = window.matchMedia('(pointer: fine)').matches;
    const syncMotion = () => setPrefersReduced(isDesktopFine && mq.matches);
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

  // Spatial depth parallax on the golden exhibition archway (unified damped flow across desktop & mobile)
  useEffect(() => {
    if (!isInView) return;
    let rafId = 0;
    let sectionTop = 0;
    let sectionHeight = 1;
    let viewportH = Math.max(1, window.innerHeight);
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

    const measureBounds = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      sectionTop = rect.top + window.scrollY;
      sectionHeight = Math.max(1, rect.height);
      viewportH = Math.max(1, window.innerHeight);
    };

    const readProgress = () => {
      const total = Math.max(1, viewportH + sectionHeight);
      targetProgress = Math.min(1, Math.max(0, (viewportH - (sectionTop - window.scrollY)) / total));
    };

    const tick = (now: number) => {
      readProgress();
      const dt = Math.min(0.033, Math.max(0.001, (now - lastTime) / 1000));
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

    const syncNow = () => {
      measureBounds();
      readProgress();
      if (!initialized) {
        initialized = true;
        smoothProgress = targetProgress;
        applyDepth(smoothProgress);
      } else if (!rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const ro = new ResizeObserver(syncNow);
    if (sectionRef.current) ro.observe(sectionRef.current);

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
  }, [isInView]);

  const filterOptions: { id: ProjectCategory; label: string }[] = useMemo(
    () => [
      { id: 'all', label: t.work.filters.all },
      { id: 'business', label: t.work.filters.business },
      { id: 'wellness', label: t.work.filters.wellness },
    ],
    [t.work.filters.all, t.work.filters.business, t.work.filters.wellness],
  );

  const counts = useMemo(() => getCategoryCounts(PROJECTS), []);
  const visibleProjects = useMemo(() => filterProjects(PROJECTS, category), [category]);

  const safeActiveIndex = wrapIndex(activeIndex, visibleProjects.length);
  const activeProject = visibleProjects[safeActiveIndex] ?? visibleProjects[0];

  const shouldAutoAdvance =
    !isDragging &&
    isInView &&
    (!prefersReduced || isCompact) &&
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
    if (e.pointerType === 'mouse') {
      setIsDragging((prev) => (prev ? prev : true));
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' || dragStartX.current === null || dragStartY.current === null) {
      return;
    }
    const dx = Math.abs(e.clientX - dragStartX.current);
    const dy = Math.abs(e.clientY - dragStartY.current);
    if (dx > 12 && dx > dy * 1.2) {
      setIsDragging((prev) => (prev ? prev : true));
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null || dragStartY.current === null) return;
    const dx = e.clientX - dragStartX.current;
    const dy = e.clientY - dragStartY.current;
    dragStartX.current = null;
    dragStartY.current = null;
    setIsDragging((prev) => (prev ? false : prev));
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
            className="h-full w-full object-cover object-center opacity-[0.86] brightness-[1.12] contrast-[1.06]"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#000000] via-[#000000]/16 to-[#000000]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#000000]/58 via-transparent to-[#000000]/58" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Top exhibition heading + minimalist underline filter tabs */}
        <div className="flex flex-col gap-8 border-b border-[#3E3E4C] pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div key={locale}>
            <LuxuryText
              as="p"
              text={t.work.eyebrow}
              variant="eyebrow"
              baseDelay={40}
              className="text-[12px] font-semibold uppercase text-[#FFDC85]"
            />
            <h2
              id="work-heading"
              className="mt-4 font-serif text-[clamp(2.7rem,5.6vw,4.8rem)] font-medium leading-[1.02] tracking-[-0.02em] text-[#FFFFFF]"
            >
              <LuxuryText
                variant="display"
                baseDelay={100}
                staggerMs={80}
                segments={[
                  { text: t.work.headingStart },
                  { text: t.work.headingItalic, className: 'italic', sheen: true },
                ]}
              />
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by industry"
            className="flex flex-wrap items-center gap-x-7 gap-y-3"
          >
            {filterOptions.map((opt) => {
              const selected = category === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleCategoryChange(opt.id)}
                  className={`relative min-h-[42px] pb-2 text-[14px] font-medium transition-colors cursor-pointer ${
                    selected ? 'text-[#FFFFFF]' : 'text-[#F5F2EC] hover:text-[#FFFFFF]'
                  }`}
                >
                  <span>{opt.label}</span>
                  <span className="ms-2 font-mono text-[12px] tabular-nums text-[#FFDC85]">
                    {String(counts[opt.id]).padStart(2, '0')}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-[#FFC973] transition-transform duration-300 ease-out origin-left ${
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
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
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
            className="pointer-events-none absolute bottom-2 left-1/2 h-28 w-[68%] -translate-x-1/2 rounded-full"
            style={{
              background:
                'radial-gradient(ellipse at 50% 50%, rgba(255,201,115,0.34) 0%, rgba(255,201,115,0.10) 48%, transparent 74%)',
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
            const opacity = isHidden ? 0 : isCenter ? 1 : absOffset === 1 ? 0.68 : 0.36;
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
                      ? 'border-[#F2B263]/80 shadow-[0_38px_120px_-20px_rgba(242,178,99,0.44)]'
                      : 'border-[#363642] hover:border-[#F2B263]/55'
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
          <div className="relative mt-10 flex flex-col gap-6 border-y border-[#3E3E4C] py-8 md:mt-12 md:flex-row md:items-center md:justify-between">
            {/* Subtle top hairline auto-advance timer */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden">
              {shouldAutoAdvance && (
                <div
                  key={`${category}-${safeActiveIndex}-${timerResetKey}`}
                  className="carousel-progress-bar h-full w-full bg-[#FFC973]"
                />
              )}
            </div>

            <div key={`${locale}-${category}-${activeProject.id}`} className="max-w-[600px]">
              <p className="font-mono text-[12px] font-medium tabular-nums tracking-[0.14em] text-[#FFDC85]">
                {formatProjectCounter(safeActiveIndex, visibleProjects.length)} ·{' '}
                {t.work.categories[activeProject.category]} · {activeProject.year}
              </p>
              <h3 className="mt-2 font-serif text-[clamp(1.85rem,3.2vw,2.65rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#FFFFFF]">
                <LuxuryText
                  text={activeProject.client}
                  variant="display"
                  trigger={true}
                  baseDelay={20}
                  staggerMs={42}
                />
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#F5F2EC]">
                <LuxuryText
                  text={`${activeProject.title} · ${activeProject.location}`}
                  variant="body"
                  trigger={true}
                  baseDelay={110}
                  maxTotalStaggerMs={260}
                />
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={t.work.prevLabel}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#3E3E4C] bg-[#09090B] text-[#FFFFFF] transition-colors hover:border-[#FFC973] hover:text-[#FFDC85] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label={t.work.nextLabel}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#3E3E4C] bg-[#09090B] text-[#FFFFFF] transition-colors hover:border-[#FFC973] hover:text-[#FFDC85] cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <MagneticButton>
                <button
                  type="button"
                  onClick={() => onSelectProject(activeProject)}
                  className="ms-1 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#FFFFFF] px-6 py-2.5 text-[14px] font-semibold text-[#000000] transition-colors hover:bg-[#FFC973] cursor-pointer"
                >
                  <span>{t.work.exploreCaseStudy}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </MagneticButton>

              <a
                href={activeProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-1.5 px-4 py-2.5 text-[14px] font-medium text-[#FFFFFF] transition-colors hover:text-[#FFDC85]"
              >
                <span>{t.work.liveSite}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}

        {/* Hairline Exhibition Index Ledger */}
        <div className="mt-4 divide-y divide-[#2B2B36]">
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
                className="group flex w-full items-center justify-between gap-4 py-5 text-start transition-colors cursor-pointer"
              >
                <div className="flex min-w-0 items-baseline gap-5 md:gap-8">
                  <span
                    className={`font-mono text-[13px] font-medium tabular-nums transition-colors ${
                      isCurrent ? 'text-[#FFDC85]' : 'text-[#F5F2EC] group-hover:text-[#FFDC85]'
                    }`}
                  >
                    {project.indexLabel}
                  </span>
                  <span
                    className={`truncate font-serif text-[clamp(1.35rem,2.2vw,1.85rem)] font-medium transition-colors ${
                      isCurrent ? 'text-[#FFFFFF]' : 'text-[#F5F2EC] group-hover:text-[#FFFFFF]'
                    }`}
                  >
                    <LuxuryText
                      text={project.client}
                      variant="body"
                      baseDelay={idx * 45}
                      maxTotalStaggerMs={260}
                    />
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-6">
                  <span className="hidden text-[14px] text-[#F5F2EC] md:inline">
                    {t.work.categories[project.category]}
                  </span>
                  <span className="hidden font-mono text-[13px] tabular-nums text-[#F5F2EC] sm:inline">
                    {project.year}
                  </span>
                  <ArrowUpRight
                    className={`h-4 w-4 transition-all ${
                      isCurrent
                        ? 'translate-x-0 text-[#FFDC85]'
                        : '-translate-x-1 text-[#F5F2EC] group-hover:translate-x-0 group-hover:text-[#FFDC85]'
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
