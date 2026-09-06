import { useState } from 'react';
import { dependencyLayers } from '../data/airportCaseStudySections';

export function SystemDependenciesSection() {
  const [activeId, setActiveId] = useState('assumed');
  const active = dependencyLayers.find((layer) => layer.id === activeId) ?? dependencyLayers[1];

  return (
    <section id="system-dependencies" aria-labelledby="system-dependencies-heading" className="space-y-8 sm:space-y-10">
      <div className="grid gap-5 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-600">05 · Assumptions and system dependencies</p>
          <h2 id="system-dependencies-heading" className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            The interface is designed; the operating system around it is not
          </h2>
        </div>
        <p className="max-w-[650px] text-base leading-relaxed text-neutral-600 sm:text-lg lg:justify-self-end">
          This ledger separates what the thesis visibly demonstrates from integrations it assumes, extensions it explores and critical moments still unresolved.
        </p>
      </div>

      <div role="group" aria-label="Dependency layer" className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {dependencyLayers.map((layer) => {
          const selected = layer.id === active.id;
          return (
            <button
              key={layer.id}
              type="button"
              aria-pressed={selected}
              aria-controls="dependency-layer-detail"
              onClick={() => setActiveId(layer.id)}
              className={`min-h-16 rounded-2xl border px-4 py-3 text-left text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111] ${
                selected ? 'border-[#111] bg-[#111] text-white' : 'border-neutral-200 bg-[#f7f7f5] text-[#111] hover:border-neutral-400'
              }`}
            >
              {layer.label}
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">Selected dependency layer: {active.label}.</p>
      <div id="dependency-layer-detail" className="grid overflow-hidden rounded-[28px] border border-neutral-200 bg-white lg:grid-cols-[0.68fr_1.32fr]">
        <div className="bg-[#f4f4f1] p-6 sm:p-8 lg:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-600">{active.label}</p>
          <h3 className="mt-4 text-2xl font-semibold tracking-[-0.02em]">What belongs in this layer</h3>
          <p className="mt-4 text-base leading-relaxed text-neutral-600">{active.summary}</p>
        </div>
        <ol className="divide-y divide-neutral-200 p-6 sm:p-8">
          {active.items.map(([title, text], index) => (
            <li key={title} className="grid gap-3 py-5 first:pt-0 last:pb-0 sm:grid-cols-[32px_1fr]">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#111] text-[11px] font-semibold text-white">{index + 1}</span>
              <div><h4 className="text-sm font-semibold">{title}</h4><p className="mt-1 text-sm leading-relaxed text-neutral-600">{text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
