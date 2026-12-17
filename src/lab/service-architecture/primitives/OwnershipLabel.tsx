import { content, type Ownership } from '../content';

interface OwnershipLabelProps {
  ownership: Ownership;
}

/**
 * Quiet ownership chip. Differentiated from EvidenceLabel by a small glyph
 * prefix and muted tone, not colour-coding alone.
 */
export function OwnershipLabel({ ownership }: OwnershipLabelProps) {
  return (
    <span className="inline-block rounded px-1.5 py-0.5 text-[11px] leading-tight text-neutral-500">
      <span aria-hidden="true" className="mr-0.5">
        ·
      </span>
      {content.ownershipLabelText[ownership]}
    </span>
  );
}
