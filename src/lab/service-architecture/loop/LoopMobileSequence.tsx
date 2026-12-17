import { content, type Scenario } from '../content';
import { StageIndicator } from '../primitives/StageIndicator';
import { EvidenceLabel } from '../primitives/EvidenceLabel';
import { OwnershipLabel } from '../primitives/OwnershipLabel';
import { AssumptionNote } from '../primitives/AssumptionNote';
import { GapNote } from '../primitives/GapNote';
import { ScreenEvidenceMarker } from '../primitives/ScreenEvidenceMarker';
import { ParallelEntryEvidenceBranch } from './LoopStageColumn';

interface LoopMobileSequenceProps {
  scenario: Scenario;
}

/**
 * Mobile/tablet (<1024px) retelling: the five stages as a vertical sequence
 * with a thin stage-dot rail. Each block quietly repeats the scenario name so
 * orientation survives even when the sticky selector is outside the crop.
 */
export function LoopMobileSequence({ scenario }: LoopMobileSequenceProps) {
  return (
    <div>
      <ol className="space-y-0">
        {content.stages.map((stage, i) => {
          const payload = scenario.stages[i];
          const isLast = i === content.stages.length - 1;
          const isGenui = stage.id === 'stage-genui';
          return (
            <li key={stage.id} className="relative flex gap-3 pb-3 last:pb-0">
              {/* Stage-dot rail */}
              <div aria-hidden="true" className="flex flex-col items-center pt-1">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full border border-neutral-400 bg-white" />
                {!isLast && <span className="w-px flex-1 bg-neutral-200" />}
              </div>

              <div className="min-w-0 flex-1 rounded-2xl border border-neutral-200 bg-white p-4 md:max-w-[620px]">
                <StageIndicator
                  number={i + 1}
                  name={stage.mobileName}
                  scenarioEcho={`Scenario ${scenario.number} · ${scenario.title}`}
                />
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                  {payload.text}
                </p>

                <ScreenEvidenceMarker
                  scenarioId={scenario.id}
                  assetIds={payload.assetIds}
                  className="mt-2"
                />

                <div className="mt-2 flex flex-wrap items-center gap-1">
                  <EvidenceLabel status={payload.status} note={payload.statusNote} />
                  {isGenui && <OwnershipLabel ownership="i-owned" />}
                  {payload.ownership && (
                    <OwnershipLabel ownership={payload.ownership} />
                  )}
                </div>

                {payload.assumptionIds && (
                  <div className="mt-1.5">
                    <AssumptionNote assumptionIds={payload.assumptionIds} />
                  </div>
                )}
                {payload.gapIds?.map((gapId) => (
                  <div key={gapId} className="mt-1.5">
                    <GapNote gapId={gapId} />
                  </div>
                ))}

                {payload.parallelEntry && (
                  <ParallelEntryEvidenceBranch
                    entry={payload.parallelEntry}
                    scenarioId={scenario.id}
                  />
                )}

                {stage.id === 'stage-fulfilment' &&
                  scenario.id === 'sc-4-mobility' && (
                    <p className="mt-1.5 text-[11px] text-neutral-500">
                      {content.vehicleTierSummary}
                    </p>
                  )}
              </div>
            </li>
          );
        })}
      </ol>

      {/* The loop restarts — pointing back up, plain text, no animation. */}
      <p className="mt-6 flex items-center gap-2 text-xs text-neutral-500">
        <span aria-hidden="true">↑</span>
        {content.loopReturnLine}
      </p>
    </div>
  );
}
