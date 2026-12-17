import {
  content,
  type StagePayload,
  type StageDef,
  type Scenario,
} from '../content';
import { StageIndicator } from '../primitives/StageIndicator';
import { EvidenceLabel } from '../primitives/EvidenceLabel';
import { OwnershipLabel } from '../primitives/OwnershipLabel';
import { AssumptionNote } from '../primitives/AssumptionNote';
import { GapNote } from '../primitives/GapNote';
import { ScreenEvidenceMarker } from '../primitives/ScreenEvidenceMarker';

interface LoopStageColumnProps {
  stage: StageDef;
  number: number;
  payload: StagePayload;
  scenario: Scenario;
}

/** One desktop loop stage: fixed name, scenario payload, fragments, quiet labels. */
export function LoopStageColumn({
  stage,
  number,
  payload,
  scenario,
}: LoopStageColumnProps) {
  const isGenui = stage.id === 'stage-genui';
  return (
    <li className="relative flex min-w-0 flex-col gap-3 rounded-2xl border border-neutral-200 bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <StageIndicator number={number} name={stage.loopName} />

      <p className="text-[13px] leading-relaxed text-neutral-600">{payload.text}</p>

      <ScreenEvidenceMarker
        scenarioId={scenario.id}
        assetIds={payload.assetIds}
      />

      <div className="mt-auto flex flex-wrap items-center gap-1 pt-1">
        <EvidenceLabel status={payload.status} note={payload.statusNote} />
        {isGenui && <OwnershipLabel ownership="i-owned" />}
        {payload.ownership && <OwnershipLabel ownership={payload.ownership} />}
      </div>

      {payload.assumptionIds && (
        <AssumptionNote assumptionIds={payload.assumptionIds} />
      )}
      {payload.gapIds?.map((gapId) => <GapNote key={gapId} gapId={gapId} />)}

      {payload.parallelEntry && (
        <ParallelEntryEvidenceBranch
          entry={payload.parallelEntry}
          scenarioId={scenario.id}
        />
      )}

      {stage.id === 'stage-fulfilment' &&
        scenario.id === 'sc-4-mobility' && (
          <p className="text-[11px] text-neutral-500">
            {content.vehicleTierSummary}
          </p>
        )}
    </li>
  );
}

/** Kiosk branch for the refined loop architecture; evidence lives in the rail. */
export function ParallelEntryEvidenceBranch({
  entry,
  scenarioId,
}: {
  entry: NonNullable<StagePayload['parallelEntry']>;
  scenarioId: Scenario['id'];
}) {
  return (
    <div className="mt-2 border-t border-dashed border-neutral-300 pt-2">
      <h4 className="text-[11px] font-semibold uppercase tracking-wide text-neutral-500">
        {entry.heading}
      </h4>
      <p className="mt-1 text-[12px] leading-snug text-neutral-600">
        {entry.text}
      </p>
      <ScreenEvidenceMarker
        scenarioId={scenarioId}
        assetIds={entry.assetIds}
        className="mt-1"
      />
      <div className="mt-1.5 space-y-0.5 text-[11px] text-neutral-500">
        <p>
          <span className="font-medium">{content.evidenceLabelText.designed}:</span>{' '}
          {entry.designedNote}
        </p>
        <p>
          <span className="font-medium">
            {content.evidenceLabelText['assumed-integration']}:
          </span>{' '}
          {entry.assumedNote}
        </p>
      </div>
    </div>
  );
}
