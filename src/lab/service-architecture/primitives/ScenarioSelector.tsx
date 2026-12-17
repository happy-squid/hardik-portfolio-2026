import { content, type ScenarioId } from '../content';

interface ScenarioSelectorProps {
  active: ScenarioId;
  onSelect: (id: ScenarioId) => void;
}

/**
 * Four aria-pressed scenario buttons. One row on desktop, 2×2 grid on small
 * screens. Visual pattern follows the existing ProjectViewToggle.
 */
export function ScenarioSelector({ active, onSelect }: ScenarioSelectorProps) {
  return (
    <div
      role="group"
      aria-label="Passenger scenario"
      className="grid w-full grid-cols-2 gap-1 sm:grid-cols-4"
    >
      {content.scenarios.map((scenario) => {
        const isActive = scenario.id === active;
        return (
          <button
            key={scenario.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect(scenario.id)}
            className={[
                'min-h-[48px] rounded-xl px-3 py-2 text-left text-sm font-medium transition-colors sm:px-4 sm:text-center',
              'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111]',
              isActive
                ? 'bg-[#111] text-white shadow-sm'
                : 'bg-transparent text-neutral-600 hover:bg-neutral-100 hover:text-[#111]',
            ].join(' ')}
          >
            <span
              className={[
                'mr-1.5 text-xs tabular-nums',
                isActive ? 'text-neutral-300' : 'text-neutral-500',
              ].join(' ')}
            >
              {scenario.number}
            </span>
            {scenario.title}
          </button>
        );
      })}
    </div>
  );
}
