import { zomatoProject as project } from '../data/zomato';
import { ZoomableImage } from './ZoomableImage';

export function ZomatoQuickRead() {
  return <section aria-label="Zomato quick read" className="space-y-10">
    <div className="max-w-[680px]"><p className="mb-3 text-sm text-neutral-500">Quick read · about 2 minutes</p><h2 className="text-2xl font-semibold">The last hundred metres need local knowledge</h2><p className="mt-4 leading-relaxed text-neutral-600">The map gets a rider to the building. Finding the entrance still means calling the customer, asking a guard or messaging other riders. This self-initiated concept brings that shared knowledge into the delivery flow.</p></div>
    <div className="grid gap-6 sm:grid-cols-2">
      <div><h3 className="text-lg font-semibold">The signal</h3><p className="mt-3 leading-relaxed text-neutral-600">31.3% of 32 survey respondents said they frequently receive calls from riders unable to find the exact location. This is directional customer-side evidence, not a measured delivery outcome.</p></div>
      <div><h3 className="text-lg font-semibold">My contribution</h3><p className="mt-3 leading-relaxed text-neutral-600">{project.metadata.scope}. I narrowed a wider delivery-system exploration to the gap between arriving at a pin and reaching the door.</p></div>
    </div>
    <div className="grid items-start gap-8 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
      <ZoomableImage src="/projects/zomato/interface/reach-drop.png" alt="Reach Drop screen with Community Landmarks below the address" maxHeightClass="max-h-[540px]" />
      <div><h3 className="text-xl font-semibold">Community Landmarks, inside Reach Drop</h3><ol className="mt-5 list-decimal space-y-4 pl-5 text-neutral-600"><li>See photo landmarks and instructions for the address.</li><li>Compare them with the surroundings to find the entrance.</li><li>Vote on useful guidance or contribute a photo or note for the next rider.</li></ol><p className="mt-5 leading-relaxed text-neutral-600">Photos support recognition; votes help riders judge shared guidance; the entry point keeps assistance inside the existing delivery flow. With no community data, the rider delivers as usual and can add the first reference.</p></div>
    </div>
    <div className="grid gap-6 sm:grid-cols-2"><div><h3 className="text-lg font-semibold">What I left out</h3><p className="mt-3 leading-relaxed text-neutral-600">AR wayfinding was dropped because of camera, lighting and GPS constraints. Rest stops were parked as an operationally heavy need outside entrance-finding.</p></div><div><h3 className="text-lg font-semibold">Outcome and limits</h3><p className="mt-3 leading-relaxed text-neutral-600">The result is a proposed interface and contribution flow. Fewer calls and shorter searches are intended benefits; the case does not establish production impact or validated improvements in delivery time.</p></div></div>
  </section>;
}
