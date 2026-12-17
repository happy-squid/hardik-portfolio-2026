import { content, type EvidenceStatus } from '../content';

interface EvidenceLabelProps {
  status: EvidenceStatus;
  /** Overrides the standard display text where a single status over-generalises. */
  note?: string;
}

/** Quiet evidence-status chip. Display text always comes from content. */
export function EvidenceLabel({ status, note }: EvidenceLabelProps) {
  return (
    <span className="inline-block rounded border border-neutral-200 px-1.5 py-0.5 text-[11px] leading-tight text-neutral-500">
      {note ?? content.evidenceLabelText[status]}
    </span>
  );
}
