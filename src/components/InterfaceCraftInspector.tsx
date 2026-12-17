import { useState } from 'react';
import { craftLenses } from '../data/airportCaseStudySections';
import { getAssetUrl } from '../lab/service-architecture/assets';
import { ZoomableImage } from './ZoomableImage';

export function InterfaceCraftInspector() {
  const [activeId, setActiveId] = useState(craftLenses[0].id);
  const active = craftLenses.find((lens) => lens.id === activeId) ?? craftLenses[0];

  return (
    <section id="interface-craft" aria-labelledby="interface-craft-heading" className="space-y-8 sm:space-y-10">
      <div className="grid gap-5 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-600">04 · Interface craft inspector</p>
          <h2 id="interface-craft-heading" className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            Craft changes with the passenger’s decision
          </h2>
        </div>
        <p className="max-w-[650px] text-base leading-relaxed text-neutral-600 sm:text-lg lg:justify-self-end">
          Inspect how hierarchy, comparison and continuity shift across three original thesis screens while the visual language remains consistent.
        </p>
      </div>

      <div className="sm:hidden">
        <label htmlFor="interface-craft-select" className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-600">Inspect a craft lens</label>
        <select
          id="interface-craft-select"
          value={active.id}
          onChange={(event) => setActiveId(event.target.value)}
          className="mt-2 min-h-12 w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm font-semibold text-[#111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111]"
        >
          {craftLenses.map((lens) => <option key={lens.id} value={lens.id}>{lens.label} — {lens.title}</option>)}
        </select>
      </div>

      <div role="group" aria-label="Interface craft lens" className="hidden gap-2 sm:grid sm:grid-cols-3">
        {craftLenses.map((lens) => {
          const selected = lens.id === active.id;
          return (
            <button
              key={lens.id}
              type="button"
              aria-pressed={selected}
              aria-controls="interface-craft-detail"
              onClick={() => setActiveId(lens.id)}
              className={`min-h-20 rounded-2xl border p-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111] ${
                selected ? 'border-[#111] bg-[#111] text-white' : 'border-neutral-200 bg-[#f7f7f5] text-[#111] hover:border-neutral-400'
              }`}
            >
              <span className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${selected ? 'text-[#ef8b7e]' : 'text-neutral-600'}`}>{lens.label}</span>
              <span className="mt-2 block text-sm font-semibold leading-snug">{lens.title}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">Selected craft lens: {active.title}.</p>
      <div id="interface-craft-detail" className="grid overflow-hidden rounded-[28px] border border-neutral-200 bg-white lg:grid-cols-[0.82fr_1.18fr]">
        <div className="flex items-center justify-center bg-[#f4f4f1] p-5 sm:p-8">
          <ZoomableImage
            src={getAssetUrl(active.assetId)}
            alt={active.alt}
            className="w-full max-w-[320px]"
            maxHeightClass="max-h-[460px] sm:max-h-[620px]"
          />
        </div>
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-600">Original thesis screen</p>
            <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">{active.title}</h3>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">{active.claim}</p>
          </div>
          <ol className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
            {active.details.map((detail, index) => (
              <li key={detail.title} className="grid gap-3 py-5 sm:grid-cols-[32px_1fr]">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#111] text-[11px] font-semibold text-white">{index + 1}</span>
                <div>
                  <h4 className="text-sm font-semibold">{detail.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-neutral-600">{detail.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
