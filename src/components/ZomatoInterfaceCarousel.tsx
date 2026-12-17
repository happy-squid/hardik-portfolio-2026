import { useRef } from 'react';
import { CaseStudySection } from './CaseStudySection';
import { ZoomableImage } from './ZoomableImage';
import { zomatoInterfaceScreens } from '../data/zomatoInterface';

export function ZomatoInterfaceCarousel() {
  const rail = useRef<HTMLDivElement>(null);
  function move(direction: number) {
    const element = rail.current;
    if (!element) return;
    const card = element.firstElementChild as HTMLElement | null;
    element.scrollBy({ left: direction * ((card?.offsetWidth ?? 320) + 24), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  return (
    <CaseStudySection id="interface-decisions" heading="Inside the Community Landmarks interface" lead="Four screens show how arrival guidance, shared references and contribution fit together. The rationale below explains the intended behavior; it is not a measured usability result.">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-neutral-600">Scroll to explore · select a screen to zoom</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => move(-1)} aria-label="Previous interface screen" className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">←</button>
          <button type="button" onClick={() => move(1)} aria-label="Next interface screen" className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">→</button>
        </div>
      </div>
      <div ref={rail} role="region" aria-label="Interface screens and design rationale" tabIndex={0} onKeyDown={event => { if (event.target === event.currentTarget && ['ArrowLeft', 'ArrowRight'].includes(event.key)) { event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1); } }} className="flex snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain pb-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
        {zomatoInterfaceScreens.map((screen, index) => (
          <article key={screen.file} className="w-[calc(100%_-_32px)] max-w-[340px] shrink-0 snap-start sm:w-[320px]">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-500">0{index + 1} · Interface detail</p>
            <ZoomableImage src={`/projects/zomato/interface/${screen.file}`} alt={screen.alt} zoomHint={false} />
            <h3 className="mt-5 text-xl font-semibold">{screen.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-neutral-700"><strong className="font-semibold">Interface decision.</strong> {screen.decision}</p>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600"><strong className="font-semibold">Why it may help.</strong> {screen.psychology}</p>
          </article>
        ))}
      </div>
    </CaseStudySection>
  );
}
