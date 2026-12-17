import { useState } from 'react';
import { canonicalJourneyBranches, type JourneyBranchId } from '../data/airportJourney';
import { getAssetUrl } from '../lab/service-architecture/assets';
import { ZoomableImage } from './ZoomableImage';

const KIND_STYLES = {
  screen: 'bg-neutral-100 text-neutral-600',
  parallel: 'bg-[#fff1db] text-[#76531e]',
  gap: 'bg-[#f7deda] text-[#7a352d]',
} as const;

export function CanonicalGenUIJourney() {
  const initialBranch = canonicalJourneyBranches.find((branch) => branch.id === 'mobility') ?? canonicalJourneyBranches[0];
  const initialState = initialBranch.states.find((state) => state.featuredHere) ?? initialBranch.states[0];
  const [activeBranchId, setActiveBranchId] = useState<JourneyBranchId>(initialBranch.id);
  const [activeStateId, setActiveStateId] = useState(initialState.id);
  const activeBranch = canonicalJourneyBranches.find((branch) => branch.id === activeBranchId) ?? initialBranch;
  const activeState = activeBranch.states.find((state) => state.id === activeStateId) ?? activeBranch.states[0];

  function selectBranch(branchId: JourneyBranchId) {
    const branch = canonicalJourneyBranches.find((item) => item.id === branchId)!;
    setActiveBranchId(branchId);
    setActiveStateId((branch.states.find((state) => state.featuredHere) ?? branch.states[0]).id);
  }

  return (
    <section id="canonical-genui-journey" aria-labelledby="canonical-genui-journey-heading" className="space-y-8 scroll-mt-6">
      <div className="grid gap-5 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-600">03 · Canonical GenUI journey</p>
          <h2 id="canonical-genui-journey-heading" className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            One flight context opens four purposeful paths
          </h2>
        </div>
        <p className="max-w-[650px] text-base leading-relaxed text-neutral-600 sm:text-lg lg:justify-self-end">
          Flight entry and confirmation establish a shared context. From there, GenUI adapts to what the passenger needs next—without turning each service into a separate product.
        </p>
      </div>
      <p className="text-xs leading-relaxed text-neutral-600">
        Portfolio synthesis of original thesis screens and flows. The complete screen evidence appears in Final Service Architecture; this view focuses on branch logic and expands only previously unseen continuity states.
      </p>

      <p className="sr-only" aria-live="polite">
        Selected branch: {activeBranch.label}. Selected state: {activeState.title}.
      </p>
      <div id="canonical-journey-branch-detail" className="space-y-5">
        <div className="grid gap-5 border-b border-neutral-200 pb-5 lg:grid-cols-[0.58fr_0.82fr_0.6fr] lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">Selected branch</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em]">{activeBranch.label}</h3>
          </div>
          <p className="max-w-[700px] text-sm leading-relaxed text-neutral-600">{activeBranch.claim}</p>
          <div className="lg:justify-self-end">
            <label htmlFor="canonical-journey-branch-select" className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-600">
              Inspect another path
            </label>
            <select
              id="canonical-journey-branch-select"
              value={activeBranchId}
              onChange={(event) => selectBranch(event.target.value as JourneyBranchId)}
              className="mt-2 min-h-12 w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm font-semibold text-[#111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111] lg:min-w-[210px]"
            >
              {canonicalJourneyBranches.map((branch) => (
                <option key={branch.id} value={branch.id}>{branch.number} · {branch.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
          <div className="sm:hidden">
            <label htmlFor="canonical-journey-state-select" className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-600">
              Inspect a state
            </label>
            <select
              id="canonical-journey-state-select"
              value={activeState.id}
              onChange={(event) => setActiveStateId(event.target.value)}
              className="mt-2 min-h-12 w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm font-semibold text-[#111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111]"
            >
              {activeBranch.states.map((state) => (
                <option key={state.id} value={state.id}>{state.title}{state.kind === 'gap' ? ' · documented gap' : ''}</option>
              ))}
            </select>
          </div>
          <ol className="hidden content-start gap-2 self-start sm:grid sm:grid-cols-2 lg:grid-cols-1" aria-label={`${activeBranch.label} states`}>
            {activeBranch.states.map((state, index) => {
              const selected = state.id === activeState.id;
              return (
                <li key={state.id}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    aria-controls="canonical-journey-state-detail"
                    onClick={() => setActiveStateId(state.id)}
                    className={`flex min-h-20 w-full items-start gap-3 rounded-2xl border p-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111] ${
                      selected ? 'border-[#111] bg-[#111] text-white' : 'border-neutral-200 bg-white text-[#111]'
                    }`}
                  >
                    <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${selected ? 'bg-white text-[#111]' : 'bg-neutral-100 text-neutral-600'}`}>
                      {index + 1}
                    </span>
                    <span>
                      {state.kind !== 'screen' && (
                        <span className={`block text-[11px] font-semibold uppercase tracking-[0.12em] ${selected ? 'text-neutral-400' : 'text-neutral-500'}`}>
                          {state.label}
                        </span>
                      )}
                      <span className={`${state.kind !== 'screen' ? 'mt-1' : 'mt-0.5'} block text-sm font-semibold leading-snug`}>{state.title}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <article id="canonical-journey-state-detail" className="overflow-hidden rounded-[24px] border border-neutral-200 bg-white">
            {activeState.assetId && activeState.alt && activeState.featuredHere ? (
              <div className="grid min-h-[520px] md:grid-cols-[1fr_300px] lg:grid-cols-[1fr_340px]">
                <div className="flex flex-col justify-between p-6 sm:p-8">
                  <div>
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${KIND_STYLES[activeState.kind]}`}>
                      {activeState.kind === 'screen' ? 'Original thesis screen' : activeState.label}
                    </span>
                    <h4 className="mt-5 text-2xl font-semibold tracking-[-0.02em]">{activeState.title}</h4>
                    <p className="mt-4 text-base leading-relaxed text-neutral-700">{activeState.explanation}</p>
                  </div>
                  <div className="mt-8 border-t border-neutral-200 pt-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">Why this state matters</p>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">{activeState.designReason}</p>
                  </div>
                </div>
                <div className="flex items-center justify-center border-t border-neutral-200 bg-[#f4f4f1] p-4 md:border-l md:border-t-0 sm:p-6">
                  <ZoomableImage
                    src={getAssetUrl(activeState.assetId)}
                    alt={activeState.alt}
                    className="w-full max-w-[300px]"
                    maxHeightClass="max-h-[420px] sm:max-h-[560px]"
                  />
                </div>
              </div>
            ) : activeState.assetId ? (
              <div className="flex min-h-[320px] flex-col justify-between p-6 sm:p-8 lg:p-10">
                <div>
                  <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${KIND_STYLES[activeState.kind]}`}>
                    {activeState.kind === 'screen' ? 'Original thesis screen · evidence above' : `${activeState.label} · evidence above`}
                  </span>
                  <h4 className="mt-6 max-w-[620px] text-3xl font-semibold tracking-[-0.03em]">{activeState.title}</h4>
                  <p className="mt-5 max-w-[680px] text-base leading-relaxed text-neutral-700">{activeState.explanation}</p>
                </div>
                <div className="mt-10 border-t border-neutral-200 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-600">Why this state matters</p>
                  <p className="mt-2 max-w-[680px] text-sm leading-relaxed text-neutral-600">{activeState.designReason}</p>
                  <p className="mt-3 text-xs leading-relaxed text-neutral-500">Its image is not repeated here; inspect it in Final Service Architecture above.</p>
                </div>
              </div>
            ) : (
              <div className="flex min-h-[420px] flex-col justify-between bg-[#111] p-6 text-white sm:p-8 lg:p-10">
                <div>
                  <span className="inline-flex rounded-full bg-[#f7deda] px-2.5 py-1 text-[11px] font-semibold text-[#7a352d]">
                    {activeState.label}
                  </span>
                  <h4 className="mt-6 max-w-[620px] text-3xl font-semibold tracking-[-0.03em] text-white">{activeState.title}</h4>
                  <p className="mt-5 max-w-[680px] text-base leading-relaxed text-neutral-300">{activeState.explanation}</p>
                </div>
                <div className="mt-10 border-t border-neutral-700 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-400">Why the gap stays visible</p>
                  <p className="mt-2 max-w-[680px] text-sm leading-relaxed text-neutral-300">{activeState.designReason}</p>
                </div>
              </div>
            )}
          </article>
        </div>

        <p className="rounded-2xl bg-[#f4f4f1] px-5 py-4 text-sm leading-relaxed text-neutral-600">
          <span className="font-semibold text-[#111]">Branch boundary. </span>
          {activeBranch.boundary}
        </p>
      </div>
    </section>
  );
}
