import type { DesignDecisionsSection } from '../data/airport';
import { CaseStudySection } from './CaseStudySection';

/**
 * DesignDecisionCards shows design judgement as compact decision cards
 * (why → decision → tradeoff). Two columns on desktop, stacked on mobile.
 * Kept short on purpose so it reads as reasoning, not an essay.
 */
export function DesignDecisionCards({ data }: { data: DesignDecisionsSection }) {
  return (
    <CaseStudySection id="design-decisions" eyebrow="06 · Product judgement" heading={data.heading} prominent>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {data.decisions.map((decision, index) => (
          <article
            key={decision.title}
            className="relative overflow-hidden rounded-[24px] border border-neutral-200 bg-white p-6 sm:p-8"
          >
            <span aria-hidden="true" className="absolute right-5 top-3 text-6xl font-semibold tracking-[-0.06em] text-neutral-100">
              0{index + 1}
            </span>
            <h3 className="relative max-w-[300px] text-xl font-semibold tracking-[-0.02em] text-[#111]">
              {decision.title}
            </h3>
            <p className="relative mt-6 text-sm leading-relaxed text-neutral-600">
              <span className="font-semibold text-[#111]">Why. </span>
              {decision.why}
            </p>
            <p className="relative mt-3 text-sm leading-relaxed text-neutral-600">
              <span className="font-semibold text-[#111]">Decision. </span>
              {decision.decision}
            </p>
            <p className="relative mt-3 border-t border-neutral-200 pt-3 text-sm leading-relaxed text-neutral-600">
              <span className="font-semibold text-[#111]">Tradeoff. </span>
              {decision.tradeoff}
            </p>
          </article>
        ))}
      </div>
    </CaseStudySection>
  );
}
