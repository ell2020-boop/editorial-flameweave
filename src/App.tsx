/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import { Header } from './components/Header';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { HeroScene } from './components/HeroScene';
import { ScrollytellingStage } from './components/ScrollytellingStage';
import { GalleryCarousel } from './components/GalleryCarousel';
import { CapabilitiesStage } from './components/CapabilitiesStage';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactForm } from './components/ContactForm';
import { LuxuryText } from './components/LuxuryText';
import {
  BRAND,
  CINEMA_ASSETS,
  FAQS,
  HERO_METRICS,
  type PortfolioProject,
  type ProjectServiceType,
} from './utils/portfolio';

const MARQUEE_ITEMS = [
  'Architecture & Real Estate',
  'Executive Advisory',
  'Health & Wellness Sanctuaries',
  'Custom Engineering Firms',
  'Direct Inquiry & Booking Flows',
  'Remote Worldwide',
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [preselectedService, setPreselectedService] = useState<ProjectServiceType | null>(null);
  const [referenceNote, setReferenceNote] = useState('');

  // Scrolled state for matte obsidian header transition
  useEffect(() => {
    let prevScrolled = window.scrollY > 40;
    setScrolled(prevScrolled);
    const onScroll = () => {
      const next = window.scrollY > 40;
      if (next !== prevScrolled) {
        prevScrolled = next;
        setScrolled(next);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Subtle editorial reveal observer
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal-fade'));
    if (elements.length === 0) return;

    const revealIfVisible = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      for (const el of elements) {
        if (el.classList.contains('is-visible')) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh && rect.bottom > 0) {
          el.classList.add('is-visible');
          observer.unobserve(el);
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '0px 0px 0px 0px' },
    );

    elements.forEach((el) => observer.observe(el));
    revealIfVisible();
    window.addEventListener('scroll', revealIfVisible, { passive: true });
    return () => {
      window.removeEventListener('scroll', revealIfVisible);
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

  return (
    <div className="relative min-h-screen bg-[#000000] text-[#FFFFFF] selection:bg-[#F2B263] selection:text-[#000000]">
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
          {/* Ambient radial golden depth behind the live 3D sculpture */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 46%, rgba(242,178,99,0.28) 0%, rgba(242,178,99,0.09) 38%, rgba(0,0,0,0) 70%)',
              }}
            />
          </div>

          {/* LIVE Three.js GLSL molten-gold TorusKnot + 5,600 exploding particles + orbital rings */}
          <HeroScene />

          {/* Centered radial legibility scrim preserving crisp headline contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[12]"
            style={{
              background:
                'radial-gradient(ellipse 68% 58% at 50% 46%, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.38) 58%, rgba(0,0,0,0.1) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[12] h-32 bg-gradient-to-t from-[#000000] to-transparent"
          />

          {/* Main hero copy */}
          <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center px-6 pb-10 pt-24 text-center md:px-12 md:pb-14 md:pt-28">
            <div className="mx-auto flex max-w-[880px] flex-col items-center text-center">
              <p
                className="hero-stagger text-[11px] font-semibold uppercase tracking-[0.28em] text-[#FFC46B]"
                style={{ animationDelay: '60ms' }}
              >
                Flameweave Digital · Est. 2024
              </p>

              <h1
                className="hero-stagger text-balance mt-5 font-serif text-[clamp(2.9rem,6.4vw,6.1rem)] font-light leading-[0.95] tracking-[-0.03em] text-[#FFFFFF]"
                style={{ animationDelay: '150ms' }}
              >
                Websites people <span className="italic text-[#FFC46B]">remember.</span>
                <span className="mt-1 block">Built to earn inquiries.</span>
              </h1>

              <p
                className="hero-stagger mx-auto mt-6 max-w-[600px] text-[15px] leading-[1.7] text-[#F4EFE6] md:text-[16px]"
                style={{ animationDelay: '260ms' }}
              >
                Editorial luxury websites for growing businesses, ambitious brands, architects,
                advisory firms, and builders. Every site is built to earn instant trust
                with direct quote forms, booking links, and one-tap contact.
              </p>

              <div
                className="hero-stagger mt-8 flex flex-wrap items-center justify-center gap-4"
                style={{ animationDelay: '360ms' }}
              >
                <button
                  type="button"
                  onClick={() => navigateToSection('contact')}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#FAF7F1] px-7 py-3.5 text-[13px] font-semibold tracking-[0.01em] text-[#000000] transition-colors duration-200 hover:bg-[#F2B263] cursor-pointer"
                >
                  <span>Request a Free Preview</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => navigateToSection('work')}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#3B3B44] bg-[#000000]/65 px-7 py-3.5 text-[13px] font-medium text-[#FFFFFF] transition-colors duration-200 hover:border-[#F2B263] hover:text-[#FFC46B] cursor-pointer"
                >
                  <span>Explore Selected Work</span>
                </button>
              </div>
            </div>

            {/* Quiet scroll cue centered beneath hero copy */}
            <button
              type="button"
              onClick={() => navigateToSection('manifesto')}
              aria-label="Scroll to manifesto"
              className="mt-10 flex flex-col items-center gap-2.5 text-[11px] uppercase tracking-[0.24em] text-[#DDD6C8] transition-colors hover:text-[#FFC46B] cursor-pointer md:mt-12"
            >
              <span>Scroll</span>
              <span
                aria-hidden="true"
                className="relative block h-8 w-px overflow-hidden bg-[#2B2B33]"
              >
                <span className="scroll-cue-line absolute inset-x-0 top-0 h-1/2 bg-[#F2B263]" />
              </span>
            </button>
          </div>

          {/* Full-width bottom metrics ledger row */}
          <div className="relative z-20 border-t border-[#363642] bg-[#000000]/86">
            <div className="mx-auto grid max-w-[1440px] grid-cols-2 px-6 text-center md:grid-cols-4 md:divide-x md:divide-[#363642] md:px-12">
              {HERO_METRICS.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`px-3 py-4 text-center md:px-8 md:py-5 ${
                    idx >= 2 ? 'border-t border-[#363642] md:border-t-0' : ''
                  }`}
                >
                  <p className="font-mono text-[clamp(1.6rem,2.4vw,2.2rem)] font-medium leading-none tracking-[-0.03em] tabular-nums text-[#FFFFFF]">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-[12px] font-semibold text-[#FFC46B]">{metric.label}</p>
                  <p className="mt-0.5 hidden text-[12px] text-[#DDD6C8] sm:block">{metric.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quiet Editorial Marquee Divider */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-[#363642] bg-[#070709] py-4"
        >
          <div className="marquee-track items-center gap-10 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.24em] text-[#DDD6C8]">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex items-center gap-10">
                <span>{item}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#F2B263]" />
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

        {/* 5. FOUNDER MONOGRAPH (Pure Dark Editorial) */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="reveal-fade border-t border-[#363642] bg-[#000000] py-24 md:py-36"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-14 px-6 md:px-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            {/* Editorial Founder Portrait Panel */}
            <div className="lg:col-span-5">
              <div className="mb-3 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.2em] text-[#FFFFFF]">
                <span
                  style={{ '--lux-delay': '180ms' } as React.CSSProperties}
                  className="lux-item-rise"
                >
                  Founder
                </span>
                <span
                  style={{ '--lux-delay': '260ms' } as React.CSSProperties}
                  className="lux-item-rise text-[#FFE3A3]"
                >
                  Est. 2024
                </span>
              </div>
              <div className="group relative aspect-[3/4] overflow-hidden border border-[#363642] bg-[#070709]">
                <img
                  src={CINEMA_ASSETS.founderPortrait}
                  alt="Portrait of Fortune Allwell, Founder of Flameweave Digital"
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover object-top brightness-[1.03] contrast-[1.04] transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                />
                {/* Bottom-only fade purely for crisp caption contrast — keeps the face and suit 100% unobstructed */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[32%] bg-gradient-to-t from-[#000000]/82 via-[#000000]/32 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <div className="lux-rule-draw mb-4 h-px w-12 bg-[#FFC46B]" />
                  <p className="font-serif text-[clamp(1.7rem,2.6vw,2.2rem)] font-light leading-[1.05] text-[#FFFFFF] [text-shadow:0_2px_18px_rgba(0,0,0,0.65)]">
                    <LuxuryText text={BRAND.founder} variant="display" baseDelay={200} staggerMs={85} />
                  </p>
                  <p className="mt-1.5 text-[13px] text-[#F4EFE6] [text-shadow:0_1px_12px_rgba(0,0,0,0.75)]">
                    <LuxuryText
                      text={`${BRAND.name} · ${BRAND.region}`}
                      variant="body"
                      baseDelay={340}
                      staggerMs={38}
                    />
                  </p>
                </div>
              </div>
            </div>

            {/* Founder narrative */}
            <div className="lg:col-span-7 lg:pl-6">
              <LuxuryText
                as="p"
                text="The Studio"
                variant="eyebrow"
                baseDelay={60}
                className="text-[11px] font-semibold uppercase text-[#FFC46B]"
              />
              <h2
                id="about-heading"
                className="mt-4 text-balance font-serif text-[clamp(2.4rem,4.6vw,4rem)] font-light leading-[1.03] tracking-[-0.025em] text-[#FFFFFF]"
              >
                <LuxuryText
                  variant="display"
                  baseDelay={120}
                  staggerMs={70}
                  segments={[
                    { text: 'One designer. Direct focus.' },
                    { text: 'Zero bloat.', className: 'italic', sheen: true },
                  ]}
                />
              </h2>
              <p className="mt-6 max-w-[600px] text-[16px] leading-[1.78] text-[#F4EFE6]">
                <LuxuryText
                  text="I founded Flameweave Digital to give growing businesses and brands the visual presence usually reserved for five-figure agencies, without the layers of account managers, slow timelines, or complicated software you do not need."
                  variant="body"
                  baseDelay={280}
                  maxTotalStaggerMs={640}
                />
              </p>
              <p className="mt-4 max-w-[600px] text-[16px] leading-[1.78] text-[#DDD6C8]">
                <LuxuryText
                  text="Every site is designed and built directly by me, tuned for mobile speed, and wired to turn visits into genuine inquiries through clean forms, booking links, and direct contact."
                  variant="body"
                  baseDelay={440}
                  maxTotalStaggerMs={620}
                />
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5 border-t border-[#363642] pt-8">
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ '--lux-delay': '600ms' } as React.CSSProperties}
                  className="lux-item-rise inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#FAF7F1] px-6 py-3 text-[13px] font-semibold text-[#000000] transition-colors hover:bg-[#F2B263]"
                >
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => navigateToSection('contact')}
                  style={{ '--lux-delay': '690ms' } as React.CSSProperties}
                  className="lux-item-rise inline-flex min-h-[46px] items-center gap-1.5 px-2 text-[13px] font-medium text-[#F4EFE6] transition-colors hover:text-[#FFC46B] cursor-pointer"
                >
                  <span>Start a Project</span>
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
          className="reveal-fade border-t border-[#363642] bg-[#000000] py-24 md:py-32"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 md:px-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <LuxuryText
                as="p"
                text="FAQ"
                variant="eyebrow"
                baseDelay={60}
                className="text-[11px] font-semibold uppercase text-[#FFC46B]"
              />
              <h2
                id="faq-heading"
                className="mt-4 font-serif text-[clamp(2.2rem,4vw,3.4rem)] font-light leading-[1.06] tracking-[-0.02em] text-[#FFFFFF]"
              >
                <LuxuryText
                  text="Clear answers before we build."
                  variant="display"
                  baseDelay={120}
                  staggerMs={68}
                />
              </h2>
              <p className="mt-4 text-[14px] leading-relaxed text-[#DDD6C8]">
                <LuxuryText
                  text="Everything you need to know about previews, mobile speed, booking integrations, and launch timing."
                  variant="body"
                  baseDelay={280}
                  maxTotalStaggerMs={460}
                />
              </p>
            </div>

            <div className="divide-y divide-[#363642] border-y border-[#363642] lg:col-span-8">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                const rowDelay = 120 + idx * 85;
                return (
                  <div
                    key={item.number}
                    style={{ '--lux-delay': `${rowDelay}ms` } as React.CSSProperties}
                    className="lux-item-rise"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.number}`}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-start justify-between gap-6 py-7 text-left transition-colors hover:text-[#FFC46B] cursor-pointer"
                    >
                      <div className="flex items-baseline gap-5">
                        <span className="font-mono text-[12px] font-medium tabular-nums text-[#FFC46B]">
                          {item.number}
                        </span>
                        <span className="font-serif text-[clamp(1.25rem,2vw,1.6rem)] font-light leading-[1.3] text-[#FFFFFF]">
                          <LuxuryText
                            text={item.question}
                            variant="body"
                            baseDelay={rowDelay + 40}
                            maxTotalStaggerMs={420}
                          />
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-[#DDD6C8]"
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4 text-[#FFC46B]" />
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
                        <div className="pb-7 pl-9 pr-6 text-[15px] leading-[1.74] text-[#F4EFE6] md:pl-11">
                          <LuxuryText
                            text={item.answer}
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
          aria-labelledby="contact-heading"
          className="reveal-fade relative overflow-hidden border-t border-[#363642] bg-[#000000] py-24 md:py-36"
        >
          {/* Ambient golden horizon glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-[440px] w-[960px] -translate-x-1/2"
            style={{
              background:
                'radial-gradient(ellipse at 50% 0%, rgba(242,178,99,0.22) 0%, rgba(242,178,99,0) 70%)',
            }}
          />

          <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 gap-14 px-6 md:px-12 lg:grid-cols-12 lg:gap-16">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <LuxuryText
                  as="p"
                  text="Start a Project"
                  variant="eyebrow"
                  baseDelay={60}
                  className="text-[11px] font-semibold uppercase text-[#FFC46B]"
                />
                <h2
                  id="contact-heading"
                  className="mt-4 text-balance font-serif text-[clamp(2.8rem,5.6vw,4.8rem)] font-light leading-[0.98] tracking-[-0.025em] text-[#FFFFFF]"
                >
                  <LuxuryText
                    variant="display"
                    baseDelay={120}
                    staggerMs={85}
                    segments={[
                      { text: 'Let’s ignite your' },
                      { text: 'brand.', className: 'italic', sheen: true },
                    ]}
                  />
                </h2>
                <p className="mt-6 max-w-[440px] text-[15px] leading-[1.72] text-[#F4EFE6]">
                  <LuxuryText
                    text="Send your business name, what you offer, and any links you already have. I’ll reply directly within an hour during working hours and can build a live preview before you commit."
                    variant="body"
                    baseDelay={320}
                    maxTotalStaggerMs={620}
                  />
                </p>
              </div>

              <div className="mt-10 border-t border-[#363642] pt-8">
                <LuxuryText
                  as="p"
                  text="Direct WhatsApp Line"
                  variant="eyebrow"
                  baseDelay={380}
                  className="text-[11px] font-semibold uppercase text-[#DDD6C8]"
                />
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ '--lux-delay': '460ms' } as React.CSSProperties}
                  className="lux-item-rise group mt-3 inline-flex items-center gap-3 font-mono text-[clamp(1.2rem,2vw,1.5rem)] tabular-nums text-[#FFFFFF] transition-colors hover:text-[#FFC46B]"
                >
                  <span>{BRAND.whatsappNumber}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#FFC46B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <p className="mt-2 text-[13px] text-[#DDD6C8]">
                  <LuxuryText
                    text={`${BRAND.region} · Forms, WhatsApp & Booking Links`}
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
              />
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="reveal-fade border-t border-[#363642] bg-[#000000] py-12">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-6 text-[13px] text-[#DDD6C8] sm:flex-row sm:items-center md:px-12">
          <div>
            <p className="font-semibold text-[#FFFFFF]">
              <LuxuryText text={BRAND.name} variant="display" baseDelay={60} staggerMs={75} />
            </p>
            <p className="mt-1 text-[12px] text-[#DDD6C8]">
              <LuxuryText text={BRAND.tagline} variant="body" baseDelay={180} staggerMs={42} />
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px]">
            <span
              style={{ '--lux-delay': '220ms' } as React.CSSProperties}
              className="lux-item-rise text-[#F4EFE6]"
            >
              {BRAND.founder}
            </span>
            <span aria-hidden="true">·</span>
            <span
              style={{ '--lux-delay': '290ms' } as React.CSSProperties}
              className="lux-item-rise text-[#F4EFE6]"
            >
              {BRAND.region}
            </span>
            <span aria-hidden="true">·</span>
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ '--lux-delay': '360ms' } as React.CSSProperties}
              className="lux-item-rise font-medium text-[#FFE3A3] transition-colors hover:text-[#FFC46B]"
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
