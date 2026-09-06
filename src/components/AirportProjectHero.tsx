import type { AirportProjectData } from '../data/airport';

export function AirportProjectHero({ project }: { project: AirportProjectData }) {
  return (
    <section aria-label="Project overview" className="space-y-8 sm:space-y-10">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(260px,0.5fr)] lg:items-end">
        <div className="max-w-[800px]">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
            Product designer · AI-native and phygital interaction · Thesis
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-[#111] sm:text-5xl lg:text-[4rem] lg:leading-[1.02]">
            {project.title}
          </h1>
          {project.subtitle && (
            <p className="mt-5 max-w-[720px] text-lg leading-relaxed text-neutral-600 sm:text-xl">
              {project.subtitle}
            </p>
          )}
          <ul aria-label="Project highlights" className="mt-6 flex flex-wrap gap-2">
            {['Passenger Interaction Designer', 'GenUI · Kiosk · Vehicle UI', 'Thesis project'].map((item) => (
              <li key={item} className="rounded-full border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-600">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <aside className="border-l-2 border-[#111] pl-5 lg:mb-1" aria-label="Core design idea">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
            Core idea
          </p>
          <p className="mt-2 text-sm leading-relaxed text-neutral-700">
            When the journey changes, surface one relevant action and return the passenger to a clear next step.
          </p>
        </aside>
      </div>

      <figure className="relative overflow-hidden rounded-[24px] bg-neutral-100 sm:rounded-[32px]">
        <img
          src={project.hero.src}
          alt={project.hero.alt}
          loading="eager"
          fetchPriority="high"
          className="aspect-[4/3] w-full object-cover"
        />
        <figcaption className="relative mx-3 -mt-3 mb-3 rounded-2xl bg-black/75 px-4 py-3 text-xs leading-relaxed text-white backdrop-blur-sm sm:absolute sm:bottom-5 sm:left-5 sm:right-auto sm:m-0 sm:max-w-[390px] sm:text-sm">
          Passenger-service interface system spanning flight context, navigation, mobility, assistance, dining and shopping touchpoints.
        </figcaption>
      </figure>

      <ol className="grid gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 sm:grid-cols-3" aria-label="Core experience logic">
        {[
          ['01', 'Context changes', 'Gate, time, location or passenger need'],
          ['02', 'One action becomes relevant', 'Navigate, request, discover or ride'],
          ['03', 'The journey stays clear', 'Return to a next step toward boarding'],
        ].map(([number, title, text]) => (
          <li key={number} className="flex gap-4 bg-white p-4 sm:block sm:p-5">
            <span className="text-xs font-semibold text-neutral-600">{number}</span>
            <div><p className="text-sm font-semibold sm:mt-4">{title}</p><p className="mt-1 text-xs leading-relaxed text-neutral-500">{text}</p></div>
          </li>
        ))}
      </ol>
    </section>
  );
}
