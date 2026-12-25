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

interface CapabilitiesStageProps {
  onSelectService: (service: ProjectServiceType) => void;
}

const MODEL_CAPTIONS = [
  'Cantilevered Coastal Villa · Drag to orbit',
  'Ascending Corporate Monolith · Drag to orbit',
  'Vaulted Sanctuary Pavilion · Drag to orbit',
];

/**
 * Pure #000000 architectural capabilities stage featuring an interactive,
 * rotatable Three.js 3D CAD wireframe blueprint that cross-morphs live between
 * three distinct architectural structures as you switch capabilities.
 */
export function CapabilitiesStage({ onSelectService }: CapabilitiesStageProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const currentService = SERVICES[activeIdx] ?? SERVICES[0];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden border-t border-[#363642] bg-[#000000] py-24 md:py-36"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Heading + Live 3D Architectural Blueprint Split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <LuxuryText
              as="p"
              text="Capabilities"
              variant="eyebrow"
              baseDelay={40}
              className="text-[11px] font-semibold uppercase text-[#FFC46B]"
            />
            <h2
              id="services-heading"
              className="mt-4 text-balance font-serif text-[clamp(2.5rem,5.2vw,4.5rem)] font-light leading-[1.0] tracking-[-0.025em] text-[#FFFFFF]"
            >
              <LuxuryText
                variant="display"
                baseDelay={90}
                staggerMs={68}
                segments={[
                  { text: 'Built around' },
                  { text: 'attention', className: 'italic', sheen: true },
                  { text: 'and direct inquiries.' },
                ]}
              />
            </h2>
            <p className="mt-5 max-w-[520px] text-[15px] leading-[1.7] text-[#F4EFE6]">
              <LuxuryText
                text="No bloated payment gateways or confusing funnels. Every build is engineered to look unforgettable and route serious buyers straight to your inbox, booking link, or WhatsApp."
                variant="body"
                baseDelay={260}
                maxTotalStaggerMs={560}
              />
            </p>

            {/* Interactive 3-capability selector */}
            <div
              role="tablist"
              aria-label="Service capabilities"
              aria-orientation="vertical"
              className="mt-10 flex flex-col divide-y divide-[#363642] border-y border-[#363642]"
            >
              {SERVICES.map((service, idx) => {
                const selected = idx === activeIdx;
                return (
                  <button
                    key={service.number}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveIdx(idx)}
                    className="group flex min-h-[66px] items-baseline gap-5 py-5 text-left transition-colors cursor-pointer"
                  >
                    <span
                      className={`font-mono text-[12px] font-medium tabular-nums transition-colors ${
                        selected ? 'text-[#FFC46B]' : 'text-[#DDD6C8] group-hover:text-[#FFC46B]'
                      }`}
                    >
                      {service.number}
                    </span>
                    <span
                      className={`font-serif text-[clamp(1.4rem,2.3vw,1.95rem)] font-light leading-[1.15] transition-colors ${
                        selected ? 'text-[#FFFFFF]' : 'text-[#DDD6C8] group-hover:text-[#FFFFFF]'
                      }`}
                    >
                      <LuxuryText
                        text={service.title}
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
            <div key={currentService.number} className="mt-8">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#FFC46B]">
                Scope {currentService.number} / 0{SERVICES.length}
              </p>
              <h3 className="mt-2 font-serif text-[clamp(1.75rem,2.8vw,2.35rem)] font-light leading-[1.1] text-[#FFFFFF]">
                <LuxuryText
                  text={currentService.title}
                  variant="display"
                  trigger={true}
                  baseDelay={20}
                  staggerMs={45}
                />
              </h3>
              <p className="mt-3 max-w-[520px] text-[15px] leading-[1.7] text-[#F4EFE6]">
                <LuxuryText
                  text={currentService.description}
                  variant="body"
                  trigger={true}
                  baseDelay={100}
                  maxTotalStaggerMs={380}
                />
              </p>
              <p className="mt-4 text-[13px] text-[#DDD6C8]">
                <span className="font-medium text-[#FFFFFF]">Includes:</span>{' '}
                <LuxuryText
                  text={currentService.deliverable}
                  variant="body"
                  trigger={true}
                  baseDelay={180}
                  maxTotalStaggerMs={260}
                />
              </p>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onSelectService(currentService.serviceValue)}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#F2B263]/85 bg-[#09090B] px-6 py-3 text-[13px] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#F2B263] hover:text-[#000000] cursor-pointer"
                >
                  <span>Inquire for this</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Live 3D Architectural Wireframe Viewport */}
          <div className="lg:col-span-6">
            <div className="relative h-[380px] w-full overflow-hidden border border-[#363642] bg-[#050507] sm:h-[460px] lg:h-[580px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 48%, rgba(242,178,99,0.2) 0%, rgba(242,178,99,0.05) 46%, transparent 74%)',
                }}
              />
              <WireframeScene activeIndex={activeIdx} />

              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-[#363642] bg-[#000000]/85 px-5 py-3 text-[11px] font-mono text-[#DDD6C8]">
                <span>{MODEL_CAPTIONS[activeIdx]}</span>
                <span className="font-medium tabular-nums text-[#FFC46B]">0{activeIdx + 1} / 03</span>
              </div>
            </div>
          </div>
        </div>

        {/* Process Row */}
        <div id="process" className="mt-24 border-t border-[#363642] pt-16 md:mt-32 md:pt-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <LuxuryText
                as="p"
                text="How We Ship"
                variant="eyebrow"
                baseDelay={40}
                className="text-[11px] font-semibold uppercase text-[#FFC46B]"
              />
              <h3 className="mt-3 font-serif text-[clamp(2rem,3.8vw,3.2rem)] font-light leading-[1.06] tracking-[-0.02em] text-[#FFFFFF]">
                <LuxuryText
                  text="From concept to live link in days."
                  variant="display"
                  baseDelay={90}
                  staggerMs={62}
                />
              </h3>
            </div>
            <p className="font-mono text-[12px] font-medium tabular-nums text-[#FFC46B]">
              <LuxuryText text="3–7 day focused sprint" variant="body" baseDelay={240} staggerMs={40} />
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 divide-y divide-[#363642] md:grid-cols-3 md:divide-y-0 md:divide-x">
            {PROCESS_STEPS.map((step, idx) => (
              <div key={step.number} className="py-8 md:px-8 md:first:pl-0 md:last:pr-0">
                <p className="font-mono text-[12px] font-medium tabular-nums text-[#FFC46B]">
                  {step.number}
                </p>
                <h4 className="mt-4 font-serif text-[26px] font-light leading-[1.15] text-[#FFFFFF]">
                  <LuxuryText
                    text={step.title}
                    variant="display"
                    baseDelay={80 + idx * 90}
                    staggerMs={55}
                  />
                </h4>
                <p className="mt-3 text-[14px] leading-[1.7] text-[#DDD6C8]">
                  <LuxuryText
                    text={step.description}
                    variant="body"
                    baseDelay={180 + idx * 90}
                    maxTotalStaggerMs={380}
                  />
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Guarantees Strip */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#363642] pt-12 md:grid-cols-3 md:gap-12">
          {GUARANTEES.map((item, idx) => (
            <div key={item.number}>
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#FFFFFF]">
                <LuxuryText
                  text={item.title}
                  variant="body"
                  baseDelay={60 + idx * 80}
                  maxTotalStaggerMs={220}
                />
              </p>
              <p className="mt-2.5 text-[14px] leading-[1.68] text-[#DDD6C8]">
                <LuxuryText
                  text={item.description}
                  variant="body"
                  baseDelay={140 + idx * 80}
                  maxTotalStaggerMs={360}
                />
              </p>
              <p className="mt-3 font-mono text-[11px] font-medium text-[#FFC46B]">
                <LuxuryText
                  text={item.footnote}
                  variant="body"
                  baseDelay={220 + idx * 80}
                  maxTotalStaggerMs={220}
                />
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
