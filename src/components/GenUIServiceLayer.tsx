import type { MediaSection } from '../data/airport';
import { CaseStudySection } from './CaseStudySection';
import { ZoomableImage } from './ZoomableImage';

const NOTICE_POINTS = [
  {
    title: 'Context decides the card',
    text: 'The interface changes based on flight, location, and passenger need.',
  },
  {
    title: 'Cards replace menu-hunting',
    text: "Passengers do not have to search through a deep airport app.",
  },
  {
    title: 'Each card leads to action',
    text: 'Navigation, assistance, booking, gate change, and baggage cards each support a next step.',
  },
] as const;

/**
 * GenUIServiceLayer shows the GenUI card system as a single coordinated layer.
 * The explanation sits above a wide, zoomable figure followed by three
 * "what to notice" bullets that explain the design intent of the card system.
 */
export function GenUIServiceLayer({ data }: { data: MediaSection }) {
  return (
    <CaseStudySection
      id="service-layer"
      eyebrow="04 · Product interface"
      heading={data.heading}
      lead={data.body}
      prominent
    >
      <div className="overflow-hidden rounded-[24px] border border-neutral-200 bg-[#f7f7f5] p-2 sm:rounded-[28px] sm:p-4">
        <ZoomableImage
          src={data.media.src}
          alt={data.media.alt}
          caption={data.media.caption}
          className="w-full"
        />
      </div>

      <div>
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">What to notice</p>
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 sm:grid-cols-3">
          {NOTICE_POINTS.map((point, index) => (
            <li key={point.title} className="bg-white p-5 sm:p-6">
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#111] text-[11px] font-semibold text-white"
              >
                {index + 1}
              </span>
              <p className="mt-5 text-base font-semibold text-[#111]">{point.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{point.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </CaseStudySection>
  );
}
