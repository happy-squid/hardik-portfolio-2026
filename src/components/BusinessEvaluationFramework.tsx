import { businessEvaluation } from '../data/airportCaseStudySections';
import { ZoomableImage } from './ZoomableImage';

function EvidenceArtifact({ artifact }: { artifact: NonNullable<(typeof businessEvaluation)[number]['artifact']> }) {
  return (
    <section aria-label={`${artifact.title} evidence`} className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
      <div className="p-4 sm:p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-neutral-600">{artifact.sourceLabel}</p>
        <h4 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-[#111]">{artifact.title}</h4>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600">{artifact.caption}</p>
      </div>
      <ZoomableImage
        src={artifact.src}
        alt={artifact.alt}
        className="border-t border-neutral-200 p-3 sm:p-4"
        maxHeightClass="max-h-[620px]"
        zoomHint="Open full evidence image"
      />
    </section>
  );
}

export function BusinessEvaluationFramework() {
  return (
    <section id="business-evaluation" aria-labelledby="business-evaluation-heading" className="space-y-8 sm:space-y-10">
      <div className="grid gap-5 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-600">04 · Business evaluation framework</p>
          <h2 id="business-evaluation-heading" className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            A framework for deciding whether the service deserves a pilot
          </h2>
        </div>
        <p className="max-w-[650px] text-base leading-relaxed text-neutral-600 sm:text-lg lg:justify-self-end">
          The thesis proposes value; it does not claim measured outcomes. These hypotheses connect passenger benefit, operational feasibility and commercial relevance to evidence a real pilot would need.
        </p>
      </div>

      <div className="space-y-2 md:hidden">
        {businessEvaluation.map((item, index) => (
          <details key={item.lens} open={index === 0} className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 p-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#111]">
              <span><span className="text-xs font-semibold text-neutral-500">0{index + 1}</span><span className="ml-3 text-base font-semibold">{item.lens}</span></span>
              <span aria-hidden="true" className="text-xl text-neutral-500 transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="space-y-5 border-t border-neutral-200 bg-[#f7f7f5] p-5">
              <div><p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-neutral-600">Hypothesis</p><p className="mt-2 text-sm leading-relaxed text-neutral-700">{item.hypothesis}</p></div>
              <div><p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-neutral-600">Signals to measure</p><p className="mt-2 text-sm leading-relaxed text-neutral-600">{item.signals}</p></div>
              <div><p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-neutral-600">Guardrail</p><p className="mt-2 text-sm leading-relaxed text-neutral-600">{item.guardrail}</p></div>
              {item.artifact && <EvidenceArtifact artifact={item.artifact} />}
            </div>
          </details>
        ))}
      </div>

      <div className="hidden overflow-hidden rounded-[24px] border border-neutral-200 bg-white md:block">
        {businessEvaluation.map((item, index) => (
          <article key={item.lens} className={`grid gap-5 p-5 sm:p-7 lg:grid-cols-[0.36fr_1fr] ${index > 0 ? 'border-t border-neutral-200' : ''}`}>
            <div>
              <span className="text-xs font-semibold text-neutral-500">0{index + 1}</span>
              <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em]">{item.lens}</h3>
            </div>
            <div className="space-y-5">
              <div className="grid gap-5 md:grid-cols-3">
                <div><p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-neutral-600">Hypothesis</p><p className="mt-2 text-sm leading-relaxed text-neutral-700">{item.hypothesis}</p></div>
                <div><p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-neutral-600">Signals to measure</p><p className="mt-2 text-sm leading-relaxed text-neutral-600">{item.signals}</p></div>
                <div><p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-neutral-600">Guardrail</p><p className="mt-2 text-sm leading-relaxed text-neutral-600">{item.guardrail}</p></div>
              </div>
              {item.artifact && <EvidenceArtifact artifact={item.artifact} />}
            </div>
          </article>
        ))}
      </div>

      <p className="rounded-2xl bg-[#fff1db] px-5 py-4 text-sm leading-relaxed text-[#5f461e]">
        <span className="font-semibold">Evaluation boundary.</span> No conversion lift, revenue impact, queue reduction or operational saving was measured during the thesis.
      </p>
    </section>
  );
}
