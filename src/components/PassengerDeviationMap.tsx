import { useState } from 'react';
import {
  additionalDeviationSignals,
  airportPersonas,
  externalDependencies,
  passengerDeviations,
  valueOpportunities,
  type FieldEvidence,
  type PassengerDeviation,
} from '../data/airportDeviations';

function FieldEvidenceFigure({ evidence, className = '' }: { evidence: FieldEvidence; className?: string }) {
  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-2xl bg-neutral-900">
        <img
          src={evidence.src}
          alt={evidence.alt}
          width={evidence.width}
          height={evidence.height}
          loading="lazy"
          className="aspect-[4/3] h-full w-full object-cover"
          style={{ objectPosition: evidence.objectPosition }}
        />
      </div>
      <figcaption className="mt-2 text-xs leading-relaxed text-neutral-400">{evidence.caption}</figcaption>
    </figure>
  );
}

function DeviationDetail({ deviation }: { deviation: PassengerDeviation }) {
  return (
    <article id="active-deviation-detail" className="mt-5 grid gap-5 rounded-[22px] border border-neutral-700 bg-[#171717] p-4 sm:p-5 lg:grid-cols-[0.86fr_1.14fr] lg:items-stretch">
      <FieldEvidenceFigure evidence={deviation.fieldEvidence} className="min-w-0" />

      <div className="flex min-w-0 flex-col">
        <div>
          <h3 className="text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">{deviation.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-neutral-300">{deviation.signal}</p>
        </div>

        <dl className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-neutral-700 bg-neutral-700 sm:grid-cols-2">
          <div className="bg-[#111] p-4">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400">{deviation.responseLabel}</dt>
            <dd className="mt-2 text-sm font-medium leading-relaxed text-white">{deviation.response}</dd>
          </div>
          <div className="bg-[#111] p-4">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400">Return target · design intent</dt>
            <dd className="mt-2 text-sm leading-relaxed text-neutral-200">{deviation.returnTo}</dd>
          </div>
        </dl>

      </div>
    </article>
  );
}

function PersonaProfile({ persona }: { persona: (typeof airportPersonas)[number] }) {
  return (
    <article aria-labelledby={`persona-${persona.id}-heading`} className="rounded-2xl border border-neutral-700 bg-[#171717] p-4 sm:p-5">
      <div className="grid gap-5 sm:grid-cols-[116px_minmax(0,1fr)] sm:items-start">
        <img
          src={persona.image.src}
          alt={persona.image.alt}
          width={persona.image.width}
          height={persona.image.height}
          loading="lazy"
          className="aspect-square w-28 rounded-xl object-cover sm:w-full"
        />
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ef8b7e]">{persona.label}</p>
          <h3 id={`persona-${persona.id}-heading`} className="mt-2 text-xl font-semibold text-white sm:text-2xl">{persona.title}</h3>
          <dl className="mt-4 grid gap-x-5 gap-y-2 text-sm leading-relaxed sm:grid-cols-2">
            {persona.details.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[104px_minmax(0,1fr)] gap-2 sm:grid-cols-[92px_minmax(0,1fr)]">
                <dt className="text-neutral-400">{label}</dt>
                <dd className="text-neutral-200">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 border-t border-neutral-700 pt-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400">{persona.rationaleLabel}</p>
            <p className="mt-2 text-sm leading-relaxed text-neutral-300">{persona.rationale}</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-400">
              {persona.researchUrl && <a href={persona.researchUrl} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">{persona.researchLabel}</a>}
              {persona.image.sourceUrl && <a href={persona.image.sourceUrl} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">{persona.image.sourceLabel}</a>}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function ExternalDependencyLayer() {
  return (
    <details className="group mt-6 overflow-hidden rounded-[22px] border border-neutral-700 bg-[#171717]">
      <summary className="flex min-h-20 cursor-pointer list-none items-center justify-between gap-5 p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-white [&::-webkit-details-marker]:hidden">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ef8b7e]">Next layer · external dependencies</p>
          <p className="mt-1 text-base font-semibold text-white sm:text-lg">Reveal what passengers depend on when recovery is not coordinated</p>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neutral-600 text-xl text-white transition-transform group-open:rotate-45" aria-hidden="true">+</span>
      </summary>

      <div className="border-t border-neutral-700 p-5">
        <div className="grid gap-4 lg:grid-cols-2">
          {externalDependencies.map((dependency) => (
            <article key={dependency.id} className="overflow-hidden rounded-2xl border border-neutral-700 bg-[#111]">
              <FieldEvidenceFigure evidence={dependency.evidence} className="p-3 pb-0" />
              <div className="p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ef8b7e]">{dependency.label}</p>
                <h3 className="mt-2 text-lg font-semibold leading-snug text-white">{dependency.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300">{dependency.description}</p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-neutral-300">
                  {dependency.frictions.map((friction) => (
                    <li key={friction} className="flex gap-3">
                      <span className="mt-[0.62em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#ef8b7e]" aria-hidden="true" />
                      <span>{friction}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-neutral-400">
          These field observations explain the coordination gap; they do not imply passenger testing, deployment, or integrated airport operations.
        </p>
      </div>
    </details>
  );
}

export function PassengerDeviationMap() {
  const [activeId, setActiveId] = useState<PassengerDeviation['id']>('wheelchair');
  const [activePersonaIndex, setActivePersonaIndex] = useState(0);
  const activeDeviation = passengerDeviations.find((item) => item.id === activeId)!;
  const activePersona = airportPersonas[activePersonaIndex]!;

  function showPersona(index: number) {
    setActivePersonaIndex(Math.max(0, Math.min(airportPersonas.length - 1, index)));
  }

  return (
    <section id="passenger-deviation-map" aria-labelledby="passenger-deviation-map-heading" className="space-y-9 scroll-mt-6">
      <div className="grid gap-5 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">02 · Passenger-deviation map</p>
          <h2 id="passenger-deviation-map-heading" className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            The expected journey hides the real work
          </h2>
        </div>
        <div className="max-w-[680px] lg:justify-self-end">
          <p className="text-base leading-relaxed text-neutral-600 sm:text-lg">
            I used the field map to keep the four-step journey visible, then layer the points where passengers need recovery before they can continue to boarding.
          </p>
          <p className="mt-3 text-xs leading-relaxed text-neutral-500">
            Research-informed portfolio synthesis with field-observation images supplied by Hardik. Scenario logic is design intent unless linked to a thesis interface.
          </p>
        </div>
      </div>

      <section aria-roledescription="carousel" aria-label="Passenger personas" className="rounded-[28px] bg-[#111] p-5 text-white sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-400">Passenger personas</p>
            <p className="mt-1 text-sm text-neutral-300">Primary and secondary travellers whose needs shape the journey.</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => showPersona(activePersonaIndex - 1)}
              disabled={activePersonaIndex === 0}
              aria-label="Previous passenger persona"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-600 text-lg text-white transition-colors hover:border-neutral-300 disabled:pointer-events-none disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span aria-hidden="true">←</span>
            </button>
            <p className="text-xs tabular-nums text-neutral-400" aria-live="polite">{activePersonaIndex + 1} / {airportPersonas.length}</p>
            <button
              type="button"
              onClick={() => showPersona(activePersonaIndex + 1)}
              disabled={activePersonaIndex === airportPersonas.length - 1}
              aria-label="Next passenger persona"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-600 text-lg text-white transition-colors hover:border-neutral-300 disabled:pointer-events-none disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <div className="mt-5">
          <PersonaProfile persona={activePersona} />
        </div>

      </section>

      <div className="overflow-hidden rounded-[28px] bg-[#111] p-5 text-white sm:p-7 lg:p-9">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-400">Expected journey</p>
          <p className="mt-1 text-sm text-neutral-300">Arrival → passenger entry → security → boarding</p>
        </div>
        <div className="mt-6 flex items-center gap-3">
          <span className="h-px flex-1 bg-neutral-800" />
          <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-[#ef8b7e]">Where the journey breaks</p>
          <span className="h-px flex-1 bg-neutral-800" />
        </div>

        <div role="group" aria-label="Passenger deviation" className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {passengerDeviations.map((deviation) => {
            const selected = deviation.id === activeId;
            return (
              <button
                key={deviation.id}
                type="button"
                aria-pressed={selected}
                aria-controls="active-deviation-detail"
                onClick={() => setActiveId(deviation.id)}
                className={`min-h-[132px] rounded-2xl border p-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  selected
                    ? 'border-[#ef8b7e] bg-[#ef8b7e] text-[#111]'
                    : 'border-neutral-700 bg-[#171717] text-white hover:border-neutral-500'
                }`}
              >
                <span className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${selected ? 'text-black/70' : 'text-neutral-400'}`}>
                  {deviation.number} · {deviation.stageLabel}
                </span>
                <span className="mt-4 block text-base font-semibold leading-snug">{deviation.title}</span>
              </button>
            );
          })}
        </div>

        <p className="sr-only" role="status">Selected deviation: {activeDeviation.title}</p>
        <DeviationDetail deviation={activeDeviation} />

        <div className="mt-5 border-t border-neutral-800 pt-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">The wider map also recorded</p>
          <ul className="mt-3 flex flex-wrap gap-2" aria-label="Additional deviation signals">
            {additionalDeviationSignals.map((signal) => (
              <li key={signal} className="rounded-full border border-neutral-700 px-3 py-1.5 text-xs text-neutral-300">{signal}</li>
            ))}
          </ul>
        </div>

        <ExternalDependencyLayer />
      </div>

      <div className="rounded-[26px] border border-neutral-200 bg-[#f4f4f1] p-5 sm:p-7">
        <div className="grid gap-4 lg:grid-cols-[0.62fr_1.38fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">Later · value opportunities</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[#111]">Useful, but not deviation states</h3>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600">
              These branches become relevant after the passenger has a stable route and clear next action.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {valueOpportunities.map((opportunity) => (
              <article key={opportunity.id} className="rounded-2xl border border-neutral-200 bg-white p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">{opportunity.label}</p>
                <h4 className="mt-2 text-lg font-semibold leading-snug text-[#111]">{opportunity.title}</h4>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">{opportunity.body}</p>
                <p className="mt-4 border-t border-neutral-200 pt-3 text-xs leading-relaxed text-neutral-500">
                  <span className="font-semibold text-neutral-700">Guardrail:</span> {opportunity.guardrail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>

      <p className="max-w-[820px] border-l-2 border-[#111] pl-5 text-base font-medium leading-relaxed text-neutral-800">
        Product implication: the service layer should coordinate recovery first, expose its external dependencies, and only then introduce optional value. The interactive GenUI experience above demonstrates how that logic moves between passenger context, digital responses, physical surfaces, and a clear return to the journey.
      </p>
    </section>
  );
}
