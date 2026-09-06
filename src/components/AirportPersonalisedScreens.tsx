import { useRef, useState, type KeyboardEvent, type UIEvent } from 'react';
import { airportPersonalisedScreens } from '../data/airportPersonalisedScreens';

export function AirportPersonalisedScreens() {
  const railRef = useRef<HTMLDivElement>(null);
  const scrollFrame = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function scrollToScreen(index: number) {
    const boundedIndex = Math.max(0, Math.min(airportPersonalisedScreens.length - 1, index));
    const screen = airportPersonalisedScreens[boundedIndex];
    const rail = railRef.current;
    const card = rail?.querySelector<HTMLElement>(`[data-personalised-screen="${screen.id}"]`);

    setActiveIndex(boundedIndex);
    if (!rail || !card) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    rail.scrollTo({ left: card.offsetLeft, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  function trackVisibleScreen(event: UIEvent<HTMLDivElement>) {
    if (scrollFrame.current !== null) window.cancelAnimationFrame(scrollFrame.current);
    const rail = event.currentTarget;

    scrollFrame.current = window.requestAnimationFrame(() => {
      const cards = Array.from(rail.querySelectorAll<HTMLElement>('[data-personalised-screen]'));
      const viewportCenter = rail.scrollLeft + rail.clientWidth / 2;
      let closestIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      cards.forEach((card, index) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const distance = Math.abs(cardCenter - viewportCenter);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveIndex(closestIndex);
    });
  }

  function handleRailKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollToScreen(activeIndex - 1);
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollToScreen(activeIndex + 1);
    }
  }

  return (
    <section id="personalised-screens" aria-labelledby="personalised-screens-heading" className="scroll-mt-6 space-y-8 sm:space-y-10">
      <div className="grid gap-5 lg:grid-cols-[0.74fr_1.26fr] lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-600">03 · Personalised response scenarios</p>
          <h2 id="personalised-screens-heading" className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            Personalisation should change the next action, not just the copy
          </h2>
        </div>
        <p className="max-w-[660px] text-base leading-relaxed text-neutral-600 sm:text-lg lg:justify-self-end">
          Six concept screens explore how opt-in context could shape one useful suggestion around trip purpose, saved intent, access needs, timing, family needs and destination—without outranking the passenger’s route to boarding.
        </p>
      </div>

      <div
        ref={railRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Personalised airport response screens"
        tabIndex={0}
        onKeyDown={handleRailKeyDown}
        onScroll={trackVisibleScreen}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pb-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-6"
      >
        {airportPersonalisedScreens.map((screen, index) => (
          <article
            key={screen.id}
            data-personalised-screen={screen.id}
            aria-label={`${index + 1} of ${airportPersonalisedScreens.length}: ${screen.title}`}
            aria-current={activeIndex === index ? 'true' : undefined}
            className="w-[230px] shrink-0 snap-start sm:w-[245px] lg:w-[260px]"
          >
            <h3 className="mb-3 text-sm font-semibold tracking-[-0.01em] text-neutral-700">{screen.title}</h3>
            <img src={screen.src} alt={screen.alt} width="393" height="852" loading="lazy" decoding="async" className="block h-auto w-full" />
          </article>
        ))}
      </div>
    </section>
  );
}
