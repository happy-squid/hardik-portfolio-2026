import { getGap } from '../content';

interface GapNoteProps {
  gapId: string;
}

/** Documented-gap callout — quiet, factual, not alarming. */
export function GapNote({ gapId }: GapNoteProps) {
  const gap = getGap(gapId);
  return (
    <p className="border-l-2 border-neutral-200 pl-2 text-[11px] leading-snug text-neutral-500">
      <span className="font-medium text-neutral-600">Documented gap:</span>{' '}
      {gap.text}
    </p>
  );
}
