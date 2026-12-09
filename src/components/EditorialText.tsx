import { ReactNode } from 'react';
import { motion } from 'motion/react';

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export interface TextSegment {
  text: string;
  italic?: boolean;
  accent?: boolean;
}

interface StaggeredHeadingProps {
  as?: 'h1' | 'h2' | 'h3' | 'p';
  segments: TextSegment[];
  className?: string;
  immediate?: boolean;
  delay?: number;
}

/**
 * Splits editorial headlines into masked word spans that glide cleanly up from
 * an invisible baseline—giving a refined, publication-grade typographic reveal
 * while keeping the accessible full string intact on the heading element.
 */
export function StaggeredHeading({
  as = 'h2',
  segments,
  className = '',
  immediate = false,
  delay = 0,
}: StaggeredHeadingProps) {
  const fullText = segments.map((s) => s.text).join('');
  const Tag = as;

  interface Token {
    word: string;
    italic?: boolean;
    accent?: boolean;
    spaceAfter: boolean;
  }

  const tokens: Token[] = [];
  segments.forEach((seg) => {
    const parts = seg.text.split(/(\s+)/);
    parts.forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        if (tokens.length > 0) {
          tokens[tokens.length - 1].spaceAfter = true;
        }
      } else {
        tokens.push({
          word: part,
          italic: seg.italic,
          accent: seg.accent,
          spaceAfter: false,
        });
      }
    });
  });

  // Group tokens that have no space between them (e.g. "data" + ",") into
  // unbreakable typographic clusters so punctuation never orphans onto a new line.
  const groups: Token[][] = [];
  tokens.forEach((token, idx) => {
    if (idx === 0 || tokens[idx - 1].spaceAfter) {
      groups.push([token]);
    } else {
      groups[groups.length - 1].push(token);
    }
  });

  const motionProps = immediate
    ? {
        initial: 'hidden',
        animate: 'visible',
      }
    : {
        initial: 'hidden',
        whileInView: 'visible',
        viewport: { once: true, margin: '-70px' },
      };

  let runningIndex = 0;

  return (
    <Tag aria-label={fullText} className={className}>
      <motion.span aria-hidden="true" {...motionProps} className="inline">
        {groups.map((group, gIdx) => {
          const hasSpaceAfter = group[group.length - 1].spaceAfter;
          return (
            <span key={`grp-${gIdx}`} className="inline">
              <span className="inline-block whitespace-nowrap">
                {group.map((token, tIdx) => {
                  const tokenIdx = runningIndex++;
                  const nextIsPunct =
                    tIdx < group.length - 1 && /^[,.;:!?]/.test(group[tIdx + 1].word);
                  return (
                    <span
                      key={`${token.word}-${tokenIdx}`}
                      className={`inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em] ${
                        token.italic && nextIsPunct ? 'pr-[0.04em]' : ''
                      }`}
                    >
                      <motion.span
                        variants={{
                          hidden: { y: '108%', opacity: 0 },
                          visible: {
                            y: '0%',
                            opacity: 1,
                            transition: {
                              duration: 0.72,
                              delay: delay + tokenIdx * 0.036,
                              ease: EDITORIAL_EASE,
                            },
                          },
                        }}
                        className={`inline-block will-change-transform ${
                          token.italic ? 'italic' : ''
                        } ${token.accent ? 'text-[#A3AD94]' : ''}`}
                      >
                        {token.word}
                      </motion.span>
                    </span>
                  );
                })}
              </span>
              {hasSpaceAfter ? ' ' : ''}
            </span>
          );
        })}
      </motion.span>
    </Tag>
  );
}

interface RevealLineProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function RevealLine({
  children,
  className = '',
  delay = 0,
  immediate = false,
}: RevealLineProps) {
  const animProps = immediate
    ? { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 } }
    : {
        initial: { opacity: 0, y: 14 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-60px' },
      };

  return (
    <motion.div
      {...animProps}
      transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface EyebrowRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function EyebrowReveal({
  children,
  className = '',
  delay = 0,
  immediate = false,
}: EyebrowRevealProps) {
  const animProps = immediate
    ? {
        initial: { opacity: 0, letterSpacing: '0.14em' },
        animate: { opacity: 1, letterSpacing: '0.06em' },
      }
    : {
        initial: { opacity: 0, letterSpacing: '0.14em' },
        whileInView: { opacity: 1, letterSpacing: '0.06em' },
        viewport: { once: true, margin: '-60px' },
      };

  return (
    <motion.p
      {...animProps}
      transition={{ duration: 0.7, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.p>
  );
}

export function HairlineRule({ className = '' }: { className?: string }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
      className={`h-px w-full bg-[#262724] origin-left ${className}`}
    />
  );
}
