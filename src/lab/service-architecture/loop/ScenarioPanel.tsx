import { content, getGap, type Scenario } from '../content';

interface ScenarioPanelProps {
  scenario: Scenario;
}

/**
 * Reading-width panel for the active scenario: trigger, end state, vehicle
 * tiers (S4 only) and the scenario's documented gaps in full sentences.
 * aria-live announces scenario switches politely.
 */
export function ScenarioPanel({ scenario }: ScenarioPanelProps) {
  const vehicles = scenario.vehicleIds?.map(
    (id) => content.vehicles.find((v) => v.id === id)!,
  );

  return (
    <div aria-live="polite" className="rounded-2xl bg-[#111] p-5 text-white sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-400">Selected passenger path</p>
      <h3 className="mt-2 text-xl font-semibold text-white">
        Scenario {scenario.number} — {scenario.title}
      </h3>
      <dl className="mt-5 grid gap-4 text-sm leading-relaxed text-neutral-300 sm:grid-cols-2">
        <div className="border-l border-neutral-700 pl-4">
          <dt className="font-semibold text-white">Begins</dt>
          <dd className="mt-1">{scenario.trigger}</dd>
        </div>
        <div className="border-l border-neutral-700 pl-4">
          <dt className="font-semibold text-white">Return target</dt>
          <dd className="mt-1"><span className="font-medium text-neutral-100">Design intent. </span>{scenario.endState}</dd>
        </div>
      </dl>

      {vehicles && (
        <div className="mt-5 border-t border-neutral-700 pt-4">
          <h4 className="text-xs font-semibold text-white">
            Three vehicles, two tiers
          </h4>
          <ul className="mt-2 grid gap-2 text-xs leading-relaxed text-neutral-300 sm:grid-cols-3">
            {vehicles.map((v) => (
              <li key={v.id}>
                <span className="font-medium">{v.name}</span>
                <span className="mx-1.5 text-neutral-500">
                  {v.tier === 'free' ? 'free' : 'paid'}
                </span>
                {v.tierLine}
              </li>
            ))}
          </ul>
          {scenario.namingNote && (
            <p className="mt-2 text-[11px] text-neutral-400">
              {scenario.namingNote}
            </p>
          )}
        </div>
      )}

      {scenario.gapIds.length > 0 && (
        <div className="mt-5 border-t border-neutral-700 pt-4">
          <h4 className="text-xs font-semibold text-white">
            Documented gaps in this scenario
          </h4>
          <ul className="mt-2 space-y-1 text-xs leading-relaxed text-neutral-400">
            {scenario.gapIds.map((gapId) => (
              <li key={gapId}>{getGap(gapId).text}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
