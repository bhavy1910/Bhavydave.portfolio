import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { EyebrowReveal, StaggeredHeading, HairlineRule } from './EditorialText';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A0B09] text-[#F5F3EE] pt-16 md:pt-24 pb-10">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 md:pb-20">
          <div className="lg:col-span-7">
            <EyebrowReveal className="type-meta uppercase text-[#9E9D95] mb-4">
              Vadodara, Gujarat · India
            </EyebrowReveal>
            <StaggeredHeading
              as="p"
              className="font-serif-editorial text-4xl sm:text-5xl md:text-6xl leading-[1.02] tracking-[-0.02em] text-[#F5F3EE] max-w-2xl"
              segments={[
                { text: 'Designed and built by ' },
                { text: 'Bhavy Dave', italic: true, accent: true },
                { text: '.' },
              ]}
            />
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between lg:items-end gap-8">
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-[#9E9D95] hover:text-[#F5F3EE]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </a>
              <a
                href={`mailto:${PROFILE.links.email}`}
                className="editorial-link text-[#9E9D95] hover:text-[#F5F3EE]"
              >
                <span>Email</span>
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-[#9E9D95] hover:text-[#F5F3EE]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </a>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border border-[#262724] text-[#F5F3EE] hover:border-[#F5F3EE] hover:bg-[#141512] transition-colors self-start lg:self-end"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <HairlineRule />

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#9E9D95]">
          <p className="tabular-nums">
            &copy; {currentYear} {PROFILE.name}. All rights reserved.
          </p>
          <p>{PROFILE.currentPosition}</p>
        </div>
      </div>
    </footer>
  );
}
