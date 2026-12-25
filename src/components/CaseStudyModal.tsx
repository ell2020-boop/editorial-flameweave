import { useEffect } from 'react';
import { X, ArrowUpRight, ArrowRight } from 'lucide-react';
import type { PortfolioProject, ProjectServiceType } from '../utils/portfolio';
import { ProjectPlate } from './ProjectPlate';

interface CaseStudyModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onStartSimilar: (service: ProjectServiceType, projectClient: string) => void;
}

export function CaseStudyModal({ project, onClose, onStartSimilar }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/94 p-4 md:p-8"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto border border-[#363642] bg-[#060607] text-[#FFFFFF]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar inside modal */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#363642] bg-[#060607] px-6 py-4 md:px-8">
          <div className="flex items-center gap-2 text-[12px] font-mono tabular-nums text-[#DDD6C8]">
            <span>{project.indexLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-sans text-[12px]">{project.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${project.client} case study`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#3B3B44] text-[#FFFFFF] transition-colors hover:border-[#F2B263] hover:text-[#FFC46B] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Hero plate */}
        <ProjectPlate project={project} aspectClass="aspect-[16/9]" />

        {/* Editorial details */}
        <div className="grid gap-10 p-6 md:grid-cols-12 md:p-10">
          <div className="md:col-span-7">
            <h2
              id="case-study-title"
              className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#FFFFFF] text-balance"
            >
              {project.client}
            </h2>
            <p className="mt-2 text-[15px] font-medium text-[#FFC46B]">{project.title}</p>
            <p className="mt-6 max-w-xl text-[15px] leading-[1.7] text-[#F4EFE6]">
              {project.summary}
            </p>

            <div className="mt-8 border-t border-[#363642] pt-6">
              <p className="text-[12px] font-medium tracking-[0.06em] text-[#DDD6C8]">
                Key Deliverables
              </p>
              <ul className="mt-4 space-y-3">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[14px] leading-relaxed text-[#FFFFFF]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-px w-4 shrink-0 bg-[#F2B263]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8 border-t border-[#363642] pt-6 md:col-span-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <dl className="space-y-5 text-[14px]">
              <div>
                <dt className="text-[12px] text-[#DDD6C8]">Role</dt>
                <dd className="mt-1 font-medium text-[#FFFFFF]">{project.role}</dd>
              </div>
              <div>
                <dt className="text-[12px] text-[#DDD6C8]">Location</dt>
                <dd className="mt-1 font-medium text-[#FFFFFF]">{project.location}</dd>
              </div>
              <div>
                <dt className="text-[12px] text-[#DDD6C8]">Year</dt>
                <dd className="mt-1 font-mono tabular-nums text-[#FFFFFF]">{project.year}</dd>
              </div>
            </dl>

            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => onStartSimilar(project.recommendedService, project.client)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FAF7F1] px-6 py-3.5 text-[13px] font-semibold text-[#000000] transition-colors hover:bg-[#FFD996] cursor-pointer"
              >
                <span>Build Something Like This</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#3B3B44] px-6 py-3.5 text-[13px] font-medium text-[#FFFFFF] transition-colors hover:border-[#F2B263] hover:text-[#FFC46B]"
              >
                <span>Visit Live Site</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
