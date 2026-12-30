import { useEffect } from 'react';
import { X, ArrowUpRight, ArrowRight } from 'lucide-react';
import type { PortfolioProject, ProjectServiceType } from '../utils/portfolio';
import { ProjectPlate } from './ProjectPlate';
import { useLanguage } from '../i18n/LanguageContext';

interface CaseStudyModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onStartSimilar: (service: ProjectServiceType, projectClient: string) => void;
}

export function CaseStudyModal({ project, onClose, onStartSimilar }: CaseStudyModalProps) {
  const { t } = useLanguage();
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
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto border border-[#3E3E4C] bg-[#060607] text-[#FFFFFF]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar inside modal */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#3E3E4C] bg-[#060607] px-6 py-4 md:px-8">
          <div className="flex items-center gap-2 text-[13px] font-mono tabular-nums text-[#F5F2EC]">
            <span>{project.indexLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-sans text-[13px]">{t.work.categories[project.category]}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${project.client} case study`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#3E3E4C] text-[#FFFFFF] transition-colors hover:border-[#FFC973] hover:text-[#FFDC85] cursor-pointer"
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
              className="font-serif text-[clamp(2.1rem,3.6vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#FFFFFF] text-balance"
            >
              {project.client}
            </h2>
            <p className="mt-2 text-[16px] font-medium text-[#FFDC85]">{project.title}</p>
            <p className="mt-6 max-w-xl text-[16px] leading-[1.72] text-[#FFFFFF]">
              {project.summary}
            </p>

            <div className="mt-8 border-t border-[#3E3E4C] pt-6">
              <p className="text-[13px] font-semibold tracking-[0.04em] text-[#F5F2EC]">
                {t.work.deliverablesLabel}
              </p>
              <ul className="mt-4 space-y-3">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[15px] leading-relaxed text-[#FFFFFF]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-px w-4 shrink-0 bg-[#FFC973]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8 border-t border-[#3E3E4C] pt-6 md:col-span-5 md:border-s md:border-t-0 md:ps-8 md:pt-0">
            <dl className="space-y-5 text-[15px]">
              <div>
                <dt className="text-[13px] text-[#F5F2EC]">{t.work.roleLabel}</dt>
                <dd className="mt-1 font-medium text-[#FFFFFF]">{project.role}</dd>
              </div>
              <div>
                <dt className="text-[13px] text-[#F5F2EC]">{t.work.locationLabel}</dt>
                <dd className="mt-1 font-medium text-[#FFFFFF]">{project.location}</dd>
              </div>
              <div>
                <dt className="text-[13px] text-[#F5F2EC]">{t.work.yearLabel}</dt>
                <dd className="mt-1 font-mono tabular-nums text-[#FFFFFF]">{project.year}</dd>
              </div>
            </dl>

            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => onStartSimilar(project.recommendedService, project.client)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFFFFF] px-6 py-3.5 text-[14px] font-semibold text-[#000000] transition-colors hover:bg-[#FFC973] cursor-pointer"
              >
                <span>{t.work.buildSimilar}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#3E3E4C] px-6 py-3.5 text-[14px] font-medium text-[#FFFFFF] transition-colors hover:border-[#FFC973] hover:text-[#FFDC85]"
              >
                <span>{t.work.visitLive}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
