import { surfaceGrammar } from '../data/airportCaseStudySections';
import { ZoomableImage } from './ZoomableImage';

export function CrossSurfaceInteractionGrammar() {
  return (
    <section id="cross-surface" aria-labelledby="cross-surface-heading" className="space-y-8 sm:space-y-10">
      <div className="grid gap-5 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-600">05 · Cross-surface interaction grammar</p>
          <h2 id="cross-surface-heading" className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            The same service speaks differently at each distance
          </h2>
        </div>
        <p className="max-w-[650px] text-base leading-relaxed text-neutral-600 sm:text-lg lg:justify-self-end">
          Consistency comes from shared priorities—not identical layouts. Each surface changes information density around distance, motion and the passenger’s immediate job.
        </p>
      </div>

      <div className="divide-y divide-neutral-200 overflow-hidden rounded-[24px] border border-neutral-200 bg-white md:hidden">
        {surfaceGrammar.map((item, index) => (
          <article key={item.surface} className="p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-neutral-500">0{index + 1} · {item.distance}</p>
            <h3 className="mt-2 text-base font-semibold">{item.surface}</h3>
            <p className="mt-1 text-sm leading-relaxed text-neutral-600">{item.passengerJob}. <span className="text-neutral-800">{item.interfaceRule}.</span></p>
          </article>
        ))}
      </div>

      <div className="hidden overflow-hidden rounded-[24px] border border-neutral-200 bg-white md:block">
        <div className="hidden grid-cols-[0.8fr_0.65fr_1fr_1.35fr] gap-4 border-b border-neutral-200 bg-[#f4f4f1] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.13em] text-neutral-600 md:grid">
          <span>Surface</span><span>Use context</span><span>Passenger job</span><span>Interface rule</span>
        </div>
        <dl className="divide-y divide-neutral-200">
          {surfaceGrammar.map((item, index) => (
            <div key={item.surface} className="grid gap-3 px-5 py-5 md:grid-cols-[0.8fr_0.65fr_1fr_1.35fr] md:gap-4">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.13em] text-neutral-500 md:hidden">Surface</dt>
                <dd className="mt-1 flex items-center gap-3 text-sm font-semibold md:mt-0"><span className="text-xs text-neutral-500">0{index + 1}</span>{item.surface}</dd>
              </div>
              <div><dt className="text-[11px] font-semibold uppercase tracking-[0.13em] text-neutral-500 md:hidden">Use context</dt><dd className="mt-1 text-sm text-neutral-600 md:mt-0">{item.distance}</dd></div>
              <div><dt className="text-[11px] font-semibold uppercase tracking-[0.13em] text-neutral-500 md:hidden">Passenger job</dt><dd className="mt-1 text-sm text-neutral-600 md:mt-0">{item.passengerJob}</dd></div>
              <div><dt className="text-[11px] font-semibold uppercase tracking-[0.13em] text-neutral-500 md:hidden">Interface rule</dt><dd className="mt-1 text-sm leading-relaxed text-neutral-700 md:mt-0">{item.interfaceRule}</dd></div>
            </div>
          ))}
        </dl>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <figure className="overflow-hidden rounded-[24px] bg-[#f4f4f1]">
          <ZoomableImage
            src="/projects/airport-amr/touchpoints/kiosk-buggy-arrival-spot.png"
            alt="A buggy at a marked arrival spot beside a standing kiosk showing pickup information and QR entry points."
            objectFit="cover"
            zoomHint={false}
          />
          <figcaption className="p-5 text-sm leading-relaxed text-neutral-600 sm:p-6">
            <span className="font-semibold text-[#111]">Kiosk:</span> a parallel physical entry for orientation and QR handoff—not a demonstrated mandatory step from GenUI. Vehicle bodies and the physical scene remain team context.
          </figcaption>
        </figure>
        <div className="flex flex-col justify-between overflow-hidden rounded-[24px] bg-[#111] text-white">
          <ZoomableImage
            src="/projects/airport-amr/screens/vehicle-interior-screen-where-next.png"
            alt="An interior vehicle screen showing next-stop choices and a boarding countdown."
            maxHeightClass="max-h-[330px]"
          />
          <div className="p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-400">Designed interaction · assumed control link</p>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300">The screen exposes in-ride choices, but vehicle re-routing and live countdown data remain assumed integrations.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
