import { getAsset, type ScenarioId } from '../content';

interface ScreenEvidenceMarkerProps {
  scenarioId: ScenarioId;
  assetIds: string[];
  className?: string;
}

/**
 * Compact architecture-to-evidence connection. Large interface images live in
 * the rail below; these links keep each stage attached to the designed state.
 */
export function ScreenEvidenceMarker({
  scenarioId,
  assetIds,
  className,
}: ScreenEvidenceMarkerProps) {
  if (assetIds.length === 0) return null;

  return (
    <ul className={['space-y-1', className ?? ''].join(' ')}>
      {assetIds.map((assetId) => {
        const asset = getAsset(assetId);
        return (
          <li key={assetId}>
            <a
              href={`#screen-rail-${scenarioId}-${assetId}`}
              className="inline-flex min-h-[32px] items-center gap-1.5 text-[11px] font-medium leading-snug text-neutral-600 underline decoration-neutral-300 underline-offset-2 hover:text-[#111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111]"
            >
              <span aria-hidden="true">↳</span>
              <span>View screen below: {asset.caption}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
