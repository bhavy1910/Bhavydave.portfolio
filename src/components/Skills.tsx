import { SKILL_GROUPS } from '../data/portfolioData';
import { EyebrowReveal, RevealLine, StaggeredHeading } from './EditorialText';

export function Skills() {
  return (
    <section id="skills" className="section-rhythm border-b border-[#262724]">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-14 md:mb-20">
          <div className="lg:col-span-5">
            <EyebrowReveal className="type-meta uppercase text-[#9E9D95] mb-4">
              04 · Capabilities
            </EyebrowReveal>
            <StaggeredHeading
              as="h2"
              className="type-section text-[#F5F3EE]"
              segments={[
                { text: 'Technical ' },
                { text: 'disciplines', italic: true, accent: true },
                { text: '.' },
              ]}
            />
          </div>
          <div className="lg:col-span-7 flex items-end">
            <RevealLine delay={0.1}>
              <p className="type-body text-[#9E9D95] max-w-xl">
                Organized across data operations, commercial intelligence tooling, web engineering, and applied machine learning.
              </p>
            </RevealLine>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#262724]">
          {SKILL_GROUPS.map((group, idx) => (
            <RevealLine
              key={group.id}
              delay={idx * 0.06}
              className="p-6 sm:p-8 border-r border-b border-[#262724] bg-[#0E0F0D]"
            >
              <p className="type-meta text-[#A3AD94] tabular-nums mb-3">{group.index}</p>
              <h3 className="text-sm font-semibold uppercase tracking-[0.06em] text-[#F5F3EE] mb-6 pb-4 border-b border-[#262724]">
                {group.title}
              </h3>
              <ul className="space-y-2.5 text-[15px] text-[#F5F3EE]">
                {group.items.map((item) => (
                  <li key={item} className="leading-snug text-[#DCDAD2]">
                    {item}
                  </li>
                ))}
              </ul>
            </RevealLine>
          ))}
        </div>
      </div>
    </section>
  );
}
