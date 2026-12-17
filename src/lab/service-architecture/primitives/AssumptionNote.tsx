import { content, getAssumption } from '../content';

interface AssumptionNoteProps {
  assumptionIds: string[];
}

/** One-line assumed-integration note, placed once per scenario at its dependency point. */
export function AssumptionNote({ assumptionIds }: AssumptionNoteProps) {
  if (assumptionIds.length === 0) return null;
  const labels = assumptionIds.map((id) => getAssumption(id).label);
  return (
    <p className="text-[11px] leading-snug text-neutral-500">
      <span className="font-medium">
        {content.evidenceLabelText['assumed-integration']}:
      </span>{' '}
      {labels.join(' · ')}
    </p>
  );
}
