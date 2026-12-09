import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { HERO_CONTENT } from '../data/portfolioData';
import { ProfilePortrait } from './ProfilePortrait';
import { EyebrowReveal, RevealLine, StaggeredHeading, HairlineRule } from './EditorialText';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  return (
    <section
      id="top"
      className="pt-28 md:pt-36 pb-16 md:pb-24 min-h-[90vh] flex items-center border-b border-[#262724]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Masked Editorial Typography & Introduction */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <EyebrowReveal
                immediate
                className="type-meta uppercase text-[#A3AD94] font-medium mb-6 md:mb-8"
              >
                {HERO_CONTENT.identityLabel}
              </EyebrowReveal>

              <StaggeredHeading
                as="h1"
                immediate
                delay={0.08}
                className="type-hero text-[#F5F3EE] max-w-4xl"
                segments={[
                  { text: 'Building at the intersection of ' },
                  { text: 'data', italic: true, accent: true },
                  { text: ', technology and ideas.' },
                ]}
              />

              <RevealLine immediate delay={0.34}>
                <p className="type-intro text-[#9E9D95] max-w-2xl mt-7 md:mt-9">
                  {HERO_CONTENT.introduction}
                </p>
              </RevealLine>

              <RevealLine immediate delay={0.44}>
                <div className="flex flex-wrap items-center gap-6 mt-9 md:mt-11">
                  <a
                    href="#work"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('work');
                    }}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium bg-[#F5F3EE] text-[#0A0B09] hover:bg-[#A3AD94] transition-colors duration-200 whitespace-nowrap"
                  >
                    <span>Explore My Work</span>
                    <ArrowDownRight className="w-4 h-4" strokeWidth={1.75} />
                  </a>

                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('contact');
                    }}
                    className="editorial-link editorial-link-persistent text-sm font-medium text-[#F5F3EE] hover:text-[#A3AD94] py-1.5 whitespace-nowrap"
                  >
                    <span>Get In Touch</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                  </a>
                </div>
              </RevealLine>
            </div>

            {/* Grounded Editorial Metadata Strip */}
            <div className="mt-12 md:mt-16">
              <HairlineRule className="mb-6" />
              <RevealLine immediate delay={0.54}>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {HERO_CONTENT.metaNotes.map((note) => (
                    <p key={note} className="text-[13px] text-[#9E9D95] leading-snug">
                      {note}
                    </p>
                  ))}
                </div>
              </RevealLine>
            </div>
          </div>

          {/* Right Column: Authentic 4:5 Portrait Frame */}
          <div className="lg:col-span-5 lg:pl-6 max-w-md lg:max-w-none w-full mx-auto">
            <ProfilePortrait />
          </div>
        </div>
      </div>
    </section>
  );
}
