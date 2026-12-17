import { content, getScenario } from '../lab/service-architecture/content';
import { useScenarioState } from '../lab/service-architecture/useScenarioState';
import { ScenarioSwap } from '../lab/service-architecture/ScenarioSwap';
import { ScenarioSelector } from '../lab/service-architecture/primitives/ScenarioSelector';
import { FallbackDigest } from '../lab/service-architecture/primitives/FallbackDigest';
import { ScenarioPanel } from '../lab/service-architecture/loop/ScenarioPanel';
import { ScenarioScreenRail } from '../lab/service-architecture/loop/ScenarioScreenRail';

/**
 * Production Final Service Architecture section. The selected-path summary and
 * interface evidence update when the passenger scenario changes.
 */
export function ServiceArchitectureSection() {
  const [activeId, setActive] = useScenarioState();
  const scenario = getScenario(activeId);

  return (
    <section
      id="service-architecture"
      aria-labelledby="service-architecture-heading"
      data-testid="service-architecture-section"
      className="relative scroll-mt-6 rounded-[28px] border border-neutral-200 bg-[#f4f4f1] px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12"
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_340px] lg:items-end">
        <div className="max-w-[720px]">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
            02 · Final system
          </p>
          <h2
            id="service-architecture-heading"
            className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#111] sm:text-4xl"
          >
            {content.header.heading}
          </h2>
          <p className="mt-5 text-xl leading-relaxed tracking-[-0.01em] text-neutral-700 sm:text-2xl">
            {content.header.claim}
          </p>
          <p className="mt-4 text-xs leading-relaxed text-neutral-500">
            {content.header.synthesisLabel}
          </p>
        </div>

        <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 text-center">
          {[
            ['5', 'service stages'],
            ['4', 'scenarios'],
            ['3', 'surface types'],
          ].map(([value, label]) => (
            <div key={label} className="bg-white px-3 py-5">
              <dt className="text-2xl font-semibold tracking-[-0.03em]">{value}</dt>
              <dd className="mt-1 text-[10px] font-medium uppercase leading-tight tracking-wide text-neutral-500">{label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <ol className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 sm:grid-cols-3 lg:grid-cols-5" aria-label="Five-stage passenger service loop">
        {content.stages.map((stage, index) => (
          <li key={stage.id} className="bg-white px-4 py-3 text-xs font-medium leading-snug text-neutral-700 last:col-span-2 sm:last:col-span-1">
            <span className="mr-1.5 text-neutral-500">0{index + 1}</span>{stage.loopName}
          </li>
        ))}
      </ol>

      <div
        data-testid="sticky-scenario-navigation"
        className="sticky top-2 z-20 -mx-2 mt-8 rounded-2xl border border-neutral-200 bg-white/95 p-2 shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-sm"
      >
        <ScenarioSelector active={activeId} onSelect={setActive} />
      </div>

      <ScenarioSwap key={scenario.id} className="mt-8">
        <ScenarioPanel scenario={scenario} />

        <ScenarioScreenRail key={scenario.id} scenario={scenario} />
      </ScenarioSwap>

      <div className="mt-8">
        <FallbackDigest />
      </div>
    </section>
  );
}
