import { useState } from 'react';
import type { PortfolioProject } from '../utils/portfolio';

interface ProjectPlateProps {
  project: PortfolioProject;
  aspectClass?: string;
  eager?: boolean;
}

/**
 * Gallery-grade editorial media plate.
 * Uses generated photography with zero-broken-image fallback, and renders
 * a bespoke architectural inline SVG monograph plate for Iron Oak Tree Service.
 */
export function ProjectPlate({
  project,
  aspectClass = 'aspect-[4/3]',
  eager = false,
}: ProjectPlateProps) {
  const [imgError, setImgError] = useState(false);

  if (project.image && !imgError) {
    return (
      <div className={`relative w-full overflow-hidden bg-[#060607] ${aspectClass}`}>
        <img
          src={project.image}
          alt={project.imageAlt ?? `${project.client} website showcase`}
          decoding="async"
          referrerPolicy="no-referrer"
          loading={eager || project.featured ? 'eager' : 'lazy'}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000000]/55 via-transparent to-[#000000]/12 opacity-85 transition-opacity duration-500 group-hover:opacity-60"
        />
      </div>
    );
  }

  // Intentional architectural SVG monograph plate (Iron Oak Tree Service or fallback)
  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden bg-[#060607] p-8 md:p-10 ${aspectClass}`}
    >
      {/* Subtle architectural contour SVG backdrop */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 450"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      >
        <defs>
          <radialGradient id={`plateGlow-${project.id}`} cx="68%" cy="42%" r="58%">
            <stop offset="0%" stopColor="#F2B263" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#F2B263" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#101013" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="600" height="450" fill={`url(#plateGlow-${project.id})`} />

        {/* Architectural drafting grid lines */}
        <line x1="60" y1="0" x2="60" y2="450" stroke="#2B2B33" strokeWidth="1" />
        <line x1="220" y1="0" x2="220" y2="450" stroke="#2B2B33" strokeWidth="1" />
        <line x1="380" y1="0" x2="380" y2="450" stroke="#2B2B33" strokeWidth="1" />
        <line x1="540" y1="0" x2="540" y2="450" stroke="#2B2B33" strokeWidth="1" />
        <line x1="0" y1="90" x2="600" y2="90" stroke="#2B2B33" strokeWidth="1" />
        <line x1="0" y1="225" x2="600" y2="225" stroke="#2B2B33" strokeWidth="1" />
        <line x1="0" y1="360" x2="600" y2="360" stroke="#2B2B33" strokeWidth="1" />

        {/* Organic canopy ring arcs representing Iron Oak arbor architecture */}
        <circle cx="400" cy="200" r="142" stroke="#F2B263" strokeOpacity="0.34" strokeWidth="1" />
        <circle cx="400" cy="200" r="106" stroke="#FAF7F1" strokeOpacity="0.22" strokeWidth="1" />
        <circle cx="400" cy="200" r="70" stroke="#FAF7F1" strokeOpacity="0.28" strokeWidth="1" />
        <path
          d="M400 358V200M400 264L344 214M400 242L458 190M400 210L366 154M400 202L432 146"
          stroke="#F2B263"
          strokeOpacity="0.68"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <circle cx="400" cy="200" r="3" fill="#F2B263" />
        <circle cx="344" cy="214" r="2.2" fill="#FAF7F1" fillOpacity="0.82" />
        <circle cx="458" cy="190" r="2.2" fill="#FAF7F1" fillOpacity="0.82" />
        <circle cx="366" cy="154" r="2.2" fill="#FAF7F1" fillOpacity="0.82" />
        <circle cx="432" cy="146" r="2.2" fill="#FAF7F1" fillOpacity="0.82" />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[12px] font-mono tabular-nums text-[#DDD6C8]">
        <span>Plate {project.indexLabel}</span>
        <span>{project.year}</span>
      </div>

      <div className="relative z-10 max-w-sm">
        <p className="font-serif text-[clamp(2rem,3vw,2.75rem)] leading-[1.06] tracking-[-0.015em] text-[#FFFFFF]">
          {project.client}
        </p>
        <p className="mt-3 text-[13px] leading-relaxed text-[#DDD6C8]">
          {project.monographTag ?? project.location}
        </p>
      </div>
    </div>
  );
}
