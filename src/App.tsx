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
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Subtle editorial reveal observer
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
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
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
    <div className="relative min-h-screen bg-[#000000] text-[#F4F1EA] selection:bg-[#E8A861] selection:text-[#000000]">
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
                  'radial-gradient(circle at 74% 48%, rgba(232,168,97,0.18) 0%, rgba(232,168,97,0.04) 36%, rgba(0,0,0,0) 68%)',
              }}
            />
          </div>

          {/* LIVE Three.js GLSL molten-gold TorusKnot + 5,600 exploding particles + orbital rings */}
          <HeroScene />

          {/* Subtle left legibility scrim preserving crisp headline contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[12] bg-gradient-to-r from-[#000000]/90 via-[#000000]/42 to-transparent md:w-[68%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[12] h-32 bg-gradient-to-t from-[#000000] to-transparent"
          />

          {/* Main hero copy */}
          <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 pb-8 pt-24 md:px-12 md:pb-10 md:pt-24">
            <div className="max-w-[780px]">
              <p
                className="hero-stagger text-[11px] font-medium uppercase tracking-[0.28em] text-[#E8A861]"
                style={{ animationDelay: '60ms' }}
              >
                Flameweave Digital · Est. 2024
              </p>

              <h1
                className="hero-stagger text-balance mt-5 font-serif text-[clamp(2.9rem,6.4vw,6.1rem)] font-light leading-[0.95] tracking-[-0.03em] text-[#F4F1EA]"
                style={{ animationDelay: '150ms' }}
              >
                Websites people <span className="italic text-[#E8A861]">remember.</span>
                <span className="mt-1 block">Built to earn inquiries.</span>
              </h1>

              <p
                className="hero-stagger mt-6 max-w-[540px] text-[15px] leading-[1.7] text-[#C8C3B9] md:text-[16px]"
                style={{ animationDelay: '260ms' }}
              >
                Editorial luxury websites for growing businesses, ambitious brands, architects,
                advisory firms, and wellness clinics. Every site is built to earn instant trust
                with direct quote forms, booking links, and one-tap contact.
              </p>

              <div
                className="hero-stagger mt-8 flex flex-wrap items-center gap-4"
                style={{ animationDelay: '360ms' }}
              >
                <button
                  type="button"
                  onClick={() => navigateToSection('contact')}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#F4F1EA] px-7 py-3.5 text-[13px] font-semibold tracking-[0.01em] text-[#000000] transition-colors duration-200 hover:bg-[#E8A861] cursor-pointer"
                >
                  <span>Request a Free Preview</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => navigateToSection('work')}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#2B2B31] bg-[#000000]/55 px-7 py-3.5 text-[13px] font-medium text-[#F4F1EA] transition-colors duration-200 hover:border-[#E8A861] hover:text-[#E8A861] cursor-pointer"
                >
                  <span>Explore Selected Work</span>
                </button>
              </div>
            </div>

            {/* Quiet scroll cue positioned on right for desktop balance */}
            <button
              type="button"
              onClick={() => navigateToSection('manifesto')}
              aria-label="Scroll to manifesto"
              className="hidden lg:flex items-center gap-3 absolute bottom-8 right-12 text-[11px] uppercase tracking-[0.24em] text-[#9A968E] transition-colors hover:text-[#E8A861] cursor-pointer"
            >
              <span>Scroll</span>
              <span
                aria-hidden="true"
                className="relative block h-9 w-px overflow-hidden bg-[#1F1F23]"
              >
                <span className="scroll-cue-line absolute inset-x-0 top-0 h-1/2 bg-[#E8A861]" />
              </span>
            </button>
          </div>

          {/* Full-width bottom metrics ledger row */}
          <div className="relative z-20 border-t border-[#1F1F23] bg-[#000000]/82">
            <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-y divide-[#1F1F23] px-6 md:grid-cols-4 md:divide-x md:divide-y-0 md:px-12">
              {HERO_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="py-4 pr-4 md:px-8 md:py-5 md:first:pl-0 md:last:pr-0"
                >
                  <p className="font-mono text-[clamp(1.6rem,2.4vw,2.2rem)] font-medium leading-none tracking-[-0.03em] tabular-nums text-[#F4F1EA]">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-[12px] font-medium text-[#E8A861]">{metric.label}</p>
                  <p className="mt-0.5 hidden text-[12px] text-[#8B877E] sm:block">{metric.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quiet Editorial Marquee Divider */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-[#1F1F23] bg-[#060607] py-4"
        >
          <div className="marquee-track items-center gap-10 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.24em] text-[#8B877E]">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex items-center gap-10">
                <span>{item}</span>
                <span className="h-1 w-1 rounded-full bg-[#E8A861]/70" />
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
          className="reveal-fade border-t border-[#1F1F23] bg-[#000000] py-24 md:py-36"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-14 px-6 md:px-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            {/* Editorial Founder Portrait Panel */}
            <div className="lg:col-span-5">
              <div className="group relative aspect-[4/5] overflow-hidden border border-[#1F1F23] bg-[#060607]">
                <img
                  src={CINEMA_ASSETS.founderPortrait}
                  alt="Portrait of Fortune Allwell, Founder of Flameweave Digital"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                {/* Subtle cinema vignette and warm rim glow blending portrait into pure obsidian */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000000]/92 via-[#000000]/18 to-[#000000]/28"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at 80% 15%, rgba(232,168,97,0.18) 0%, rgba(232,168,97,0) 58%)',
                  }}
                />

                <div className="absolute inset-x-0 top-0 flex items-center justify-between px-6 pt-6 text-[11px] font-mono uppercase tracking-[0.2em] text-[#E6E2D9] md:px-8 md:pt-8">
                  <span>Founder</span>
                  <span>Est. 2024</span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <div className="mb-4 h-px w-12 bg-[#E8A861]/85" />
                  <p className="font-serif text-[clamp(1.7rem,2.6vw,2.2rem)] font-light leading-[1.05] text-[#F4F1EA]">
                    {BRAND.founder}
                  </p>
                  <p className="mt-1.5 text-[13px] text-[#C8C3B9]">
                    {BRAND.name} · {BRAND.region}
                  </p>
                </div>
              </div>
            </div>

            {/* Founder narrative */}
            <div className="lg:col-span-7 lg:pl-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#E8A861]">
                The Studio
              </p>
              <h2
                id="about-heading"
                className="mt-4 text-balance font-serif text-[clamp(2.4rem,4.6vw,4rem)] font-light leading-[1.03] tracking-[-0.025em] text-[#F4F1EA]"
              >
                One designer. Direct focus. <span className="italic text-[#E8A861]">Zero bloat.</span>
              </h2>
              <p className="mt-6 max-w-[600px] text-[16px] leading-[1.78] text-[#C8C3B9]">
                I founded Flameweave Digital to give growing businesses and brands the visual
                presence usually reserved for five-figure agencies, without the layers of account
                managers, slow timelines, or complicated software you do not need.
              </p>
              <p className="mt-4 max-w-[600px] text-[16px] leading-[1.78] text-[#9A968E]">
                Every site is designed and built directly by me, tuned for mobile speed, and wired
                to turn visits into genuine inquiries through clean forms, booking links, and
                direct contact.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5 border-t border-[#1F1F23] pt-8">
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#F4F1EA] px-6 py-3 text-[13px] font-semibold text-[#000000] transition-colors hover:bg-[#E8A861]"
                >
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => navigateToSection('contact')}
                  className="inline-flex min-h-[46px] items-center gap-1.5 px-2 text-[13px] font-medium text-[#C8C3B9] transition-colors hover:text-[#E8A861] cursor-pointer"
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
          className="reveal-fade border-t border-[#1F1F23] bg-[#000000] py-24 md:py-32"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 md:px-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#E8A861]">
                FAQ
              </p>
              <h2
                id="faq-heading"
                className="mt-4 font-serif text-[clamp(2.2rem,4vw,3.4rem)] font-light leading-[1.06] tracking-[-0.02em] text-[#F4F1EA]"
              >
                Clear answers before we build.
              </h2>
              <p className="mt-4 text-[14px] leading-relaxed text-[#9A968E]">
                Everything you need to know about previews, mobile speed, booking integrations, and
                launch timing.
              </p>
            </div>

            <div className="divide-y divide-[#1F1F23] border-y border-[#1F1F23] lg:col-span-8">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.number}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.number}`}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-start justify-between gap-6 py-7 text-left transition-colors hover:text-[#E8A861] cursor-pointer"
                    >
                      <div className="flex items-baseline gap-5">
                        <span className="font-mono text-[12px] tabular-nums text-[#E8A861]">
                          {item.number}
                        </span>
                        <span className="font-serif text-[clamp(1.25rem,2vw,1.6rem)] font-light leading-[1.3] text-[#F4F1EA]">
                          {item.question}
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-[#9A968E]"
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4 text-[#E8A861]" />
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
                        <div className="pb-7 pl-9 pr-6 text-[15px] leading-[1.74] text-[#A5A096] md:pl-11">
                          {item.answer}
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
          className="reveal-fade relative overflow-hidden border-t border-[#1F1F23] bg-[#000000] py-24 md:py-36"
        >
          {/* Ambient golden horizon glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[900px] -translate-x-1/2"
            style={{
              background:
                'radial-gradient(ellipse at 50% 0%, rgba(232,168,97,0.14) 0%, rgba(232,168,97,0) 70%)',
            }}
          />

          <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 gap-14 px-6 md:px-12 lg:grid-cols-12 lg:gap-16">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#E8A861]">
                  Start a Project
                </p>
                <h2
                  id="contact-heading"
                  className="mt-4 text-balance font-serif text-[clamp(2.8rem,5.6vw,4.8rem)] font-light leading-[0.98] tracking-[-0.025em] text-[#F4F1EA]"
                >
                  Let’s ignite your <span className="italic text-[#E8A861]">brand.</span>
                </h2>
                <p className="mt-6 max-w-[440px] text-[15px] leading-[1.72] text-[#A5A096]">
                  Send your business name, what you offer, and any links you already have. I’ll
                  reply directly within an hour during working hours and can build a live preview
                  before you commit.
                </p>
              </div>

              <div className="mt-10 border-t border-[#1F1F23] pt-8">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#8B877E]">
                  Direct WhatsApp Line
                </p>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-3 inline-flex items-center gap-3 font-mono text-[clamp(1.2rem,2vw,1.5rem)] tabular-nums text-[#F4F1EA] transition-colors hover:text-[#E8A861]"
                >
                  <span>{BRAND.whatsappNumber}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#E8A861] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <p className="mt-2 text-[13px] text-[#8B877E]">
                  {BRAND.region} · Forms, WhatsApp & Booking Links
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
      <footer className="border-t border-[#1F1F23] bg-[#000000] py-12">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-6 text-[13px] text-[#8B877E] sm:flex-row sm:items-center md:px-12">
          <div>
            <p className="font-medium text-[#F4F1EA]">{BRAND.name}</p>
            <p className="mt-1 text-[12px] text-[#8B877E]">{BRAND.tagline}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px]">
            <span>{BRAND.founder}</span>
            <span aria-hidden="true">·</span>
            <span>{BRAND.region}</span>
            <span aria-hidden="true">·</span>
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C8C3B9] transition-colors hover:text-[#E8A861]"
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
