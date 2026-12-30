/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import { Header } from './components/Header';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { HeroScene } from './components/HeroScene';
import { ScrollytellingStage } from './components/ScrollytellingStage';
import { GalleryCarousel } from './components/GalleryCarousel';
import { CapabilitiesStage } from './components/CapabilitiesStage';
import { PackagesSection } from './components/PackagesSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactForm } from './components/ContactForm';
import { LuxuryText } from './components/LuxuryText';
import { AnimatedCounter } from './components/AnimatedCounter';
import { MagneticButton } from './components/MagneticButton';
import { TiltSurface } from './components/TiltSurface';
import { useLanguage } from './i18n/LanguageContext';
import {
  BRAND,
  CINEMA_ASSETS,
  FAQS,
  HERO_METRICS,
  OWNERSHIP_PRINCIPLES,
  type PackageTier,
  type PortfolioProject,
  type ProjectServiceType,
} from './utils/portfolio';

export default function App() {
  const { locale, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [preselectedService, setPreselectedService] = useState<ProjectServiceType | null>(null);
  const [referenceNote, setReferenceNote] = useState('');
  const [selectedTier, setSelectedTier] = useState('');
  const heroGlowRef = useRef<HTMLDivElement | null>(null);
  const contactSectionRef = useRef<HTMLElement | null>(null);
  const contactGlowRef = useRef<HTMLDivElement | null>(null);

  // Scrolled state + GPU-only ambient gold glow parallax (gated by IntersectionObserver)
  useEffect(() => {
    let prevScrolled = window.scrollY > 40;
    let rafId = 0;
    let contactVisible = false;
    let heroVisible = true;
    setScrolled(prevScrolled);

    const updateParallax = () => {
      rafId = 0;
      const y = window.scrollY;
      const vh = window.innerHeight || 1;
      if (heroVisible && heroGlowRef.current) {
        const shift = Math.min(120, y * 0.16);
        heroGlowRef.current.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      }
      if (contactVisible && contactSectionRef.current && contactGlowRef.current) {
        const rect = contactSectionRef.current.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
        const cy = (progress - 0.5) * 85;
        contactGlowRef.current.style.transform = `translate3d(-50%, ${cy.toFixed(1)}px, 0)`;
      }
    };

    const contactIo = new IntersectionObserver(
      ([entry]) => {
        contactVisible = Boolean(entry?.isIntersecting);
        if (contactVisible && !rafId) {
          rafId = window.requestAnimationFrame(updateParallax);
        }
      },
      { rootMargin: '200px 0px' },
    );

    const heroEl = document.getElementById('home');
    const heroIo = new IntersectionObserver(
      ([entry]) => {
        heroVisible = Boolean(entry?.isIntersecting);
      },
      { rootMargin: '100px 0px' },
    );

    if (contactSectionRef.current) contactIo.observe(contactSectionRef.current);
    if (heroEl) heroIo.observe(heroEl);

    const onScroll = () => {
      const next = window.scrollY > 40;
      if (next !== prevScrolled) {
        prevScrolled = next;
        setScrolled(next);
      }
      if ((heroVisible || contactVisible) && !rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      contactIo.disconnect();
      heroIo.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Subtle editorial reveal observer (single IntersectionObserver, zero scroll-time layout thrashing)
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal-fade'));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '60px 0px' },
    );

    elements.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
    };
  }, []);

  const navigateToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleSelectServiceAndScroll = useCallback(
    (service: ProjectServiceType, clientName = '') => {
      setPreselectedService(service);
      setReferenceNote(clientName);
      setSelectedProject(null);
      window.setTimeout(() => {
        navigateToSection('contact');
      }, 60);
    },
    [navigateToSection],
  );

  const handleSelectPackageAndScroll = useCallback(
    (tier: PackageTier) => {
      setPreselectedService(tier.serviceValue);
      setSelectedTier(tier.inquiryNote);
      setReferenceNote('');
      window.setTimeout(() => {
        navigateToSection('contact');
      }, 60);
    },
    [navigateToSection],
  );

  return (
    <div className="relative min-h-screen bg-[#000000] text-[#FFFFFF] selection:bg-[#FFC973] selection:text-[#000000]">
      <Preloader />
      <CustomCursor />
      <ScrollProgress />

      <Header scrolled={scrolled} onNavigate={navigateToSection} />

      <main>
        {/* 1. MONUMENTAL LIVE 3D WEBGL HERO */}
        <section
          id="home"
          aria-label="Flameweave Digital Introduction"
          className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#000000]"
        >
          {/* Brighter ambient radial golden depth with scroll parallax */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div
              ref={heroGlowRef}
              className="absolute inset-0 will-change-transform"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(255,204,118,0.44) 0%, rgba(255,201,115,0.16) 42%, rgba(0,0,0,0) 74%)',
              }}
            />
          </div>

          {/* LIVE Three.js GLSL molten-gold TorusKnot + 4,200 exploding particles + orbital rings */}
          <HeroScene />

          {/* Light centered radial legibility scrim preserving crisp headline contrast without hiding the 3D sculpture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[12]"
            style={{
              background:
                'radial-gradient(ellipse 62% 52% at 50% 46%, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.16) 54%, rgba(0,0,0,0) 82%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[12] h-28 bg-gradient-to-t from-[#000000] to-transparent"
          />

          {/* Main hero copy */}
          <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center px-6 pb-10 pt-24 text-center md:px-12 md:pb-14 md:pt-28">
            <div key={locale} className="mx-auto flex max-w-[920px] flex-col items-center text-center">
              <p
                className="hero-stagger text-[12px] font-semibold uppercase tracking-[0.26em] text-[#FFDC85]"
                style={{ animationDelay: '60ms' }}
              >
                {t.hero.eyebrow}
              </p>

              <h1
                className="hero-stagger text-balance mt-5 font-serif text-[clamp(3.05rem,6.6vw,6.35rem)] font-medium leading-[0.98] tracking-[-0.022em] text-[#FFFFFF] [text-shadow:0_4px_28px_rgba(0,0,0,0.55)]"
                style={{ animationDelay: '150ms' }}
              >
                {t.hero.headlineStart}{' '}
                <span className="italic text-[#FFF0C2]">{t.hero.headlineItalic}</span>
                <span className="mt-1.5 block">{t.hero.headlineEnd}</span>
              </h1>

              <p
                className="hero-stagger mx-auto mt-6 max-w-[640px] text-[16px] leading-[1.74] text-[#FFFFFF] md:text-[17px]"
                style={{ animationDelay: '260ms' }}
              >
                {t.hero.subcopy}
              </p>

              <div
                className="hero-stagger mt-8 flex flex-wrap items-center justify-center gap-4"
                style={{ animationDelay: '360ms' }}
              >
                <MagneticButton>
                  <button
                    type="button"
                    onClick={() => navigateToSection('contact')}
                    className="inline-flex min-h-[50px] items-center gap-2 rounded-full bg-[#FFFFFF] px-7 py-3.5 text-[14px] font-semibold tracking-[0.01em] text-[#000000] transition-colors duration-200 hover:bg-[#FFC973] cursor-pointer"
                  >
                    <span>{t.hero.primaryCta}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </MagneticButton>

                <button
                  type="button"
                  onClick={() => navigateToSection('work')}
                  className="inline-flex min-h-[50px] items-center gap-2 rounded-full border border-[#3E3E4C] bg-[#000000]/72 px-7 py-3.5 text-[14px] font-medium text-[#FFFFFF] transition-colors duration-200 hover:border-[#FFC973] hover:text-[#FFDC85] cursor-pointer"
                >
                  <span>{t.hero.secondaryCta}</span>
                </button>
              </div>
            </div>

            {/* Quiet scroll cue centered beneath hero copy */}
            <button
              type="button"
              onClick={() => navigateToSection('manifesto')}
              aria-label={t.hero.scrollCue}
              className="mt-10 flex flex-col items-center gap-2.5 text-[12px] font-medium uppercase tracking-[0.22em] text-[#F5F2EC] transition-colors hover:text-[#FFDC85] cursor-pointer md:mt-12"
            >
              <span>{t.hero.scrollCue}</span>
              <span
                aria-hidden="true"
                className="relative block h-8 w-px overflow-hidden bg-[#3E3E4C]"
              >
                <span className="scroll-cue-line absolute inset-x-0 top-0 h-1/2 bg-[#FFC973]" />
              </span>
            </button>
          </div>

          {/* Full-width bottom metrics ledger row with animated counters */}
          <div className="relative z-20 border-t border-[#3E3E4C] bg-[#000000]/88">
            <div className="mx-auto grid max-w-[1440px] grid-cols-2 px-6 text-center md:grid-cols-4 md:divide-x md:divide-[#3E3E4C] md:px-12">
              {HERO_METRICS.map((metric, idx) => {
                const copy = t.hero.metrics[idx] ?? metric;
                return (
                  <div
                    key={`${locale}-${metric.label}`}
                    className={`px-3 py-4 text-center md:px-8 md:py-5 ${
                      idx >= 2 ? 'border-t border-[#3E3E4C] md:border-t-0' : ''
                    }`}
                  >
                    <p
                      className="font-mono text-[clamp(1.7rem,2.6vw,2.35rem)] font-medium leading-none tracking-[-0.03em] tabular-nums text-[#FFFFFF]"
                      dir="ltr"
                    >
                      <AnimatedCounter value={metric.value} delayMs={220 + idx * 120} />
                    </p>
                    <p className="mt-2 text-[13px] font-semibold text-[#FFDC85]">{copy.label}</p>
                    <p className="mt-0.5 hidden text-[13px] text-[#F5F2EC] sm:block">{copy.note}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Quiet Editorial Marquee Divider */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-[#3E3E4C] bg-[#070709] py-4"
        >
          <div className="marquee-track items-center gap-10 whitespace-nowrap text-[12px] font-semibold uppercase tracking-[0.22em] text-[#F5F2EC]">
            {[...t.marquee, ...t.marquee].map((item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex items-center gap-10">
                <span>{item}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFC973]" />
              </span>
            ))}
          </div>
        </div>

        {/* 2. STICKY SCROLLYTELLING MANIFESTO (Hands & Molten Orb) */}
        <ScrollytellingStage />

        {/* 3. INTERACTIVE 3D MUSEUM GALLERY CAROUSEL (7 Real Client Sites) */}
        <GalleryCarousel onSelectProject={setSelectedProject} />

        {/* 4. WIREFRAME VILLA CAPABILITIES, PROCESS & GUARANTEES */}
        <CapabilitiesStage onSelectService={(service) => handleSelectServiceAndScroll(service)} />

        {/* 4B. STARTING-FROM INVESTMENT & PACKAGES */}
        <PackagesSection onSelectPackage={handleSelectPackageAndScroll} />

        {/* 5. FOUNDER MONOGRAPH (Pure Dark Editorial) */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="reveal-fade border-t border-[#3E3E4C] bg-[#000000] py-24 md:py-36"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-14 px-6 md:px-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            {/* Editorial Founder Portrait Panel with subtle 3D tilt */}
            <div className="lg:col-span-5">
              <div className="mb-3 flex items-center justify-between text-[12px] font-mono uppercase tracking-[0.18em] text-[#FFFFFF]">
                <span
                  style={{ '--lux-delay': '180ms' } as React.CSSProperties}
                  className="lux-item-rise"
                >
                  {t.about.founderLabel}
                </span>
                <span
                  style={{ '--lux-delay': '260ms' } as React.CSSProperties}
                  className="lux-item-rise text-[#FFF0C2]"
                >
                  {t.about.estLabel}
                </span>
              </div>
              <TiltSurface maxTilt={4} className="w-full">
                <div className="group relative aspect-[3/4] overflow-hidden border border-[#3E3E4C] bg-[#070709]">
                  <img
                    src={CINEMA_ASSETS.founderPortrait}
                    alt="Portrait of Fortune Allwell, Founder of Flameweave Digital"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top brightness-[1.04] contrast-[1.05] transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                  {/* Bottom-only fade purely for crisp caption contrast */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[32%] bg-gradient-to-t from-[#000000]/84 via-[#000000]/34 to-transparent"
                  />

                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                    <div className="lux-rule-draw mb-4 h-px w-12 bg-[#FFC973]" />
                    <p className="font-serif text-[clamp(1.8rem,2.7vw,2.3rem)] font-normal leading-[1.05] text-[#FFFFFF] [text-shadow:0_2px_18px_rgba(0,0,0,0.65)]">
                      <LuxuryText text={BRAND.founder} variant="display" baseDelay={200} staggerMs={85} />
                    </p>
                    <p className="mt-1.5 text-[14px] text-[#FFFFFF] [text-shadow:0_1px_12px_rgba(0,0,0,0.75)]">
                      <LuxuryText
                        text={`${BRAND.name} · ${BRAND.region}`}
                        variant="body"
                        baseDelay={340}
                        staggerMs={38}
                      />
                    </p>
                  </div>
                </div>
              </TiltSurface>
            </div>

            {/* Founder narrative */}
            <div key={locale} className="lg:col-span-7 lg:ps-6">
              <LuxuryText
                as="p"
                text={t.about.eyebrow}
                variant="eyebrow"
                baseDelay={60}
                className="text-[12px] font-semibold uppercase text-[#FFDC85]"
              />
              <h2
                id="about-heading"
                className="mt-4 text-balance font-serif text-[clamp(2.55rem,4.8vw,4.2rem)] font-medium leading-[1.04] tracking-[-0.02em] text-[#FFFFFF]"
              >
                <LuxuryText
                  variant="display"
                  baseDelay={120}
                  staggerMs={70}
                  segments={[
                    { text: t.about.headingStart },
                    { text: t.about.headingItalic, className: 'italic', sheen: true },
                  ]}
                />
              </h2>
              <p className="mt-6 max-w-[620px] text-[16px] leading-[1.78] text-[#FFFFFF] md:text-[17px]">
                <LuxuryText
                  text={t.about.body1}
                  variant="body"
                  baseDelay={280}
                  maxTotalStaggerMs={640}
                />
              </p>
              <p className="mt-4 max-w-[620px] text-[16px] leading-[1.78] text-[#F5F2EC] md:text-[17px]">
                <LuxuryText
                  text={t.about.body2}
                  variant="body"
                  baseDelay={440}
                  maxTotalStaggerMs={620}
                />
              </p>

              {/* Solo-Studio Ownership Ledger */}
              <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-5 border-t border-[#3E3E4C] pt-7 sm:grid-cols-2">
                {OWNERSHIP_PRINCIPLES.map((item, idx) => {
                  const copy = t.about.ownership[idx] ?? item;
                  return (
                    <div
                      key={item.number}
                      style={{ '--lux-delay': `${480 + idx * 65}ms` } as React.CSSProperties}
                      className="lux-item-rise"
                    >
                      <p className="text-[14px] font-semibold text-[#FFFFFF]">
                        <span className="me-2 font-mono text-[12px] tabular-nums text-[#FFDC85]">
                          {item.number}
                        </span>
                        {copy.title}
                      </p>
                      <p className="mt-1 text-[14px] leading-[1.62] text-[#F5F2EC]">{copy.detail}</p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-5 border-t border-[#3E3E4C] pt-8">
                <MagneticButton>
                  <a
                    href={BRAND.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ '--lux-delay': '600ms' } as React.CSSProperties}
                    className="lux-item-rise inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#FFFFFF] px-7 py-3 text-[14px] font-semibold text-[#000000] transition-colors hover:bg-[#FFC973]"
                  >
                    <span>{t.about.whatsappCta}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </MagneticButton>
                <button
                  type="button"
                  onClick={() => navigateToSection('contact')}
                  style={{ '--lux-delay': '690ms' } as React.CSSProperties}
                  className="lux-item-rise inline-flex min-h-[48px] items-center gap-1.5 px-2 text-[14px] font-medium text-[#FFFFFF] transition-colors hover:text-[#FFDC85] cursor-pointer"
                >
                  <span>{t.about.startCta}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 6. MINIMAL HAIRLINE FAQ ACCORDION */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="reveal-fade border-t border-[#3E3E4C] bg-[#000000] py-24 md:py-32"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 md:px-12 lg:grid-cols-12">
            <div key={locale} className="lg:col-span-4">
              <LuxuryText
                as="p"
                text={t.faq.eyebrow}
                variant="eyebrow"
                baseDelay={60}
                className="text-[12px] font-semibold uppercase text-[#FFDC85]"
              />
              <h2
                id="faq-heading"
                className="mt-4 font-serif text-[clamp(2.35rem,4.2vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#FFFFFF]"
              >
                <LuxuryText
                  text={t.faq.heading}
                  variant="display"
                  baseDelay={120}
                  staggerMs={68}
                />
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#F5F2EC]">
                <LuxuryText
                  text={t.faq.lead}
                  variant="body"
                  baseDelay={280}
                  maxTotalStaggerMs={460}
                />
              </p>
            </div>

            <div className="divide-y divide-[#3E3E4C] border-y border-[#3E3E4C] lg:col-span-8">
              {FAQS.map((item, idx) => {
                const copy = t.faq.items[idx] ?? item;
                const isOpen = openFaq === idx;
                const rowDelay = 120 + idx * 85;
                return (
                  <div
                    key={`${locale}-${item.number}`}
                    style={{ '--lux-delay': `${rowDelay}ms` } as React.CSSProperties}
                    className="lux-item-rise"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.number}`}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-start justify-between gap-6 py-7 text-start transition-colors hover:text-[#FFDC85] cursor-pointer"
                    >
                      <div className="flex items-baseline gap-5">
                        <span className="font-mono text-[13px] font-medium tabular-nums text-[#FFDC85]">
                          {item.number}
                        </span>
                        <span className="font-serif text-[clamp(1.35rem,2.15vw,1.7rem)] font-medium leading-[1.3] text-[#FFFFFF]">
                          <LuxuryText
                            text={copy.question}
                            variant="body"
                            baseDelay={rowDelay + 40}
                            maxTotalStaggerMs={420}
                          />
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-[#F5F2EC]"
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4 text-[#FFDC85]" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>
                    <div
                      id={`faq-panel-${item.number}`}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pb-7 ps-9 pe-6 text-[16px] leading-[1.74] text-[#FFFFFF] md:ps-11">
                          <LuxuryText
                            text={copy.answer}
                            variant="body"
                            trigger={isOpen}
                            baseDelay={40}
                            maxTotalStaggerMs={420}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. MONUMENTAL CONTACT STAGE */}
        <section
          id="contact"
          ref={contactSectionRef}
          aria-labelledby="contact-heading"
          className="reveal-fade relative overflow-hidden border-t border-[#3E3E4C] bg-[#000000] py-24 md:py-36"
        >
          {/* Ambient golden horizon glow with scroll parallax */}
          <div
            ref={contactGlowRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[1040px] -translate-x-1/2 will-change-transform"
            style={{
              background:
                'radial-gradient(ellipse at 50% 0%, rgba(255,201,115,0.28) 0%, rgba(255,201,115,0.08) 42%, rgba(255,201,115,0) 72%)',
            }}
          />

          <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 gap-14 px-6 md:px-12 lg:grid-cols-12 lg:gap-16">
            <div key={locale} className="flex flex-col justify-between lg:col-span-5">
              <div>
                <LuxuryText
                  as="p"
                  text={t.contact.eyebrow}
                  variant="eyebrow"
                  baseDelay={60}
                  className="text-[12px] font-semibold uppercase text-[#FFDC85]"
                />
                <h2
                  id="contact-heading"
                  className="mt-4 text-balance font-serif text-[clamp(2.9rem,5.8vw,5rem)] font-medium leading-[1.0] tracking-[-0.02em] text-[#FFFFFF]"
                >
                  <LuxuryText
                    variant="display"
                    baseDelay={120}
                    staggerMs={85}
                    segments={[
                      { text: t.contact.headingStart },
                      { text: t.contact.headingItalic, className: 'italic', sheen: true },
                    ]}
                  />
                </h2>
                <p className="mt-6 max-w-[460px] text-[16px] leading-[1.74] text-[#FFFFFF]">
                  <LuxuryText
                    text={t.contact.lead}
                    variant="body"
                    baseDelay={320}
                    maxTotalStaggerMs={620}
                  />
                </p>
              </div>

              <div className="mt-10 border-t border-[#3E3E4C] pt-8">
                <LuxuryText
                  as="p"
                  text={t.contact.whatsappLabel}
                  variant="eyebrow"
                  baseDelay={380}
                  className="text-[12px] font-semibold uppercase text-[#F5F2EC]"
                />
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  style={{ '--lux-delay': '460ms' } as React.CSSProperties}
                  className="lux-item-rise group mt-3 inline-flex items-center gap-3 font-mono text-[clamp(1.25rem,2.1vw,1.55rem)] tabular-nums text-[#FFFFFF] transition-colors hover:text-[#FFDC85]"
                >
                  <span>{BRAND.whatsappNumber}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#FFDC85] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <p className="mt-2 text-[14px] text-[#F5F2EC]">
                  <LuxuryText
                    text={t.contact.whatsappNote}
                    variant="body"
                    baseDelay={540}
                    staggerMs={38}
                  />
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm
                preselectedService={preselectedService}
                referenceNote={referenceNote}
                selectedTier={selectedTier}
                onClearTier={() => setSelectedTier('')}
              />
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="reveal-fade border-t border-[#3E3E4C] bg-[#000000] py-12">
        <div key={locale} className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-6 text-[14px] text-[#FFFFFF] sm:flex-row sm:items-center md:px-12">
          <div>
            <p className="font-semibold text-[#FFFFFF]">
              <LuxuryText text={BRAND.name} variant="display" baseDelay={60} staggerMs={75} />
            </p>
            <p className="mt-1 text-[13px] text-[#F5F2EC]">
              <LuxuryText text={t.footer.line1} variant="body" baseDelay={180} staggerMs={42} />
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px]">
            <span
              style={{ '--lux-delay': '220ms' } as React.CSSProperties}
              className="lux-item-rise text-[#FFFFFF]"
            >
              {t.footer.rights}
            </span>
            <span aria-hidden="true">·</span>
            <span
              style={{ '--lux-delay': '290ms' } as React.CSSProperties}
              className="lux-item-rise text-[#FFFFFF]"
            >
              {t.footer.line2}
            </span>
            <span aria-hidden="true">·</span>
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ '--lux-delay': '360ms' } as React.CSSProperties}
              className="lux-item-rise font-semibold text-[#FFF0C2] transition-colors hover:text-[#FFDC85]"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </footer>

      {/* Case Study Lightbox */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onStartSimilar={(service, client) => handleSelectServiceAndScroll(service, client)}
      />
    </div>
  );
}

