import { ZoomableImage } from './ZoomableImage';

export function FinalExperiencePreview() {
  return (
    <section id="final-experience-preview" aria-labelledby="final-experience-preview-heading" className="space-y-8 sm:space-y-10">
      <div className="grid gap-5 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-600">04 · Final experience</p>
          <h2 id="final-experience-preview-heading" className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            A disruption becomes a coordinated next step
          </h2>
        </div>
        <p className="max-w-[650px] text-base leading-relaxed text-neutral-600 sm:text-lg lg:justify-self-end">
          The final concept turns a conversational response into an action surface: status, wayfinding and assistance appear together when the passenger needs them.
        </p>
      </div>

      <div className="grid overflow-hidden rounded-[28px] bg-[#111] text-white lg:grid-cols-[0.78fr_1.22fr]">
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-400">Portfolio presentation composite · original thesis interfaces</p>
            <h3 className="mt-4 max-w-[430px] text-3xl font-semibold tracking-[-0.03em] text-white">One passenger request can expose several connected actions</h3>
            <p className="mt-4 max-w-[470px] text-sm leading-relaxed text-neutral-300">
              The interface is not presented as autonomous intelligence or a deployed integration. It is a designed passenger-facing response built around assumed context sources.
            </p>
          </div>
          <p className="mt-8 border-t border-neutral-700 pt-5 text-xs leading-relaxed text-neutral-400">
            Flight, route and service availability shown in the interface are scenario data.
          </p>
        </div>
        <div className="flex items-center justify-center bg-[#f4f4f1] p-5 sm:p-8">
          <ZoomableImage
            src="/projects/airport-amr/screens/genui-conversation-flow.png"
            alt="A phone presentation showing a conversational response that combines flight status, route guidance and wheelchair assistance."
            className="w-full max-w-[540px]"
            maxHeightClass="max-h-[680px]"
          />
        </div>
      </div>
    </section>
  );
}
