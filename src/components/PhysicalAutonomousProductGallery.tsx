import { useState } from 'react';
import { ZoomableImage } from './ZoomableImage';

type ProductImage = {
  src: string;
  alt: string;
  title: string;
  interfaceFocus: string;
};

type ProductSection = {
  id: string;
  product: string;
  collaborator: string;
  description: string;
  images: ProductImage[];
  evidence?: {
    video: {
      src: string;
      poster: string;
      title: string;
      description: string;
    };
    board: {
      src: string;
      alt: string;
      title: string;
      description: string;
    };
  };
};

const physicalProductSections: ProductSection[] = [
  {
    id: 'autonomous-buggy',
    product: 'Autonomous Buggy',
    collaborator: 'Physical product by Gautam',
    description: 'I designed the passenger-facing displays that make the buggy’s destination, pickup state and route legible before boarding.',
    images: [
      { src: '/projects/airport-amr/physical-products/amr-buggy-kiosk-arrival.webp', alt: 'Autonomous airport buggy parked beside a digital pickup kiosk at a terminal.', title: 'Arrival and pickup', interfaceFocus: 'The kiosk and buggy exterior coordinate pickup choice, vehicle availability and QR handoff at the terminal edge.' },
      { src: '/projects/airport-amr/physical-products/amr-exterior-route-display.webp', alt: 'Autonomous airport mobility buggy concept with a T1 to P3 Park route display.', title: 'Vehicle-scale wayfinding', interfaceFocus: 'A high-contrast exterior display makes the vehicle’s route and destination readable while a passenger approaches.' },
      { src: '/projects/airport-amr/physical-products/amr-route-display-detail.webp', alt: 'Close view of a buggy display reading B4 T1 to P3 Park.', title: 'Route detail', interfaceFocus: 'The display condenses the current pickup zone, destination and route progress into one glanceable label.' },
      { src: '/projects/airport-amr/physical-products/amr-side-route-display.webp', alt: 'Side-mounted autonomous buggy route display reading B4 T1 to P3 Park.', title: 'Side display', interfaceFocus: 'The route remains visible from beside the vehicle, supporting orientation after the passenger reaches it.' },
    ],
    evidence: {
      video: {
        src: '/projects/airport-amr/physical-products/supporting/autonomous-buggy-interior-motion.mp4',
        poster: '/projects/airport-amr/physical-products/supporting/autonomous-buggy-interior-poster.webp',
        title: 'Interior display motion study',
        description: 'A 26-second concept animation explores how a continuous display surface could carry glanceable content through the buggy cabin.',
      },
      board: {
        src: '/projects/airport-amr/physical-products/supporting/autonomous-buggy-allocation-board.png',
        alt: 'Smart Buggy Allocation concept board showing passenger-demand heatmaps, environmental and phone signals, indoor positioning, wayfinding and tracking.',
        title: 'Predictive allocation concept',
        description: 'The board proposes combining existing signals, device sensors, positioning and analytics to anticipate demand and distribute buggies. Any reduction in wait time is a hypothesis, not a measured outcome.',
      },
    },
  },
  {
    id: 'group-pod',
    product: 'Group Pod',
    collaborator: 'Physical product by Mahie',
    description: 'I designed the displays and seat-side controls that connect a shared ride to its boarding zone, group context and passenger comfort.',
    images: [
      { src: '/projects/airport-amr/physical-products/group-pod-exterior-check-in-zone.webp', alt: 'Group Pod concept vehicle with an exterior display showing Check-in Zone A.', title: 'Boarding-zone display', interfaceFocus: 'The exterior screen communicates the current zone and boarding context before the group enters the pod.' },
      { src: '/projects/airport-amr/physical-products/seat-control-interface.webp', alt: 'Two seat-mounted control screens showing seat tilt and a next-stop selection interface.', title: 'Seat-side controls', interfaceFocus: 'Personal controls pair comfort adjustment with a clear next-stop decision inside a shared vehicle.' },
      { src: '/projects/airport-amr/physical-products/group-pod-exterior-display.webp', alt: 'Close view of a Group Pod exterior display reading Check-in Zone A.', title: 'Exterior status', interfaceFocus: 'The vehicle repeats its zone, readiness and group context at the exact moment of approach.' },
    ],
  },
  {
    id: 'personal-pod',
    product: 'Personal Pod',
    collaborator: 'Physical product by Rajalakshmi',
    description: 'I designed the private ride controls that let one passenger decide whether to ride or follow, with assistance available at the terminal.',
    images: [
      { src: '/projects/airport-amr/physical-products/amr-cabin-ride-follow-interface.webp', alt: 'Interior Personal Pod screen with Ride and Follow choices.', title: 'Ride or follow', interfaceFocus: 'A single screen turns a routing decision into two clear modes while keeping the passenger’s onward route visible.' },
      { src: '/projects/airport-amr/physical-products/airport-assistance-vehicle-concept.webp', alt: 'White personal assistance vehicle concept in an airport terminal concourse.', title: 'Assistance context', interfaceFocus: 'The screen experience is designed to extend from private mobility into an accessible terminal assistance moment.' },
    ],
  },
];

function ArrowIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {direction === 'left' ? <path d="M15 5 8 12l7 7" /> : <path d="m9 5 7 7-7 7" />}
    </svg>
  );
}

function ProductCarousel({ section }: { section: ProductSection }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = section.images[activeIndex];
  const atFirstImage = activeIndex === 0;
  const atLastImage = activeIndex === section.images.length - 1;

  return (
    <article aria-labelledby={`${section.id}-heading`} className="overflow-hidden rounded-[28px] border border-neutral-200 bg-white">
      <div className="grid gap-5 border-b border-neutral-200 bg-[#f4f4f1] p-5 sm:p-7 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:p-9">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">{section.collaborator}</p>
          <h3 id={`${section.id}-heading`} className="mt-3 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">{section.product}</h3>
        </div>
        <p className="max-w-[620px] text-sm leading-relaxed text-neutral-600 sm:text-base lg:justify-self-end">{section.description}</p>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)]">
        <div className="flex min-h-[280px] items-center justify-center bg-[#181818] p-3 sm:min-h-[420px] sm:p-5">
          <img src={activeImage.src} alt={activeImage.alt} loading="lazy" decoding="async" className="block max-h-[620px] w-full object-contain" />
        </div>
        <div className="flex flex-col p-5 sm:p-7 lg:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-500">Screen design</p>
          <h4 className="mt-3 text-xl font-semibold tracking-[-0.02em]">{activeImage.title}</h4>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">{activeImage.interfaceFocus}</p>
          <div className="mt-7 flex items-center justify-between gap-3 border-t border-neutral-200 pt-5">
            <p className="text-xs tabular-nums text-neutral-500" aria-live="polite">{String(activeIndex + 1).padStart(2, '0')} / {String(section.images.length).padStart(2, '0')}</p>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setActiveIndex((index) => Math.max(0, index - 1))} disabled={atFirstImage} aria-label={`Previous ${section.product} image`} className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 text-[#111] transition-colors hover:border-[#111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111] disabled:pointer-events-none disabled:opacity-35"><ArrowIcon direction="left" /></button>
              <button type="button" onClick={() => setActiveIndex((index) => Math.min(section.images.length - 1, index + 1))} disabled={atLastImage} aria-label={`Next ${section.product} image`} className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 text-[#111] transition-colors hover:border-[#111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111] disabled:pointer-events-none disabled:opacity-35"><ArrowIcon direction="right" /></button>
            </div>
          </div>
        </div>
      </div>

      {section.evidence && (
        <div className="space-y-5 border-t border-neutral-200 bg-[#f4f4f1] p-5 sm:space-y-7 sm:p-7 lg:p-9">
          <section aria-labelledby={`${section.id}-motion-heading`} className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
            <div className="p-5 sm:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">Motion prototype · Concept media</p>
              <h4 id={`${section.id}-motion-heading`} className="mt-2 text-xl font-semibold tracking-[-0.02em]">{section.evidence.video.title}</h4>
              <p className="mt-2 max-w-[760px] text-sm leading-relaxed text-neutral-600 sm:text-base">{section.evidence.video.description}</p>
            </div>
            <div className="border-t border-neutral-200 bg-[#111] p-3 sm:p-5">
              <video
                controls
                playsInline
                preload="metadata"
                poster={section.evidence.video.poster}
                aria-label={`${section.product} ${section.evidence.video.title}`}
                className="block aspect-video w-full bg-black object-contain"
              >
                <source src={section.evidence.video.src} type="video/mp4" />
                Your browser does not support embedded video.
              </video>
            </div>
          </section>

          <section aria-labelledby={`${section.id}-allocation-heading`} className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
            <div className="p-5 sm:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">System concept · Assumed integration</p>
              <h4 id={`${section.id}-allocation-heading`} className="mt-2 text-xl font-semibold tracking-[-0.02em]">{section.evidence.board.title}</h4>
              <p className="mt-2 max-w-[800px] text-sm leading-relaxed text-neutral-600 sm:text-base">{section.evidence.board.description}</p>
            </div>
            <ZoomableImage
              src={section.evidence.board.src}
              alt={section.evidence.board.alt}
              className="border-t border-neutral-200 p-3 sm:p-5"
              maxHeightClass="max-h-[680px]"
              zoomHint="Open full board"
            />
          </section>
        </div>
      )}
    </article>
  );
}

export function PhysicalAutonomousProductGallery() {
  return (
    <section id="physical-product-interfaces" aria-labelledby="physical-product-interfaces-heading" className="space-y-8 sm:space-y-10">
      <div className="grid gap-5 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-600">06 · Physical autonomous product concepts</p>
          <h2 id="physical-product-interfaces-heading" className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Interfaces across three autonomous products</h2>
        </div>
        <p className="max-w-[660px] text-base leading-relaxed text-neutral-600 sm:text-lg lg:justify-self-end">I designed the screen experiences for three physical mobility concepts, extending the passenger journey from terminal pickup through boarding, shared travel and individual assistance.</p>
      </div>
      <div className="space-y-5 sm:space-y-7">
        {physicalProductSections.map((section) => <ProductCarousel key={section.id} section={section} />)}
      </div>
      <p className="max-w-[880px] border-l-2 border-[#111] pl-5 text-sm leading-relaxed text-neutral-600">Portfolio presentation renders of concept interfaces. They demonstrate design direction and interaction intent; they do not represent deployed airport hardware, live vehicle integrations or tested operations.</p>
    </section>
  );
}
