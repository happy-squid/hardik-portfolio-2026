import type { ReactNode } from 'react';
import { Reading } from './Layout';

interface CaseStudySectionProps {
  /** Stable id used to wire the heading to the section via aria-labelledby. */
  id: string;
  heading: string;
  /** Optional lead paragraph rendered under the heading at reading width. */
  lead?: ReactNode;
  children: ReactNode;
  className?: string;
  eyebrow?: string;
  prominent?: boolean;
}

/**
 * CaseStudySection is a thin, semantic wrapper for case-study content blocks.
 * It renders an accessible <section> with an <h2>, an optional reading-width
 * lead, and children below. Spacing matches the existing ProjectIntro rhythm so
 * sections stay visually consistent without a heavy design system.
 */
export function CaseStudySection({
  id,
  heading,
  lead,
  children,
  className,
  eyebrow,
  prominent = false,
}: CaseStudySectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={['scroll-mt-6 space-y-8 sm:space-y-10', className ?? ''].join(' ')}
    >
      <Reading>
        {eyebrow && (
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
            {eyebrow}
          </p>
        )}
        <h2
          id={headingId}
          className={
            prominent
              ? 'text-3xl font-semibold tracking-[-0.03em] text-[#111] sm:text-4xl'
              : 'text-xl font-semibold text-[#111] sm:text-2xl'
          }
        >
          {heading}
        </h2>
        {lead && (
          <p className={prominent ? 'mt-5 text-lg leading-relaxed text-neutral-600' : 'mt-4 text-base leading-relaxed text-neutral-600'}>
            {lead}
          </p>
        )}
      </Reading>

      {children}
    </section>
  );
}
