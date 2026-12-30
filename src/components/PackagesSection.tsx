import { useEffect, useRef } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  INCLUDED_ESSENTIALS,
  PACKAGE_TIERS,
  type PackageTier,
} from '../utils/portfolio';
import { LuxuryText } from './LuxuryText';
import { TiltSurface } from './TiltSurface';
import { MagneticButton } from './MagneticButton';
import { useLanguage } from '../i18n/LanguageContext';

interface PackagesSectionProps {
  onSelectPackage: (tier: PackageTier) => void;
}

/**
 * Editorial starting-from investment ledger with transparent scope, delivery windows,
 * optional Year-2 care note, and one-tap inquiry pre-fill—preserving Flameweave's
 * dark-obsidian, pure-white, and bright molten-gold aesthetic.
 */
export function PackagesSection({ onSelectPackage }: PackagesSectionProps) {
  const { locale, t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;
    let rafId = 0;
    let inView = false;

    const update = () => {
      rafId = 0;
      const el = sectionRef.current;
      const glow = glowRef.current;
      if (!el || !glow) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      const y = (progress - 0.5) * 90;
      glow.style.transform = `translate3d(-50%, ${y.toFixed(1)}px, 0)`;
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = Boolean(entry?.isIntersecting);
        if (inView && !rafId) {
          rafId = window.requestAnimationFrame(update);
        }
      },
      { rootMargin: '200px 0px' },
    );
    io.observe(sectionEl);

    const onScroll = () => {
      if (inView && !rafId) rafId = window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="packages"
      ref={sectionRef}
      aria-labelledby="packages-heading"
      className="reveal-fade relative overflow-hidden border-t border-[#3E3E4C] bg-[#000000] py-24 md:py-36"
    >
      {/* Rich warm radial depth with gentle scroll parallax */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-16 h-[500px] w-[980px] -translate-x-1/2 will-change-transform"
        style={{
          background:
            'radial-gradient(ellipse at 50% 35%, rgba(255,201,115,0.22) 0%, rgba(255,201,115,0.06) 44%, rgba(255,201,115,0) 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Section header */}
        <div key={locale} className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[720px]">
            <LuxuryText
              as="p"
              text={t.packages.eyebrow}
              variant="eyebrow"
              baseDelay={40}
              className="text-[12px] font-semibold uppercase text-[#FFDC85]"
            />
            <h2
              id="packages-heading"
              className="mt-4 text-balance font-serif text-[clamp(2.55rem,5.2vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.02em] text-[#FFFFFF]"
            >
              <LuxuryText
                variant="display"
                baseDelay={90}
                staggerMs={68}
                segments={[
                  { text: t.packages.headingStart },
                  { text: t.packages.headingItalic, className: 'italic', sheen: true },
                ]}
              />
            </h2>
          </div>

          <p className="max-w-[460px] text-[16px] leading-[1.72] text-[#F5F2EC]">
            <LuxuryText
              text={t.packages.lead}
              variant="body"
              baseDelay={220}
              maxTotalStaggerMs={460}
            />
          </p>
        </div>

        {/* 3-tier open architectural ledger with subtle 3D tilt + gold sheen */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch lg:gap-7">
          {PACKAGE_TIERS.map((tier, idx) => {
            const copy = t.packages.tiers[idx] ?? tier;
            const isFeatured = Boolean(tier.recommended);
            return (
              <TiltSurface
                key={`${locale}-${tier.number}`}
                maxTilt={isFeatured ? 5 : 4}
                className="flex h-full"
              >
                <article
                  style={{ '--lux-delay': `${100 + idx * 80}ms` } as React.CSSProperties}
                  className={`lux-item-rise flex h-full w-full flex-col justify-between border p-7 transition-colors duration-200 md:p-8 ${
                    isFeatured
                      ? 'border-[#FFC973]/90 bg-[#0A0A0D] shadow-[0_32px_90px_-30px_rgba(255,201,115,0.36)]'
                      : 'border-[#3E3E4C] bg-[#060608] hover:border-[#FFC973]/65'
                  }`}
                >
                  <div>
                    {/* Quiet unboxed metadata line */}
                    <div className="flex items-center justify-between text-[12px] font-mono tabular-nums tracking-[0.14em]">
                      <span className={isFeatured ? 'text-[#FFDC85]' : 'text-[#F5F2EC]'}>
                        {tier.number} · {copy.deliveryWindow}
                      </span>
                      <span className={`uppercase ${isFeatured ? 'text-[#FFF0C2]' : 'text-[#F5F2EC]'}`}>
                        {isFeatured ? t.packages.recommendedLabel : t.packages.startingLabel}
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-[clamp(1.95rem,2.8vw,2.45rem)] font-medium leading-[1.08] text-[#FFFFFF]">
                      <LuxuryText
                        text={copy.name}
                        variant="display"
                        baseDelay={140 + idx * 70}
                        staggerMs={45}
                      />
                    </h3>

                    {/* Starting-from range */}
                    <div className="mt-6 border-y border-[#3E3E4C] py-5">
                      <p className="font-mono text-[clamp(1.9rem,3vw,2.45rem)] font-medium leading-none tracking-[-0.03em] tabular-nums text-[#FFDC85]">
                        {tier.startingPrice}
                      </p>
                      <p className="mt-2.5 text-[13px] text-[#F5F2EC]">{copy.priceCaption}</p>
                    </div>

                    <p className="mt-5 text-[15px] leading-[1.68] text-[#FFFFFF]">
                      {copy.idealFor}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {copy.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-[15px] leading-[1.58] text-[#F5F2EC]"
                        >
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-[#FFDC85]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border-t border-[#3E3E4C] pt-6">
                    <MagneticButton className="w-full" strength={0.18}>
                      <button
                        type="button"
                        onClick={() => onSelectPackage(tier)}
                        className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold transition-colors duration-200 cursor-pointer ${
                          isFeatured
                            ? 'bg-[#FFFFFF] text-[#000000] hover:bg-[#FFC973]'
                            : 'border border-[#3E3E4C] bg-[#0D0D10] text-[#FFFFFF] hover:border-[#FFC973] hover:text-[#FFDC85]'
                        }`}
                      >
                        <span>{t.packages.ctaLabel}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </MagneticButton>
                  </div>
                </article>
              </TiltSurface>
            );
          })}
        </div>

        {/* Included Essentials horizontal hairline ledger */}
        <div className="mt-14 grid grid-cols-1 divide-y divide-[#3E3E4C] border-y border-[#3E3E4C] sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {INCLUDED_ESSENTIALS.map((item, idx) => {
            const copy = t.packages.essentials[idx] ?? item;
            return (
              <div
                key={`${locale}-${item.label}`}
                className="py-6 sm:px-6 lg:first:ps-0 lg:last:pe-0"
              >
                <p className="text-[13px] font-semibold text-[#FFFFFF]">
                  <LuxuryText
                    text={copy.label}
                    variant="body"
                    baseDelay={80 + idx * 60}
                    maxTotalStaggerMs={200}
                  />
                </p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#F5F2EC]">
                  {copy.detail}
                </p>
              </div>
            );
          })}
        </div>

        {/* Quiet payment & renewal transparency footnote */}
        <div className="mt-6 flex flex-col gap-2 text-[13px] leading-relaxed text-[#F5F2EC] md:flex-row md:items-center md:justify-between">
          <p>
            {t.packages.paymentLineLead}{' '}
            <span className="font-semibold text-[#FFFFFF]">{t.packages.paymentLineStrong}</span>
          </p>
          <p className="font-mono text-[12px] text-[#FFF0C2]">
            {t.packages.renewalLine}
          </p>
        </div>
      </div>
    </section>
  );
}

