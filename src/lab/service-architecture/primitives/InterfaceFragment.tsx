import { useState } from 'react';
import { ZoomableImage } from '../../../components/ZoomableImage';
import { getAsset } from '../content';
import { getAssetUrl } from '../assets';

interface InterfaceFragmentProps {
  assetId: string;
  /** Optional Tailwind max-height class forwarded to the inline image. */
  maxHeightClass?: string;
  className?: string;
  /** Hide the caption where the surrounding layout already names the asset. */
  hideCaption?: boolean;
}

/**
 * A thumbnail of an authentic thesis screen: alt/caption from content,
 * zoom-on-tap via the existing ZoomableImage dialog, and a text fallback if
 * the file fails to load.
 */
export function InterfaceFragment({
  assetId,
  maxHeightClass,
  className,
  hideCaption = false,
}: InterfaceFragmentProps) {
  const asset = getAsset(assetId);
  const url = getAssetUrl(assetId);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={[
          'rounded-lg border border-neutral-200 bg-neutral-50 p-3 text-xs text-neutral-500',
          className ?? '',
        ].join(' ')}
      >
        <p className="font-medium text-neutral-600">{asset.caption}</p>
        <p className="mt-1">Image unavailable — {asset.alt}</p>
      </div>
    );
  }

  return (
    <div className={className}>
      {/* Invisible probe so a load failure switches to the text fallback;
          ZoomableImage does not expose onError. */}
      <img
        src={url}
        alt=""
        aria-hidden="true"
        className="hidden"
        onError={() => setFailed(true)}
      />
      <ZoomableImage
        src={url}
        alt={asset.alt}
        caption={hideCaption ? undefined : asset.caption}
        maxHeightClass={maxHeightClass}
        zoomHint={false}
      />
    </div>
  );
}
