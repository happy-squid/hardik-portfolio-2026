import { ZoomableImage } from './ZoomableImage';

const REFLECTION_IMAGES = [
  {
    src: '/projects/airport-amr/reflection/team-process-context.webp',
    alt: 'Four members of the project team together during the thesis process.',
    label: 'Team context',
    title: 'Building the direction together',
    caption: 'A moment from the collaborative thesis process behind the shared mobility-system proposal.',
  },
  {
    src: '/projects/airport-amr/reflection/journey-map-critique.webp',
    alt: 'Project team presenting a journey-break map on a large screen during a critique session.',
    label: 'Critique and synthesis',
    title: 'Making the journey breaks visible',
    caption: 'Presenting the journey-break framing during a project critique session helped move the work from isolated services toward a connected passenger experience.',
  },
] as const;

export function ProjectReflectionSection() {
  return (
    <section id="project-reflection" aria-labelledby="project-reflection-heading" className="space-y-8 sm:space-y-10">
      <div className="grid gap-5 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-600">08 · Project reflection</p>
          <h2 id="project-reflection-heading" className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            What this project changed in how I design systems
          </h2>
        </div>
        <div className="max-w-[680px] space-y-4 text-base leading-relaxed text-neutral-600 sm:text-lg lg:justify-self-end">
          <p>
            The project began with secondary-service touchpoints and became an exercise in continuity: helping a passenger understand what changed, act once and return to the journey. The key shift was moving from isolated screens and vehicle concepts to a coordinated service layer across phone, kiosk and mobility interfaces.
          </p>
          <p>
            The process also made the limits clearer. Strong interface concepts still depend on reliable operational data, accountable handoffs and testing under real airport pressure. If I continued the work, I would pilot one bounded recovery moment before expanding the system.
          </p>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {REFLECTION_IMAGES.map((image) => (
          <article key={image.src} className="overflow-hidden rounded-[24px] border border-neutral-200 bg-white">
            <ZoomableImage
              src={image.src}
              alt={image.alt}
              className="border-b border-neutral-200 bg-[#f4f4f1] p-3 sm:p-4"
              maxHeightClass="max-h-[560px]"
              zoomHint="Open full process image"
            />
            <div className="p-5 sm:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">{image.label}</p>
              <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-[#111]">{image.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{image.caption}</p>
            </div>
          </article>
        ))}
      </div>

      <p className="rounded-2xl bg-[#f4f4f1] px-5 py-4 text-sm leading-relaxed text-neutral-600">
        <span className="font-semibold text-neutral-800">Reflection boundary.</span> These images document team process and critique; they do not evidence passenger testing, airport approval, deployment or measured outcomes.
      </p>
    </section>
  );
}
