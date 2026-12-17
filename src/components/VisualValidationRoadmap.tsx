import { validationRoadmap } from '../data/airportCaseStudySections';

export function VisualValidationRoadmap() {
  return (
    <section id="validation-roadmap" aria-labelledby="validation-roadmap-heading" className="overflow-hidden rounded-[28px] bg-[#111] px-6 py-8 text-white sm:px-10 sm:py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-400">07 · Visual validation roadmap</p>
      <div className="mt-3 grid gap-8 lg:grid-cols-[0.62fr_1.38fr]">
        <div>
          <h2 id="validation-roadmap-heading" className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
            From polished thesis to credible pilot evidence
          </h2>
          <p className="mt-5 text-base leading-relaxed text-neutral-300">
            The next step is not more speculative polish. It is progressively stronger evidence across comprehension, motion, operations and one bounded pilot.
          </p>
          <p className="mt-6 border-t border-neutral-700 pt-5 text-sm leading-relaxed text-neutral-400">
            Reviewed by a Virya designer and college faculty. Not BIAL-approved, deployed, passenger-tested or measured through business outcomes.
          </p>
        </div>

        <ol className="relative border-l border-neutral-700 pl-6 sm:pl-8">
          {validationRoadmap.map((item, index) => (
            <li key={item.phase} className={`relative ${index > 0 ? 'pt-8' : ''} ${index < validationRoadmap.length - 1 ? 'pb-8' : ''}`}>
              <span aria-hidden="true" className="absolute -left-[31px] top-0 flex h-3 w-3 rounded-full bg-[#ef8b7e] ring-4 ring-[#111] sm:-left-[39px]" />
              <div className="grid gap-3 sm:grid-cols-[0.3fr_1fr]">
                <div><p className="text-xs font-semibold text-[#ef8b7e]">{item.phase}</p><h3 className="mt-2 text-lg font-semibold text-white">{item.title}</h3></div>
                <div><p className="text-sm leading-relaxed text-neutral-300">{item.method}</p><p className="mt-3 text-sm leading-relaxed text-neutral-400"><span className="font-semibold text-neutral-200">Decision gate:</span> {item.decision}</p></div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
