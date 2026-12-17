import type { KioskSection, VehicleScreensSection } from '../data/airport';
import { ZoomableImage } from './ZoomableImage';

export function CrossSurfaceExperienceSection({
  kiosk,
  vehicles,
}: {
  kiosk: KioskSection;
  vehicles: VehicleScreensSection;
}) {
  return (
    <section id="cross-surface" aria-labelledby="cross-surface-heading" className="space-y-8 sm:space-y-10">
      <div className="grid gap-5 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">05 · Cross-surface craft</p>
          <h2 id="cross-surface-heading" className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            One service, designed for distance and motion
          </h2>
        </div>
        <p className="max-w-[620px] text-base leading-relaxed text-neutral-600 lg:justify-self-end">
          The service model is expressed across phone, kiosk and vehicle screens. The kiosk remains a parallel entry; the QR handoff is designed, while live context sharing and fleet synchronisation remain assumed.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <article className="overflow-hidden rounded-[24px] bg-[#f4f4f1] lg:col-span-7">
          <ZoomableImage
            src={kiosk.primaryMedia.src}
            alt={kiosk.primaryMedia.alt}
            zoomHint={false}
            objectFit="cover"
          />
          <div className="p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">Physical entry point</p>
            <h3 className="mt-2 text-xl font-semibold">Kiosk access without a required app journey</h3>
            <p className="mt-2 max-w-[640px] text-sm leading-relaxed text-neutral-600">{kiosk.body}</p>
          </div>
        </article>

        <article className="flex flex-col justify-between overflow-hidden rounded-[24px] bg-[#111] p-5 text-white sm:p-7 lg:col-span-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-400">Designed handoff · Portfolio synthesis</p>
            <h3 className="mt-2 text-xl font-semibold text-white">Scan at the kiosk, continue on the phone</h3>
          </div>

          <div className="my-8 space-y-3" aria-label="Kiosk to phone handoff model">
            {[
              ['01', 'Kiosk', 'Parallel physical entry'],
              ['02', 'QR handoff', 'Designed transition'],
              ['03', 'Phone booking', 'Portable next step'],
            ].map(([number, title, detail], index) => (
              <div key={title} className="relative flex items-center gap-4 rounded-2xl border border-neutral-700 bg-neutral-900 p-4">
                <span className="text-xs font-semibold text-neutral-500">{number}</span>
                <div>
                  <p className="text-sm font-semibold text-white">{title}</p>
                  <p className="mt-0.5 text-xs text-neutral-400">{detail}</p>
                </div>
                {index < 2 && <span aria-hidden="true" className="absolute -bottom-3.5 left-8 z-10 text-neutral-500">↓</span>}
              </div>
            ))}
          </div>

          <p className="border-t border-dashed border-neutral-700 pt-4 text-sm leading-relaxed text-neutral-400">
            Live kiosk-to-fleet synchronisation is an assumed integration—not a demonstrated prototype capability.
          </p>
        </article>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {vehicles.media.map((media, index) => {
          const point = vehicles.screenBreakdown[index];
          return (
            <article key={media.src} className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
              <div className="bg-neutral-100">
                <ZoomableImage src={media.src} alt={media.alt} maxHeightClass="max-h-[260px]" />
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">Surface {index + 1}</p>
                <h3 className="mt-2 text-base font-semibold">{point?.title ?? media.caption}</h3>
                {point && <p className="mt-2 text-sm leading-relaxed text-neutral-600">{point.text}</p>}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
