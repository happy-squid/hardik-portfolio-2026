/**
 * Asset URL map for the Final Service Architecture section.
 *
 * GenUI and section-lab files are imported as Vite modules (bundled, hashed) —
 * nothing is copied into public/ and no source file is renamed or modified.
 * Live-site assets under public/projects/airport-amr/ are referenced by their
 * existing public URLs (read-only).
 *
 * Excluded by decision (do not add): Restaurant Discovery 3.3, all
 * mockups-final_ChatGPT_* composites, the P009 deviation map, any WiFi visual.
 */

import genui11 from '../../../section-lab/ecosystem/assets/genui/Flight Details/1.1 — Entry.png';
import genui12 from '../../../section-lab/ecosystem/assets/genui/Flight Details/1.2 — Flight Confirmed.png';
import genui14 from '../../../section-lab/ecosystem/assets/genui/Flight Details/1.4 — Gate Change.png';
import genui16 from '../../../section-lab/ecosystem/assets/genui/Flight Details/1.6 — Arrived.png';
import genui23 from '../../../section-lab/ecosystem/assets/genui/Wayfinding and Mobility/2.3 — Step-by-Step.png';
import genui24 from '../../../section-lab/ecosystem/assets/genui/Wayfinding and Mobility/2.4 — Vehicle Selector.png';
import genui25 from '../../../section-lab/ecosystem/assets/genui/Wayfinding and Mobility/2.5 — Confirm Booking.png';
import genui26 from '../../../section-lab/ecosystem/assets/genui/Wayfinding and Mobility/2.6 — Live Tracking.png';
import genui27 from '../../../section-lab/ecosystem/assets/genui/Wayfinding and Mobility/2.7 — In Transit.png';
import genui31 from '../../../section-lab/ecosystem/assets/genui/Food and Shopping/3.1 - Restaurant Discovery.png';
import genui32 from '../../../section-lab/ecosystem/assets/genui/Food and Shopping/3.2 — Restaurant Discovery.png';
import genuiP2 from '../../../section-lab/ecosystem/assets/genui/Personalisation Examples/P2 — Gift Shopping.png';
import genuiP5 from '../../../section-lab/ecosystem/assets/genui/Personalisation Examples/P5 — Wheelchair Service.png';
import podDock from '../../../section-lab/ecosystem/assets/vehicle-exterior/individual-pod-mockup.png';

export const assetUrls: Record<string, string> = {
  'asset-genui-1-1': genui11,
  'asset-genui-1-2': genui12,
  'asset-genui-1-4': genui14,
  'asset-genui-1-6': genui16,
  'asset-genui-2-3': genui23,
  'asset-genui-2-4': genui24,
  'asset-genui-2-5': genui25,
  'asset-genui-2-6': genui26,
  'asset-genui-2-7': genui27,
  'asset-genui-3-1': genui31,
  'asset-genui-3-2': genui32,
  'asset-genui-p2': genuiP2,
  'asset-genui-p5': genuiP5,
  'asset-pod-dock': podDock,
  // Live-site public assets, referenced read-only by URL.
  'asset-kiosk-scene': '/projects/airport-amr/touchpoints/kiosk-buggy-arrival-spot.png',
  'asset-buggy-exterior': '/projects/airport-amr/touchpoints/exterior-display-destination.png',
  'asset-grouppod-exterior': '/projects/airport-amr/screens/vehicle-interior-screen-checkin.png',
  'asset-pod-interior': '/projects/airport-amr/screens/vehicle-interior-screen-where-next.png',
};

export function getAssetUrl(id: string): string {
  const url = assetUrls[id];
  if (!url) throw new Error(`Unknown asset id: ${id}`);
  return url;
}
