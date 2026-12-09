import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { EyebrowReveal, RevealLine, StaggeredHeading, HairlineRule } from './EditorialText';

interface ProjectShowcaseProps {
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectImageFrame({
  project,
  aspectClass,
}: {
  project: ProjectItem;
  aspectClass: string;
}) {
  if (!project.image) return null;
  return (
    <figure className="w-full">
      <div
        className={`relative w-full ${aspectClass} overflow-hidden border border-[#262724] bg-[#141512]`}
      >
        <img
          src={project.image}
          alt={project.imageAlt || project.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <figcaption className="mt-2.5 text-[11px] text-[#9E9D95]">
        {project.visualNote}
      </figcaption>
    </figure>
  );
}

export function ProjectShowcase({ onSelectProject }: ProjectShowcaseProps) {
  const featured = PROJECTS[0]; // 01 AkshayaGyan
  const crunchy = PROJECTS[1]; // 02 Crunchy Wavezz
  const medscope = PROJECTS[2]; // 03 MedScope
  const clearquery = PROJECTS[3]; // 04 ClearQuery
  const roadDetection = PROJECTS[4]; // 05 Road Object Detection

  return (
    <section id="work" className="border-b border-[#262724]">
      {/* Section Header & Projects 01-03 */}
      <div className="section-rhythm pb-12 md:pb-16">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-10 pb-8">
            <div className="lg:col-span-6">
              <EyebrowReveal className="type-meta uppercase text-[#9E9D95] mb-4">
                03 · Selected Work
              </EyebrowReveal>
              <StaggeredHeading
                as="h2"
                className="type-section text-[#F5F3EE]"
                segments={[
                  { text: 'Products, prototypes ' },
                  { text: '&', italic: true, accent: true },
                  { text: ' systems.' },
                ]}
              />
            </div>
            <div className="lg:col-span-6 flex items-end justify-between gap-6">
              <RevealLine delay={0.1}>
                <p className="type-body text-[#9E9D95] max-w-lg">
                  Each project reflects a distinct stage of building—from live consumer platforms and deployed storefronts to AI system prototypes and computer vision experiments.
                </p>
              </RevealLine>
            </div>
          </div>

          <HairlineRule className="mb-14 md:mb-20" />

          {/* PROJECT 01 — AKSHAYAGYAN (Featured Full-Width Editorial Showcase) */}
          <RevealLine>
            <article className="group pb-16 md:pb-24 border-b border-[#262724]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-8 items-end">
                <div className="lg:col-span-7">
                  <p className="type-meta text-[#9E9D95] mb-3 tabular-nums">
                    {featured.number} · {featured.category} · {featured.status}
                  </p>
                  <h3 className="type-project text-[#F5F3EE]">
                    <button
                      type="button"
                      onClick={() => onSelectProject(featured)}
                      className="text-left hover:text-[#A3AD94] transition-colors"
                    >
                      {featured.title}
                    </button>
                  </h3>
                  <p className="type-intro text-[#9E9D95] mt-2">{featured.subtitle}</p>
                </div>
                <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-5">
                  <button
                    type="button"
                    onClick={() => onSelectProject(featured)}
                    className="editorial-link text-sm font-medium text-[#F5F3EE] hover:text-[#A3AD94]"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                  </button>
                  {featured.externalUrl && (
                    <a
                      href={featured.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#F5F3EE] text-[#0A0B09] hover:bg-[#A3AD94] transition-colors"
                    >
                      <span>{featured.externalLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </a>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                {featured.brandPlate && (
                  <div
                    onClick={() => onSelectProject(featured)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectProject(featured);
                      }
                    }}
                    className="lg:col-span-5 cursor-pointer"
                  >
                    <figure className="w-full max-w-md lg:max-w-none">
                      <div
                        className="w-full aspect-square overflow-hidden border border-[#262724]"
                        style={{ backgroundColor: featured.brandPlate.bgColor }}
                      >
                        <img
                          src={featured.brandPlate.image}
                          alt={featured.brandPlate.alt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                      <figcaption className="mt-2.5 text-[11px] text-[#9E9D95]">
                        {featured.brandPlate.caption}
                      </figcaption>
                    </figure>
                  </div>
                )}

                <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
                  <div>
                    <p className="type-intro text-[#F5F3EE] leading-relaxed">
                      {featured.overview}
                    </p>
                    <p className="text-xs text-[#9E9D95] mt-4">
                      {featured.technologies.join(' · ')}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-[#262724]">
                    <h4 className="type-meta uppercase text-[#9E9D95] mb-2.5">Contribution</h4>
                    <p className="type-body text-[#9E9D95]">{featured.contribution}</p>
                  </div>

                  <div className="pt-6 border-t border-[#262724]">
                    <h4 className="type-meta uppercase text-[#9E9D95] mb-3">
                      {featured.highlightsLabel}
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#F5F3EE]">
                      {featured.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1.5 h-px bg-[#A3AD94] shrink-0 block"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          </RevealLine>

          {/* PROJECT 02 — CRUNCHY WAVEZZ (Asymmetric 2-Column Layout with Brand Plate) */}
          <RevealLine>
            <article className="group py-16 md:py-24 border-b border-[#262724]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div
                  onClick={() => onSelectProject(crunchy)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(crunchy);
                    }
                  }}
                  className="lg:col-span-7 cursor-pointer"
                >
                  {crunchy.brandPlate && (
                    <figure className="w-full">
                      <div
                        className="w-full aspect-[16/10] border border-[#262724] px-8 py-10 sm:px-14 sm:py-14 flex items-center justify-center overflow-hidden"
                        style={{ backgroundColor: crunchy.brandPlate.bgColor }}
                      >
                        <img
                          src={crunchy.brandPlate.image}
                          alt={crunchy.brandPlate.alt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full max-w-[480px] h-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                      <figcaption className="mt-2.5 text-[11px] text-[#9E9D95]">
                        {crunchy.brandPlate.caption}
                      </figcaption>
                    </figure>
                  )}
                </div>

                <div className="lg:col-span-5">
                  <p className="type-meta text-[#9E9D95] mb-3 tabular-nums">
                    {crunchy.number} · {crunchy.category} · {crunchy.status}
                  </p>
                  <h3 className="type-project text-[#F5F3EE]">
                    <button
                      type="button"
                      onClick={() => onSelectProject(crunchy)}
                      className="text-left hover:text-[#A3AD94] transition-colors"
                    >
                      {crunchy.title}
                    </button>
                  </h3>
                  <p className="type-body text-[#9E9D95] mt-4">{crunchy.overview}</p>

                  <div className="mt-6 pt-5 border-t border-[#262724]">
                    <h4 className="type-meta uppercase text-[#9E9D95] mb-2">Role &amp; Delivery</h4>
                    <p className="text-sm text-[#F5F3EE] leading-relaxed">{crunchy.contribution}</p>
                  </div>

                  <p className="text-xs text-[#9E9D95] mt-5">
                    {crunchy.technologies.join(' · ')}
                  </p>

                  <div className="flex flex-wrap items-center gap-5 mt-7">
                    <button
                      type="button"
                      onClick={() => onSelectProject(crunchy)}
                      className="editorial-link text-sm font-medium text-[#F5F3EE] hover:text-[#A3AD94]"
                    >
                      <span>Project Details</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                    </button>
                    {crunchy.externalUrl && (
                      <a
                        href={crunchy.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link editorial-link-persistent text-sm font-medium text-[#A3AD94] hover:text-[#F5F3EE]"
                      >
                        <span>{crunchy.externalLabel}</span>
                        <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          </RevealLine>

          {/* PROJECT 03 — MEDSCOPE (Reversed Asymmetric Concept Showcase) */}
          <RevealLine>
            <article className="group pt-16 md:pt-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div className="lg:col-span-5 order-2 lg:order-1">
                  <p className="type-meta text-[#9E9D95] mb-3 tabular-nums">
                    {medscope.number} · {medscope.category} · {medscope.status}
                  </p>
                  <h3 className="type-project text-[#F5F3EE]">
                    <button
                      type="button"
                      onClick={() => onSelectProject(medscope)}
                      className="text-left hover:text-[#A3AD94] transition-colors"
                    >
                      {medscope.title}
                    </button>
                  </h3>
                  <p className="type-body text-[#9E9D95] mt-4">{medscope.overview}</p>

                  <div className="mt-6 pt-5 border-t border-[#262724] grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <h4 className="type-meta uppercase text-[#9E9D95] mb-2">
                        Conceptual Interface
                      </h4>
                      <ul className="space-y-1.5 text-xs text-[#F5F3EE] leading-relaxed">
                        {medscope.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    {medscope.plannedFeatures && (
                      <div>
                        <h4 className="type-meta uppercase text-[#A3AD94] mb-2">
                          Planned Modules
                        </h4>
                        <ul className="space-y-1.5 text-xs text-[#9E9D95] leading-relaxed">
                          {medscope.plannedFeatures.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <p className="text-xs text-[#9E9D95] mt-5">
                    {medscope.technologies.join(' · ')}
                  </p>

                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => onSelectProject(medscope)}
                      className="editorial-link text-sm font-medium text-[#F5F3EE] hover:text-[#A3AD94]"
                    >
                      <span>Examine Architecture</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                    </button>
                  </div>
                </div>

                <div
                  onClick={() => onSelectProject(medscope)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(medscope);
                    }
                  }}
                  className="lg:col-span-7 order-1 lg:order-2 cursor-pointer"
                >
                  {medscope.brandPlate ? (
                    <figure className="w-full">
                      <div
                        className="w-full aspect-[4/3] border border-[#262724] px-8 py-8 sm:px-14 sm:py-12 flex items-center justify-center overflow-hidden"
                        style={{ backgroundColor: medscope.brandPlate.bgColor }}
                      >
                        <img
                          src={medscope.brandPlate.image}
                          alt={medscope.brandPlate.alt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full max-w-[500px] h-auto max-h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                      <figcaption className="mt-2.5 text-[11px] text-[#9E9D95]">
                        {medscope.brandPlate.caption}
                      </figcaption>
                    </figure>
                  ) : (
                    <ProjectImageFrame project={medscope} aspectClass="aspect-[4/3]" />
                  )}
                </div>
              </div>
            </article>
          </RevealLine>
        </div>
      </div>

      {/* PROJECT 04 — CLEARQUERY (Elevated Graphite Editorial Band #141512) */}
      <div className="bg-[#141512] border-y border-[#262724] section-rhythm">
        <div className="editorial-container">
          <RevealLine>
            <article className="group">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-10 items-end">
                <div className="lg:col-span-7">
                  <p className="type-meta text-[#9E9D95] mb-3 tabular-nums">
                    {clearquery.number} · {clearquery.category} · {clearquery.status}
                  </p>
                  <h3 className="type-project text-[#F5F3EE]">
                    <button
                      type="button"
                      onClick={() => onSelectProject(clearquery)}
                      className="text-left hover:text-[#A3AD94] transition-colors"
                    >
                      {clearquery.title}
                    </button>
                  </h3>
                  <p className="type-intro text-[#9E9D95] mt-2">{clearquery.subtitle}</p>
                </div>
                <div className="lg:col-span-5 lg:text-right">
                  <button
                    type="button"
                    onClick={() => onSelectProject(clearquery)}
                    className="editorial-link editorial-link-persistent text-sm font-medium text-[#F5F3EE] hover:text-[#A3AD94]"
                  >
                    <span>Inspect Workflow</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                  </button>
                </div>
              </div>

              <div
                onClick={() => onSelectProject(clearquery)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(clearquery);
                  }
                }}
                className="cursor-pointer"
              >
                {clearquery.brandPlate ? (
                  <figure className="w-full">
                    <div
                      className="w-full aspect-[16/7] min-h-[220px] border border-[#262724] px-8 py-8 sm:px-14 sm:py-12 flex items-center justify-center overflow-hidden"
                      style={{ backgroundColor: clearquery.brandPlate.bgColor }}
                    >
                      <img
                        src={clearquery.brandPlate.image}
                        alt={clearquery.brandPlate.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full max-w-[540px] h-auto max-h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <figcaption className="mt-2.5 text-[11px] text-[#9E9D95]">
                      {clearquery.brandPlate.caption}
                    </figcaption>
                  </figure>
                ) : (
                  <ProjectImageFrame project={clearquery} aspectClass="aspect-[16/9]" />
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-10 pt-8 border-t border-[#262724]">
                <div className="lg:col-span-5">
                  <p className="type-body text-[#F5F3EE]">{clearquery.overview}</p>
                  <p className="text-xs text-[#9E9D95] mt-4">
                    {clearquery.technologies.join(' · ')}
                  </p>
                </div>
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <h4 className="type-meta uppercase text-[#9E9D95] mb-2">Problem Addressed</h4>
                    <p className="text-sm text-[#9E9D95] leading-relaxed">{clearquery.problem}</p>
                  </div>
                  <div>
                    <h4 className="type-meta uppercase text-[#9E9D95] mb-2">
                      {clearquery.highlightsLabel}
                    </h4>
                    <ul className="space-y-1.5 text-sm text-[#F5F3EE]">
                      {clearquery.highlights.slice(0, 4).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          </RevealLine>
        </div>
      </div>

      {/* PROJECT 05 — ROAD OBJECT DETECTION (Monograph Split Feature) */}
      <div className="section-rhythm">
        <div className="editorial-container">
          <RevealLine>
            <article className="group grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div
                onClick={() => onSelectProject(roadDetection)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(roadDetection);
                  }
                }}
                className="lg:col-span-6 cursor-pointer"
              >
                <ProjectImageFrame project={roadDetection} aspectClass="aspect-[4/3]" />
              </div>

              <div className="lg:col-span-6 lg:pl-4">
                <p className="type-meta text-[#9E9D95] mb-3 tabular-nums">
                  {roadDetection.number} · {roadDetection.category} · {roadDetection.status}
                </p>
                <h3 className="type-project text-[#F5F3EE]">
                  <button
                    type="button"
                    onClick={() => onSelectProject(roadDetection)}
                    className="text-left hover:text-[#A3AD94] transition-colors"
                  >
                    {roadDetection.title}
                  </button>
                </h3>
                <p className="type-intro text-[#9E9D95] mt-2">{roadDetection.subtitle}</p>
                <p className="type-body text-[#F5F3EE] mt-5">{roadDetection.overview}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-7 pt-6 border-t border-[#262724]">
                  <div>
                    <h4 className="type-meta uppercase text-[#9E9D95] mb-2">Detection Classes</h4>
                    <p className="text-sm text-[#F5F3EE]">Cars · Pedestrians · Traffic Signs</p>
                  </div>
                  <div>
                    <h4 className="type-meta uppercase text-[#9E9D95] mb-2">ML Pipeline</h4>
                    <p className="text-sm text-[#9E9D95]">
                      Preprocessing, augmentation, CNN &amp; YOLO evaluation, optimization.
                    </p>
                  </div>
                </div>

                <p className="text-xs text-[#9E9D95] mt-6">
                  {roadDetection.technologies.join(' · ')}
                </p>

                <div className="flex flex-wrap items-center gap-6 mt-7">
                  <button
                    type="button"
                    onClick={() => onSelectProject(roadDetection)}
                    className="editorial-link text-sm font-medium text-[#F5F3EE] hover:text-[#A3AD94]"
                  >
                    <span>Read Technical Summary</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                  </button>
                  {roadDetection.githubUrl && (
                    <a
                      href={roadDetection.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link editorial-link-persistent text-sm font-medium text-[#A3AD94] hover:text-[#F5F3EE]"
                    >
                      <span>GitHub Repository</span>
                      <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          </RevealLine>
        </div>
      </div>
    </section>
  );
}
