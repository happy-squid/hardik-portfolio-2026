import type { TextSection } from '../data/airport';

const VALIDATION_QUESTIONS = [
  'Can passengers notice the right action while moving?',
  'Do they trust assistance when context is incomplete?',
  'Which touchpoint do they choose under time pressure?',
] as const;

/**
 * TestingNextSection keeps the project honest: a text-only, reading-width note
 * that this was a thesis prototype, not a deployed airport system, and what a
 * real pilot would test next.
 */
export function TestingNextSection({ data }: { data: TextSection }) {
  return (
    <section id="testing-next" aria-labelledby="testing-next-heading" className="rounded-[28px] bg-[#111] px-6 py-8 text-white sm:px-10 sm:py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-400">07 · Validation boundary</p>
      <div className="mt-3 grid gap-6 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
        <h2 id="testing-next-heading" className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">{data.heading}</h2>
        <div>
          <p className="text-base leading-relaxed text-neutral-300 sm:text-lg">{data.body}</p>
          <ul className="mt-6 grid gap-2 sm:grid-cols-3">
            {VALIDATION_QUESTIONS.map((question) => (
              <li key={question} className="rounded-xl border border-neutral-700 bg-neutral-900 p-4 text-sm leading-relaxed text-neutral-200">
                {question}
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-4 border-t border-neutral-700 pt-5 sm:grid-cols-2">
            <p className="text-sm leading-relaxed text-neutral-400">
              <span className="font-semibold text-neutral-200">Assumed inputs:</span> flight and gate data, indoor positioning, venue availability, and staff or fleet dispatch.
            </p>
            <p className="text-sm leading-relaxed text-neutral-400">
              <span className="font-semibold text-neutral-200">Still unvalidated:</span> service completion, boarding verification, and kiosk-to-fleet synchronisation.
            </p>
          </div>
          <p className="mt-5 border-t border-neutral-700 pt-4 text-sm leading-relaxed text-neutral-400">
            Reviewed by a Virya designer and college faculty. Not BIAL-approved, deployed, passenger-tested or measured through business outcomes.
          </p>
        </div>
      </div>
    </section>
  );
}
