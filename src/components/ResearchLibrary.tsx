import { useState } from 'react';
import { researchLibrary, type ResearchArtifact } from '../data/airportCaseStudySections';
import { ZoomableImage } from './ZoomableImage';

function ArrowIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {direction === 'left' ? <path d="M15 5 8 12l7 7" /> : <path d="m9 5 7 7-7 7" />}
    </svg>
  );
}

function ResearchArtifactPresentation({ artifacts, recordTitle }: { artifacts: ResearchArtifact[]; recordTitle: string }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeArtifact = artifacts[activeIndex];
  const hasMultipleArtifacts = artifacts.length > 1;

  return (
    <section
      aria-label={`${recordTitle} ${hasMultipleArtifacts ? 'artifact carousel' : 'artifact'}`}
      className="overflow-hidden rounded-2xl border border-neutral-200 bg-white lg:col-span-3"
    >
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6">
        <div className="max-w-[720px]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">{activeArtifact.sourceLabel}</p>
          <h4 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-[#111] sm:text-xl">{activeArtifact.title}</h4>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">{activeArtifact.caption}</p>
        </div>
        {hasMultipleArtifacts && (
          <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end">
            <p className="text-xs tabular-nums text-neutral-500" aria-live="polite">
              {String(activeIndex + 1).padStart(2, '0')} / {String(artifacts.length).padStart(2, '0')}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveIndex((index) => Math.max(0, index - 1))}
                disabled={activeIndex === 0}
                aria-label={`Previous ${recordTitle} artifact`}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 text-[#111] transition-colors hover:border-[#111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111] disabled:pointer-events-none disabled:opacity-35"
              >
                <ArrowIcon direction="left" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((index) => Math.min(artifacts.length - 1, index + 1))}
                disabled={activeIndex === artifacts.length - 1}
                aria-label={`Next ${recordTitle} artifact`}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 text-[#111] transition-colors hover:border-[#111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111] disabled:pointer-events-none disabled:opacity-35"
              >
                <ArrowIcon direction="right" />
              </button>
            </div>
          </div>
        )}
      </div>
      <ZoomableImage
        src={activeArtifact.src}
        alt={activeArtifact.alt}
        className="border-t border-neutral-200 p-3 sm:p-5"
        maxHeightClass="max-h-[640px]"
        zoomHint="Open full image"
      />
    </section>
  );
}

export function ResearchLibrary() {
  return (
    <section id="research-library" aria-labelledby="research-library-heading" className="space-y-8 sm:space-y-10">
      <div className="grid gap-5 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-600">06 · Expandable research synthesis</p>
          <h2 id="research-library-heading" className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            Research logic stays available without overstating the evidence
          </h2>
        </div>
        <p className="max-w-[650px] text-base leading-relaxed text-neutral-600 sm:text-lg lg:justify-self-end">
          Each record follows the same chain: what informed the work, what changed, and what the evidence cannot prove. Source artifacts remain preserved in the repository until their provenance is cleared for publication.
        </p>
      </div>

      <div className="divide-y divide-neutral-200 overflow-hidden rounded-[24px] border border-neutral-200 bg-white">
        {researchLibrary.map((item, index) => (
          <details key={item.title} className="group" open={index === 0}>
            <summary className="flex min-h-20 cursor-pointer list-none items-center justify-between gap-5 px-5 py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#111] sm:px-7">
              <span className="flex items-center gap-4"><span className="text-xs font-semibold text-neutral-500">0{index + 1}</span><span className="text-base font-semibold">{item.title}</span></span>
              <span aria-hidden="true" className="text-xl text-neutral-500 transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="grid gap-5 border-t border-neutral-200 bg-[#f7f7f5] px-5 py-6 sm:px-7 lg:grid-cols-3">
              <div><p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-neutral-600">Evidence</p><p className="mt-2 text-sm leading-relaxed text-neutral-700">{item.evidence}</p></div>
              <div><p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-neutral-600">What changed</p><p className="mt-2 text-sm leading-relaxed text-neutral-700">{item.decision}</p></div>
              <div><p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-neutral-600">Limitation</p><p className="mt-2 text-sm leading-relaxed text-neutral-600">{item.limitation}</p></div>
              {item.artifacts && <ResearchArtifactPresentation artifacts={item.artifacts} recordTitle={item.title} />}
              <p className="text-xs leading-relaxed text-neutral-500 lg:col-span-3"><span className="font-semibold text-neutral-700">Source set:</span> {item.sources}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
