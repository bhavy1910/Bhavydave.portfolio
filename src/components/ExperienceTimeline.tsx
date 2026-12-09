import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { EyebrowReveal, RevealLine, StaggeredHeading, HairlineRule } from './EditorialText';

export function ExperienceTimeline() {
  const currentRole = EXPERIENCES.find((exp) => exp.isCurrent);
  const previousRoles = EXPERIENCES.filter((exp) => !exp.isCurrent);

  return (
    <section id="experience" className="section-rhythm border-b border-[#262724]">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-14 md:mb-20">
          <div className="lg:col-span-5">
            <EyebrowReveal className="type-meta uppercase text-[#9E9D95] mb-4">
              02 · Experience
            </EyebrowReveal>
            <StaggeredHeading
              as="h2"
              className="type-section text-[#F5F3EE]"
              segments={[
                { text: 'Professional ' },
                { text: 'trajectory', italic: true, accent: true },
                { text: '.' },
              ]}
            />
          </div>
          <div className="lg:col-span-7 flex items-end">
            <RevealLine delay={0.1}>
              <p className="type-body text-[#9E9D95] max-w-xl">
                From machine learning research and product prototyping to full-time database intelligence and global beverage market operations.
              </p>
            </RevealLine>
          </div>
        </div>

        {/* Experience Timeline */}
        <div>
          <HairlineRule />
          {currentRole && (
            <RevealLine delay={0.1}>
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 py-8 md:py-10 border-b border-[#262724]">
                <div className="lg:col-span-3">
                  <p className="text-xs font-medium text-[#A3AD94] tabular-nums">
                    {currentRole.period}
                  </p>
                  <p className="text-sm font-semibold text-[#F5F3EE] mt-1.5">
                    {currentRole.company}
                  </p>
                  {currentRole.location && (
                    <p className="text-xs text-[#9E9D95] mt-1">{currentRole.location}</p>
                  )}
                </div>

                <div className="lg:col-span-4">
                  <h3 className="font-serif-editorial text-2xl sm:text-[28px] text-[#F5F3EE] leading-tight">
                    {currentRole.role}
                  </h3>
                  <p className="text-sm text-[#9E9D95] mt-2 leading-relaxed">
                    {currentRole.summary}
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <ul className="space-y-2.5 text-sm text-[#9E9D95] leading-relaxed">
                    {currentRole.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 w-1.5 h-px bg-[#A3AD94] shrink-0 block"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {currentRole.tools && (
                    <p className="text-xs text-[#9E9D95] mt-4">{currentRole.tools.join(' · ')}</p>
                  )}
                </div>
              </article>
            </RevealLine>
          )}
          {previousRoles.map((role, idx) => (
            <RevealLine key={role.id} delay={idx * 0.06}>
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 py-8 md:py-10 border-b border-[#262724]">
                <div className="lg:col-span-3">
                  <p className="text-xs font-medium text-[#9E9D95] tabular-nums">{role.period}</p>
                  <p className="text-sm font-semibold text-[#F5F3EE] mt-1.5">{role.company}</p>
                </div>

                <div className="lg:col-span-4">
                  <h3 className="font-serif-editorial text-2xl sm:text-[28px] text-[#F5F3EE] leading-tight">
                    {role.role}
                  </h3>
                  <p className="text-sm text-[#9E9D95] mt-2 leading-relaxed">{role.summary}</p>
                  {role.link && (
                    <a
                      href={role.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link text-xs font-medium text-[#F5F3EE] hover:text-[#A3AD94] mt-4"
                    >
                      <span>{role.link.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </a>
                  )}
                </div>

                <div className="lg:col-span-5">
                  <ul className="space-y-2.5 text-sm text-[#9E9D95] leading-relaxed">
                    {role.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 w-1.5 h-px bg-[#9E9D95] shrink-0 block"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {role.tools && (
                    <p className="text-xs text-[#9E9D95] mt-4">{role.tools.join(' · ')}</p>
                  )}
                </div>
              </article>
            </RevealLine>
          ))}
        </div>
      </div>
    </section>
  );
}
