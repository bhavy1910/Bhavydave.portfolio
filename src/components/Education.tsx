import { PROFILE } from '../data/portfolioData';
import { EyebrowReveal, RevealLine, StaggeredHeading } from './EditorialText';

export function Education() {
  return (
    <section aria-labelledby="education-heading" className="py-16 md:py-24 border-b border-[#262724]">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-baseline">
          <div className="lg:col-span-5">
            <EyebrowReveal className="type-meta uppercase text-[#9E9D95] mb-3">
              05 · Education
            </EyebrowReveal>
            <StaggeredHeading
              as="h2"
              className="font-serif-editorial text-3xl sm:text-4xl text-[#F5F3EE]"
              segments={[
                { text: 'Academic ' },
                { text: 'foundation', italic: true, accent: true },
                { text: '.' },
              ]}
            />
          </div>

          <RevealLine
            delay={0.1}
            className="lg:col-span-7 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 pt-2 border-t lg:border-t-0 border-[#262724]"
          >
            <div>
              <h3 id="education-heading" className="text-lg font-semibold text-[#F5F3EE]">
                {PROFILE.education.degree}
              </h3>
              <p className="text-sm text-[#9E9D95] mt-1">{PROFILE.education.institution}</p>
            </div>
            <p className="text-sm font-medium text-[#A3AD94] tabular-nums shrink-0">
              {PROFILE.education.years}
            </p>
          </RevealLine>
        </div>
      </div>
    </section>
  );
}
