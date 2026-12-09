import { useState } from 'react';
import { ArrowUpRight, Copy, Check, Download } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { EyebrowReveal, RevealLine, StaggeredHeading } from './EditorialText';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.links.email}`;
    }
  };

  return (
    <section id="contact" className="section-rhythm border-b border-[#262724]">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-6">
            <EyebrowReveal className="type-meta uppercase text-[#9E9D95] mb-4">
              06 · Contact
            </EyebrowReveal>
            <StaggeredHeading
              as="h2"
              className="type-section text-[#F5F3EE] max-w-xl"
              segments={[
                { text: 'Have something ' },
                { text: 'interesting', italic: true, accent: true },
                { text: ' in mind?' },
              ]}
            />
            <RevealLine delay={0.14}>
              <p className="type-intro text-[#9E9D95] max-w-lg mt-6">
                Whether it&apos;s a product idea, a technology project or an opportunity to collaborate, feel free to reach out.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${PROFILE.links.email}`}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium bg-[#F5F3EE] text-[#0A0B09] hover:bg-[#A3AD94] transition-colors"
                >
                  <span>Email Bhavy</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium border border-[#262724] text-[#F5F3EE] hover:border-[#F5F3EE] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#A3AD94]" strokeWidth={1.75} />
                      <span>Copied {PROFILE.links.email}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#9E9D95]" strokeWidth={1.75} />
                      <span>{PROFILE.links.email}</span>
                    </>
                  )}
                </button>
              </div>
            </RevealLine>
          </div>

          {/* Structured Directory of Channels */}
          <RevealLine delay={0.16} className="lg:col-span-6 lg:pl-8">
            <div className="border-t border-[#262724]">
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-5 border-b border-[#262724] hover:border-[#F5F3EE] transition-colors"
              >
                <div>
                  <p className="type-meta uppercase text-[#9E9D95]">LinkedIn</p>
                  <p className="text-base font-medium text-[#F5F3EE] mt-1">
                    linkedin.com/in/bhavy-dave-4b5071239
                  </p>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[#9E9D95] group-hover:text-[#F5F3EE] transition-colors shrink-0"
                  strokeWidth={1.75}
                />
              </a>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-5 border-b border-[#262724] hover:border-[#F5F3EE] transition-colors"
              >
                <div>
                  <p className="type-meta uppercase text-[#9E9D95]">GitHub</p>
                  <p className="text-base font-medium text-[#F5F3EE] mt-1">github.com/bhavy1910</p>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[#9E9D95] group-hover:text-[#F5F3EE] transition-colors shrink-0"
                  strokeWidth={1.75}
                />
              </a>

              <a
                href={PROFILE.links.resume}
                download="Bhavy_Dave_CV.pdf"
                className="group flex items-center justify-between gap-4 py-5 border-b border-[#262724] hover:border-[#F5F3EE] transition-colors"
              >
                <div>
                  <p className="type-meta uppercase text-[#9E9D95]">Curriculum Vitae</p>
                  <p className="text-base font-medium text-[#F5F3EE] mt-1">
                    Download Resume (PDF)
                  </p>
                </div>
                <Download
                  className="w-4 h-4 text-[#A3AD94] group-hover:text-[#F5F3EE] transition-colors shrink-0"
                  strokeWidth={1.75}
                />
              </a>
            </div>
          </RevealLine>
        </div>
      </div>
    </section>
  );
}
