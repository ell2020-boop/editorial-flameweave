import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  GUARANTEES,
  PROCESS_STEPS,
  type ProjectServiceType,
  SERVICES,
} from '../utils/portfolio';
import { WireframeScene } from './WireframeScene';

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
      className="relative overflow-hidden border-t border-[#1F1F23] bg-[#000000] py-24 md:py-36"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Heading + Live 3D Architectural Blueprint Split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#E8A861]">
              Capabilities
            </p>
            <h2
              id="services-heading"
              className="mt-4 text-balance font-serif text-[clamp(2.5rem,5.2vw,4.5rem)] font-light leading-[1.0] tracking-[-0.025em] text-[#F4F1EA]"
            >
              Built around <span className="italic text-[#E8A861]">attention</span> and direct
              inquiries.
            </h2>
            <p className="mt-5 max-w-[520px] text-[15px] leading-[1.7] text-[#B5B0A6]">
              No bloated payment gateways or confusing funnels. Every build is engineered to look
              unforgettable and route serious buyers straight to your inbox, booking link, or
              WhatsApp.
            </p>

            {/* Interactive 3-capability selector */}
            <div
              role="tablist"
              aria-label="Service capabilities"
              aria-orientation="vertical"
              className="mt-10 flex flex-col divide-y divide-[#1F1F23] border-y border-[#1F1F23]"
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
                      className={`font-mono text-[12px] tabular-nums transition-colors ${
                        selected ? 'text-[#E8A861]' : 'text-[#8B877E] group-hover:text-[#E8A861]'
                      }`}
                    >
                      {service.number}
                    </span>
                    <span
                      className={`font-serif text-[clamp(1.4rem,2.3vw,1.95rem)] font-light leading-[1.15] transition-colors ${
                        selected ? 'text-[#F4F1EA]' : 'text-[#9A968E] group-hover:text-[#F4F1EA]'
                      }`}
                    >
                      {service.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active capability detail */}
            <div className="mt-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E8A861]">
                Scope {currentService.number} / 0{SERVICES.length}
              </p>
              <h3 className="mt-2 font-serif text-[clamp(1.75rem,2.8vw,2.35rem)] font-light leading-[1.1] text-[#F4F1EA]">
                {currentService.title}
              </h3>
              <p className="mt-3 max-w-[520px] text-[15px] leading-[1.7] text-[#C8C3B9]">
                {currentService.description}
              </p>
              <p className="mt-4 text-[13px] text-[#9A968E]">
                <span className="text-[#F4F1EA]">Includes:</span> {currentService.deliverable}
              </p>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onSelectService(currentService.serviceValue)}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#E8A861]/70 bg-[#060607] px-6 py-3 text-[13px] font-medium text-[#F4F1EA] transition-colors hover:bg-[#E8A861] hover:text-[#000000] cursor-pointer"
                >
                  <span>Inquire for this</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Live 3D Architectural Wireframe Viewport */}
          <div className="lg:col-span-6">
            <div className="relative h-[380px] w-full overflow-hidden border border-[#1F1F23] bg-[#040405] sm:h-[460px] lg:h-[580px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 48%, rgba(232,168,97,0.12) 0%, rgba(232,168,97,0.02) 48%, transparent 74%)',
                }}
              />
              <WireframeScene activeIndex={activeIdx} />

              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-[#1F1F23] bg-[#000000]/80 px-5 py-3 text-[11px] font-mono text-[#A5A096]">
                <span>{MODEL_CAPTIONS[activeIdx]}</span>
                <span className="tabular-nums text-[#E8A861]">0{activeIdx + 1} / 03</span>
              </div>
            </div>
          </div>
        </div>

        {/* Process Row */}
        <div id="process" className="mt-24 border-t border-[#1F1F23] pt-16 md:mt-32 md:pt-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#E8A861]">
                How We Ship
              </p>
              <h3 className="mt-3 font-serif text-[clamp(2rem,3.8vw,3.2rem)] font-light leading-[1.06] tracking-[-0.02em] text-[#F4F1EA]">
                From concept to live link in days.
              </h3>
            </div>
            <p className="font-mono text-[12px] tabular-nums text-[#9A968E]">
              3–7 day focused sprint
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 divide-y divide-[#1F1F23] md:grid-cols-3 md:divide-y-0 md:divide-x">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="py-8 md:px-8 md:first:pl-0 md:last:pr-0">
                <p className="font-mono text-[12px] tabular-nums text-[#E8A861]">{step.number}</p>
                <h4 className="mt-4 font-serif text-[26px] font-light leading-[1.15] text-[#F4F1EA]">
                  {step.title}
                </h4>
                <p className="mt-3 text-[14px] leading-[1.7] text-[#A5A096]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Guarantees Strip */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#1F1F23] pt-12 md:grid-cols-3 md:gap-12">
          {GUARANTEES.map((item) => (
            <div key={item.number}>
              <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#F4F1EA]">
                {item.title}
              </p>
              <p className="mt-2.5 text-[14px] leading-[1.68] text-[#9A968E]">
                {item.description}
              </p>
              <p className="mt-3 font-mono text-[11px] text-[#E8A861]">{item.footnote}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
