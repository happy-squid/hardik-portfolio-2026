import type { AirportProjectData } from '../data/airport';
import { ZoomableImage } from './ZoomableImage';

const QUICK_READ_STOPS = [
  ['Interactive GenUI', '#genui-experience'],
  ['Deviation map', '#passenger-deviation-map'],
  ['Personalised screens', '#personalised-screens'],
  ['Business evaluation', '#business-evaluation'],
  ['Dependencies', '#system-dependencies'],
  ['Physical concepts', '#physical-product-interfaces'],
  ['Research', '#research-library'],
  ['Validation and limits', '#validation-roadmap'],
] as const;

export function AirportProjectOverview({ project }: { project: AirportProjectData }) {
  return (
    <section id="project-snapshot" aria-labelledby="project-snapshot-heading" className="space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">Project snapshot</p>
        <h2 id="project-snapshot-heading" className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
          The project in 30 seconds
        </h2>
      </div>

      <dl className="grid gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white p-5 sm:p-6">
          <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">Problem</dt>
          <dd className="mt-3 text-sm leading-relaxed text-neutral-700">
            Passengers assemble next steps from boards, signs, staff and apps—especially when plans change.
          </dd>
        </div>
        <div className="bg-white p-5 sm:p-6">
          <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">My role</dt>
          <dd className="mt-3 text-sm leading-relaxed text-neutral-700">{project.metadata.role}</dd>
        </div>
        <div className="bg-white p-5 sm:p-6">
          <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">I owned</dt>
          <dd className="mt-3 text-sm leading-relaxed text-neutral-700">
            GenUI direction, service architecture, interface hierarchy, kiosk and vehicle-screen interaction design.
          </dd>
        </div>
        <div className="bg-[#111] p-5 text-white sm:p-6">
          <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-400">Design objective</dt>
          <dd className="mt-3 text-sm leading-relaxed text-neutral-100">{project.valueAdded.statement}</dd>
        </div>
      </dl>

      <nav aria-label="Guided quick read" className="overflow-hidden rounded-[24px] bg-[#111] p-5 text-white sm:p-7">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-400">Guided quick read</p><h3 className="mt-2 text-xl font-semibold text-white">Eight stops for the essential case</h3></div>
          <p className="text-xs text-neutral-400">~3 minutes · Full case continues below</p>
        </div>
        <ol className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-neutral-700 sm:grid-cols-3">
          {QUICK_READ_STOPS.map(([label, href], index) => (
            <li key={href} className="bg-neutral-900">
              <a href={href} className="flex min-h-20 flex-col justify-between p-4 text-sm font-semibold text-white hover:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white">
                <span className="text-[11px] text-neutral-400">0{index + 1}</span><span>{label}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {project.context && (
        <div className="grid overflow-hidden rounded-[24px] bg-[#f4f4f1] lg:grid-cols-[1.35fr_0.65fr]">
          <ZoomableImage
            src={project.context.media.src}
            alt={project.context.media.alt}
            className="min-h-full"
            objectFit="cover"
            zoomHint={false}
          />
          <div className="flex flex-col justify-center p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">Collaboration boundary</p>
            <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em]">Passenger experience inside a team mobility system</h3>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600">{project.collaborationNote}</p>
            <p className="mt-5 border-t border-neutral-300 pt-4 text-xs leading-relaxed text-neutral-500">
              Vehicle bodies and physical models are team context. Screen integration was collaborative.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
