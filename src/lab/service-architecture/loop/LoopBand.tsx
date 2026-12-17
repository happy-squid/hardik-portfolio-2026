import { content, type Scenario } from '../content';
import { LoopStageColumn } from './LoopStageColumn';

interface LoopBandProps {
  scenario: Scenario;
}

/**
 * Desktop (≥1024px) five-stage horizontal band. The stage names and positions
 * are the constant architecture; only the scenario payloads change. A thin
 * return connector above the band carries the loop argument (stage 5 → stage 1).
 */
export function LoopBand({ scenario }: LoopBandProps) {
  return (
    <div className="mt-5">
      {/* The line is decorative; the return statement carries the loop argument. */}
      <div className="mb-4 px-2">
        <div aria-hidden="true" className="flex items-end text-xs text-neutral-500">
          <span className="mb-[-6px] mr-2">↺</span>
          <div className="h-3 flex-1 rounded-t border-l border-r border-t border-neutral-300" />
        </div>
        <p className="mt-1 text-center text-xs text-neutral-500">
          {content.loopReturnLine}
        </p>
      </div>

      <ol className="grid grid-cols-5 gap-3">
        {content.stages.map((stage, i) => (
          <LoopStageColumn
            key={stage.id}
            stage={stage}
            number={i + 1}
            payload={scenario.stages[i]}
            scenario={scenario}
          />
        ))}
      </ol>
    </div>
  );
}
