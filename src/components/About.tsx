import { ABOUT_CONTENT } from '../data/portfolioData';
import { EyebrowReveal, RevealLine, StaggeredHeading, HairlineRule } from './EditorialText';

export function About() {
  return (
    <section id="about" className="section-rhythm border-b border-[#262724]">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Label & Heading */}
          <div className="lg:col-span-5">
            <EyebrowReveal className="type-meta uppercase text-[#9E9D95] mb-4">
              01 · About
            </EyebrowReveal>
            <StaggeredHeading
              as="h2"
              className="type-about text-[#F5F3EE]"
              segments={[
                { text: 'A little about ' },
                { text: 'what I do', italic: true, accent: true },
                { text: '.' },
              ]}
            />
          </div>

          {/* Right Narrative & Focus Areas */}
          <div className="lg:col-span-7">
            <RevealLine delay={0.08}>
              <p className="type-intro text-[#F5F3EE] font-medium mb-6">{ABOUT_CONTENT.lead}</p>
            </RevealLine>

            <div className="space-y-5 type-body text-[#9E9D95] max-w-2xl">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <RevealLine key={paragraph} delay={0.14 + idx * 0.06}>
                  <p>{paragraph}</p>
                </RevealLine>
              ))}
            </div>

            <div className="mt-12">
              <HairlineRule className="mb-8" />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                {ABOUT_CONTENT.pillars.map((pillar, idx) => (
                  <RevealLine key={pillar.label} delay={0.22 + idx * 0.06}>
                    <div>
                      <h3 className="text-sm font-semibold text-[#F5F3EE] mb-2">{pillar.label}</h3>
                      <p className="text-[13px] text-[#9E9D95] leading-relaxed">{pillar.detail}</p>
                    </div>
                  </RevealLine>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
