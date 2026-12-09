import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

export function ProfilePortrait() {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className="w-full"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden flex items-end justify-center">
        {/* Subtle studio rim backlight so dark suit separates cleanly from #0A0B09 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 50% 44%, rgba(163, 173, 148, 0.11) 0%, rgba(30, 32, 27, 0.42) 52%, rgba(10, 11, 9, 0) 100%)',
          }}
        />

        {/* Cutout Portrait integrated directly on the dark canvas */}
        <img
          src="/assets/aistudio/bhavy_cutout.png"
          alt="Bhavy Dave"
          referrerPolicy="no-referrer"
          className="relative z-10 w-[94%] max-w-[420px] h-auto max-h-full object-contain object-bottom select-none"
        />

        {/* Seamless bottom dissolve into page baseline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 z-20 bg-gradient-to-t from-[#0A0B09] via-[#0A0B09]/45 to-transparent"
        />
      </div>

      <figcaption className="flex items-center justify-between gap-4 pt-3.5 border-t border-[#262724] text-[11px] text-[#9E9D95] tracking-[0.04em]">
        <span>{PROFILE.location}</span>
        <span className="text-[#A3AD94]">Bhavy Dave</span>
      </figcaption>
    </motion.figure>
  );
}
