import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  GUARANTEES,
  PROCESS_STEPS,
  type ProjectServiceType,
  SERVICES,
} from '../utils/portfolio';
import { WireframeScene } from './WireframeScene';
import { LuxuryText } from './LuxuryText';
import { MagneticButton } from './MagneticButton';
import { useLanguage } from '../i18n/LanguageContext';

interface CapabilitiesStageProps {
  onSelectService: (service: ProjectServiceType) => void;
}

/**
 * Pure #000000 architectural capabilities stage featuring an interactive,
 * rotatable Three.js 3D CAD wireframe blueprint that cross-morphs live between
 * three distinct architectural structures as you switch capabilities.
 */
export function CapabilitiesStage({ onSelectService }: CapabilitiesStageProps) {
  const { locale, t } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(0);
  const currentService = SERVICES[activeIdx] ?? SERVICES[0];
  const currentCopy = t.capabilities.services[activeIdx] ?? currentService;

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden border-t border-[#3E3E4C] bg-[#000000] py-24 md:py-36"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Heading + Live 3D Architectural Blueprint Split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <div key={locale}>
              <LuxuryText
                as="p"
                text={t.capabilities.eyebrow}
                variant="eyebrow"
                baseDelay={40}
                className="text-[12px] font-semibold uppercase text-[#FFDC85]"
              />
              <h2
                id="services-heading"
                className="mt-4 text-balance font-serif text-[clamp(2.65rem,5.4vw,4.7rem)] font-medium leading-[1.02] tracking-[-0.02em] text-[#FFFFFF]"
              >
                <LuxuryText
                  variant="display"
                  baseDelay={90}
                  staggerMs={68}
                  segments={[
                    { text: t.capabilities.headingStart },
                    { text: t.capabilities.headingItalic, className: 'italic', sheen: true },
                    { text: t.capabilities.headingEnd },
                  ]}
                />
              </h2>
              <p className="mt-5 max-w-[540px] text-[16px] leading-[1.72] text-[#FFFFFF]">
                <LuxuryText
                  text={t.capabilities.lead}
                  variant="body"
                  baseDelay={260}
                  maxTotalStaggerMs={560}
                />
              </p>
            </div>

            {/* Interactive 3-capability selector */}
            <div
              role="tablist"
              aria-label="Service capabilities"
              aria-orientation="vertical"
              className="mt-10 flex flex-col divide-y divide-[#3E3E4C] border-y border-[#3E3E4C]"
            >
              {SERVICES.map((service, idx) => {
                const copy = t.capabilities.services[idx] ?? service;
                const selected = idx === activeIdx;
                return (
                  <button
                    key={`${locale}-${service.number}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveIdx(idx)}
                    className="group flex min-h-[68px] items-baseline gap-5 py-5 text-start transition-colors cursor-pointer"
                  >
                    <span
                      className={`font-mono text-[13px] font-medium tabular-nums transition-colors ${
                        selected ? 'text-[#FFDC85]' : 'text-[#F5F2EC] group-hover:text-[#FFDC85]'
                      }`}
                    >
                      {service.number}
                    </span>
                    <span
                      className={`font-serif text-[clamp(1.5rem,2.4vw,2.05rem)] font-medium leading-[1.15] transition-colors ${
                        selected ? 'text-[#FFFFFF]' : 'text-[#F5F2EC] group-hover:text-[#FFFFFF]'
                      }`}
                    >
                      <LuxuryText
                        text={copy.title}
                        variant="body"
                        baseDelay={120 + idx * 75}
                        maxTotalStaggerMs={300}
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active capability detail */}
            <div key={`${locale}-${currentService.number}`} className="mt-8">
              <p className="font-mono text-[12px] font-medium uppercase tracking-[0.18em] text-[#FFDC85]">
                {t.capabilities.scopeLabel} {currentService.number} / 0{SERVICES.length}
              </p>
              <h3 className="mt-2 font-serif text-[clamp(1.85rem,3vw,2.45rem)] font-medium leading-[1.1] text-[#FFFFFF]">
                <LuxuryText
                  text={currentCopy.title}
                  variant="display"
                  trigger={true}
                  baseDelay={20}
                  staggerMs={45}
                />
              </h3>
              <p className="mt-3 max-w-[540px] text-[16px] leading-[1.72] text-[#FFFFFF]">
                <LuxuryText
                  text={currentCopy.description}
                  variant="body"
                  trigger={true}
                  baseDelay={100}
                  maxTotalStaggerMs={380}
                />
              </p>
              <p className="mt-4 text-[14px] text-[#FFFFFF]">
                <span className="font-semibold text-[#FFFFFF]">{t.capabilities.includesLabel}</span>{' '}
                <LuxuryText
                  text={currentCopy.deliverable}
                  variant="body"
                  trigger={true}
                  baseDelay={180}
                  maxTotalStaggerMs={260}
                />
              </p>
              <div className="mt-7">
                <MagneticButton>
                  <button
                    type="button"
                    onClick={() => onSelectService(currentService.serviceValue)}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#FFDC85] bg-[#0B0B0E] px-7 py-3 text-[14px] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#FFDC85] hover:text-[#000000] cursor-pointer"
                  >
                    <span>{t.capabilities.inquireCta}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* Interactive Live 3D Architectural Wireframe Viewport */}
          <div className="lg:col-span-6">
            <div className="relative h-[380px] w-full overflow-hidden border border-[#3E3E4C] bg-[#050507] sm:h-[460px] lg:h-[580px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 48%, rgba(255,204,118,0.38) 0%, rgba(255,201,115,0.12) 48%, transparent 76%)',
                }}
              />
              <WireframeScene activeIndex={activeIdx} />

              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-[#3E3E4C] bg-[#000000]/88 px-5 py-3 text-[12px] font-mono text-[#FFFFFF]">
                <span>{t.capabilities.modelCaptions[activeIdx] ?? ''}</span>
                <span className="font-medium tabular-nums text-[#FFDC85]">0{activeIdx + 1} / 03</span>
              </div>
            </div>
          </div>
        </div>

        {/* Process Row */}
        <div id="process" className="mt-24 border-t border-[#3E3E4C] pt-16 md:mt-32 md:pt-20">
          <div key={locale} className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <LuxuryText
                as="p"
                text={t.capabilities.processEyebrow}
                variant="eyebrow"
                baseDelay={40}
                className="text-[12px] font-semibold uppercase text-[#FFDC85]"
              />
              <h3 className="mt-3 font-serif text-[clamp(2.15rem,4vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#FFFFFF]">
                <LuxuryText
                  text={t.capabilities.processHeading}
                  variant="display"
                  baseDelay={90}
                  staggerMs={62}
                />
              </h3>
            </div>
            <p className="font-mono text-[13px] font-medium tabular-nums text-[#FFF0C2]">
              <LuxuryText text={t.capabilities.processSprint} variant="body" baseDelay={240} staggerMs={40} />
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 divide-y divide-[#3E3E4C] md:grid-cols-3 md:divide-y-0 md:divide-x">
            {PROCESS_STEPS.map((step, idx) => {
              const copy = t.capabilities.steps[idx] ?? step;
              return (
                <div key={`${locale}-${step.number}`} className="py-8 md:px-8 md:first:ps-0 md:last:pe-0">
                  <p className="font-mono text-[13px] font-medium tabular-nums text-[#FFDC85]">
                    {step.number}
                  </p>
                  <h4 className="mt-4 font-serif text-[28px] font-medium leading-[1.15] text-[#FFFFFF]">
                    <LuxuryText
                      text={copy.title}
                      variant="display"
                      baseDelay={80 + idx * 90}
                      staggerMs={55}
                    />
                  </h4>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#FFFFFF]">
                    <LuxuryText
                      text={copy.description}
                      variant="body"
                      baseDelay={180 + idx * 90}
                      maxTotalStaggerMs={380}
                    />
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Guarantees Strip */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#3E3E4C] pt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-9">
          {GUARANTEES.map((item, idx) => {
            const copy = t.capabilities.guarantees[idx] ?? item;
            return (
              <div key={`${locale}-${item.number}`}>
                <p className="font-mono text-[12px] font-medium tabular-nums text-[#FFDC85]">
                  {item.number}
                </p>
                <p className="mt-2.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#FFFFFF]">
                  <LuxuryText
                    text={copy.title}
                    variant="body"
                    baseDelay={60 + idx * 80}
                    maxTotalStaggerMs={220}
                  />
                </p>
                <p className="mt-2.5 text-[15px] leading-[1.68] text-[#F5F2EC]">
                  <LuxuryText
                    text={copy.description}
                    variant="body"
                    baseDelay={140 + idx * 80}
                    maxTotalStaggerMs={360}
                  />
                </p>
                <p className="mt-3 font-mono text-[12px] font-medium text-[#FFF0C2]">
                  <LuxuryText
                    text={copy.footnote}
                    variant="body"
                    baseDelay={220 + idx * 80}
                    maxTotalStaggerMs={220}
                  />
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

