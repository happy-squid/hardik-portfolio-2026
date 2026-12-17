import { content } from '../content';

/**
 * Plain-text digest of all four scenarios plus the limitations footer.
 * Always in the DOM so the complete argument survives no-JS interaction,
 * reduced motion, screen readers and print.
 */
export function FallbackDigest() {
  return (
    <details className="group rounded-2xl border border-neutral-300 bg-white p-5 sm:p-6">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-[#111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111]">
        Evidence, scenario summaries and limitations
        <span aria-hidden="true" className="text-xl font-normal text-neutral-500 transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="mt-5 border-t border-neutral-200 pt-5">
        <h3 className="text-sm font-semibold text-[#111]">{content.fallbackDigestIntro}</h3>
        <ol className="mt-3 grid gap-3 text-sm leading-relaxed text-neutral-600 sm:grid-cols-2">
          {content.scenarios.map((scenario) => (
            <li key={scenario.id} className="rounded-xl bg-neutral-50 p-4">
              <span className="font-semibold text-[#111]">{scenario.number}. {scenario.title}</span>
              <span className="mt-1 block">{scenario.summarySentence}</span>
            </li>
          ))}
        </ol>

        <h3 className="mt-6 text-sm font-semibold text-[#111]">What this section does and does not claim</h3>
        <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-neutral-500">
          {content.limitations.map((line) => <li key={line}>{line}</li>)}
          <li>{content.header.validationLine}</li>
          <li>{content.header.scenarioDataNote}</li>
          <li>{content.evidenceLabelText['not-evaluated']}.</li>
        </ul>
      </div>
    </details>
  );
}
