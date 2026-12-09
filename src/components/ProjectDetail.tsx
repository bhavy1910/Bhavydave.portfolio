import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight, ArrowLeft, ArrowRight } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';

interface ProjectDetailProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectDetail({ project, onClose, onSelectProject }: ProjectDetailProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const currentIndex = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 bg-[#050605]/80 backdrop-blur-sm overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="min-h-screen md:min-h-0 md:my-10 mx-auto max-w-4xl bg-[#0E0F0D] text-[#F5F3EE] border border-[#262724]"
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-10 py-4 bg-[#0E0F0D]/95 backdrop-blur-xs border-b border-[#262724]">
              <p className="type-meta uppercase text-[#9E9D95] tabular-nums">
                Project {project.number} · {project.status}
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project detail"
                className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-[#F5F3EE] border border-[#262724] hover:border-[#F5F3EE] transition-colors"
              >
                <span>Close</span>
                <X className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-10 md:p-12">
              <p className="type-meta uppercase text-[#A3AD94] font-medium mb-3">
                {project.category}
              </p>
              <h2 id="project-detail-title" className="type-section text-[#F5F3EE]">
                {project.title}
              </h2>
              <p className="type-intro text-[#9E9D95] mt-3 max-w-2xl">{project.subtitle}</p>

              {/* External Destinations */}
              {(project.externalUrl || project.githubUrl) && (
                <div className="flex flex-wrap items-center gap-4 mt-6">
                  {project.externalUrl && (
                    <a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[#F5F3EE] text-[#0A0B09] hover:bg-[#A3AD94] transition-colors"
                    >
                      <span>{project.externalLabel || 'Visit Live Project'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium border border-[#262724] text-[#F5F3EE] hover:border-[#F5F3EE] transition-colors"
                    >
                      <span>View GitHub Repository</span>
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </a>
                  )}
                </div>
              )}

              {/* Visual Plate */}
              <div
                className={`mt-8 grid grid-cols-1 gap-5 ${
                  project.image && project.brandPlate ? 'md:grid-cols-12 items-stretch' : ''
                }`}
              >
                {project.image && (
                  <figure className={project.brandPlate ? 'md:col-span-8' : 'w-full'}>
                    <div className="aspect-[16/9] w-full overflow-hidden border border-[#262724] bg-[#141512]">
                      <img
                        src={project.image}
                        alt={project.imageAlt || project.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {project.visualNote && (
                      <figcaption className="mt-2.5 text-[11px] text-[#9E9D95]">
                        {project.visualNote}
                      </figcaption>
                    )}
                  </figure>
                )}

                {project.brandPlate && (
                  <figure className={project.image ? 'md:col-span-4 flex flex-col' : 'w-full'}>
                    <div
                      className={`border border-[#262724] flex items-center justify-center p-8 sm:p-12 overflow-hidden ${
                        project.image ? 'flex-1 min-h-[180px] md:min-h-0' : 'aspect-[16/9]'
                      }`}
                      style={{ backgroundColor: project.brandPlate.bgColor }}
                    >
                      <img
                        src={project.brandPlate.image}
                        alt={project.brandPlate.alt}
                        referrerPolicy="no-referrer"
                        className={
                          project.image
                            ? 'max-h-[210px] w-full object-contain'
                            : 'max-h-full max-w-[460px] w-auto h-auto object-contain'
                        }
                      />
                    </div>
                    <figcaption className="mt-2.5 text-[11px] text-[#9E9D95]">
                      {project.brandPlate.caption}
                    </figcaption>
                  </figure>
                )}
              </div>

              {/* Narrative Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10 pt-8 border-t border-[#262724]">
                <div>
                  <h3 className="type-meta uppercase text-[#9E9D95] mb-2.5">Overview</h3>
                  <p className="type-body text-[#F5F3EE]">{project.overview}</p>
                </div>
                <div>
                  <h3 className="type-meta uppercase text-[#9E9D95] mb-2.5">Problem Framed</h3>
                  <p className="type-body text-[#9E9D95]">{project.problem}</p>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-[#262724]">
                <h3 className="type-meta uppercase text-[#9E9D95] mb-2.5">My Contribution</h3>
                <p className="type-body text-[#F5F3EE] max-w-3xl">{project.contribution}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 pt-8 border-t border-[#262724]">
                <div>
                  <h3 className="type-meta uppercase text-[#9E9D95] mb-3">
                    {project.highlightsLabel}
                  </h3>
                  <ul className="space-y-2.5 text-sm text-[#F5F3EE]">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-px bg-[#A3AD94] shrink-0 block"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-6">
                  {project.plannedFeatures && project.plannedFeatures.length > 0 && (
                    <div>
                      <h3 className="type-meta uppercase text-[#A3AD94] mb-3">
                        Planned Future Modules
                      </h3>
                      <ul className="space-y-2 text-sm text-[#9E9D95]">
                        {project.plannedFeatures.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-2 w-1.5 h-px bg-[#9E9D95] shrink-0 block"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div>
                    <h3 className="type-meta uppercase text-[#9E9D95] mb-2.5">
                      Technologies &amp; Methods
                    </h3>
                    <p className="text-sm text-[#F5F3EE] leading-relaxed">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Next / Previous Navigation */}
              <div className="mt-12 pt-6 border-t border-[#262724] flex items-center justify-between gap-4">
                {prevProject ? (
                  <button
                    type="button"
                    onClick={() => onSelectProject(prevProject)}
                    className="inline-flex items-center gap-2 text-xs font-medium text-[#9E9D95] hover:text-[#F5F3EE] transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.75} />
                    <span>
                      {prevProject.number}. {prevProject.title}
                    </span>
                  </button>
                ) : (
                  <span />
                )}

                {nextProject ? (
                  <button
                    type="button"
                    onClick={() => onSelectProject(nextProject)}
                    className="inline-flex items-center gap-2 text-xs font-medium text-[#9E9D95] hover:text-[#F5F3EE] transition-colors"
                  >
                    <span>
                      {nextProject.number}. {nextProject.title}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </button>
                ) : (
                  <span />
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
