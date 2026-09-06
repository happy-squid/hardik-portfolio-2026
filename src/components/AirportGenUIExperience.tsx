import { useRef, useState, type UIEvent } from 'react';
import airportTerminalIllustration from '../assets/airport-terminal-illustration.webp';
import { AirportFlightInformationPrototype } from './AirportFlightInformationPrototype';
import {
  AirportFoodShoppingPrototype,
  AirportNavigationMobilityPrototype,
  type FoodStage,
  type NavigationStage,
} from './AirportSecondaryGenUIPrototypes';

type PathId = 'flight' | 'navigation' | 'food';

interface GenUIPath {
  id: PathId;
  label: string;
  title: string;
  summary: string;
}

const paths: GenUIPath[] = [
  {
    id: 'flight',
    label: 'Flight information',
    title: 'Flight context and journey changes',
    summary: 'Four thesis states become one working ChatGPT conversation, with a labelled flight-details step between entry and confirmation.',
  },
  {
    id: 'navigation',
    label: 'Navigation & mobility',
    title: 'From active guidance to an airport ride',
    summary: 'Route guidance, vehicle choice, confirmation, tracking and the ride now connect through their original in-screen controls and one labelled pickup-match step.',
  },
  {
    id: 'food',
    label: 'Food & shopping',
    title: 'Use dwell time without losing flight context',
    summary: 'Restaurant discovery, venue detail and gift suggestions are rebuilt as working UI, while menu and product responses remain bounded to the evidence.',
  },
];

function ArrowIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {direction === 'left' ? <path d="M15 5 8 12l7 7" /> : <path d="m9 5 7 7-7 7" />}
    </svg>
  );
}

function SwipeIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 7 4 11l4 4M16 7l4 4-4 4M5 11h14" />
    </svg>
  );
}

export function AirportGenUIExperience() {
  const railRef = useRef<HTMLDivElement>(null);
  const scrollFrame = useRef<number | null>(null);
  const [activePathIndex, setActivePathIndex] = useState(0);
  const [navigationStage, setNavigationStage] = useState<NavigationStage>('route');
  const [foodStage, setFoodStage] = useState<FoodStage>('discovery');
  const activePath = paths[activePathIndex];

  function scrollToPath(pathIndex: number) {
    const boundedIndex = Math.max(0, Math.min(paths.length - 1, pathIndex));
    const path = paths[boundedIndex];
    const rail = railRef.current;
    const card = rail?.querySelector<HTMLElement>(`[data-genui-path="${path.id}"]`);
    setActivePathIndex(boundedIndex);
    if (!rail || !card) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    rail.scrollTo({ left: card.offsetLeft, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  function openNavigation(stage: NavigationStage) {
    setNavigationStage(stage);
    scrollToPath(1);
  }

  function openFood(stage: FoodStage) {
    setFoodStage(stage);
    scrollToPath(2);
  }

  function trackVisiblePath(event: UIEvent<HTMLDivElement>) {
    if (scrollFrame.current !== null) window.cancelAnimationFrame(scrollFrame.current);
    const rail = event.currentTarget;
    scrollFrame.current = window.requestAnimationFrame(() => {
      const cards = Array.from(rail.querySelectorAll<HTMLElement>('[data-genui-path]'));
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
      setActivePathIndex(closestIndex);
    });
  }

  return (
    <section id="genui-experience" aria-labelledby="genui-experience-heading" className="scroll-mt-6 space-y-8">
      <div className="grid gap-5 lg:grid-cols-[0.74fr_1.26fr] lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-600">01 · Interactive GenUI</p>
          <h2 id="genui-experience-heading" className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">One flight context, three useful paths</h2>
        </div>
        <p className="max-w-[640px] text-base leading-relaxed text-neutral-600 sm:text-lg lg:justify-self-end">
          Operate every path directly inside its ChatGPT phone. The original flight, navigation, mobility, food and shopping states stay connected without an external screen sequencer.
        </p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3 text-[#4B5563]">
          <SwipeIcon />
          <p className="text-xs font-semibold uppercase tracking-[0.14em]">Swipe paths<span className="hidden sm:inline"> · next path remains in view</span></p>
        </div>
        <p className="shrink-0 text-xs tabular-nums text-neutral-500" aria-live="polite">
          {String(activePathIndex + 1).padStart(2, '0')} / {String(paths.length).padStart(2, '0')} · {activePath.label}
        </p>
      </div>

      <div className="relative" aria-roledescription="carousel" aria-label="Interactive GenUI paths">
        <div ref={railRef} onScroll={trackVisiblePath} className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {paths.map((path, pathIndex) => (
            <article
              key={path.id}
              data-genui-path={path.id}
              aria-label={`${pathIndex + 1} of ${paths.length}: ${path.label}`}
              aria-current={activePathIndex === pathIndex ? 'true' : undefined}
              className="relative w-[calc(100%_-_44px)] shrink-0 snap-start overflow-hidden rounded-[28px] border border-neutral-700 bg-[#0A0A0A] text-white max-[350px]:w-[calc(100%_-_24px)] sm:w-[calc(100%_-_88px)] lg:grid lg:w-[calc(100%_-_112px)] lg:grid-cols-[minmax(260px,0.8fr)_minmax(334px,1fr)]"
              style={{ fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif" }}
            >
              <div className="grid gap-5 border-b border-[#303238] p-5 sm:p-7 lg:flex lg:flex-col lg:justify-start lg:border-b-0 lg:border-r lg:p-8 xl:p-10">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9CA3AF] lg:text-[10px]">Path {String(pathIndex + 1).padStart(2, '0')} · Interactive reconstruction</p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl lg:text-[26px] xl:text-[28px]">{path.title}</h3>
                </div>
                <p className="max-w-[620px] text-sm leading-relaxed text-[#9CA3AF] lg:max-w-[320px] lg:text-[13px]">{path.summary}</p>
              </div>

              <div
                className="bg-[#1F1F1F] bg-cover bg-center bg-no-repeat p-4 max-[350px]:p-2 sm:p-7 lg:flex lg:items-start lg:justify-center lg:p-8"
                style={{ backgroundImage: `linear-gradient(rgba(8, 12, 22, 0.36), rgba(8, 12, 22, 0.52)), url(${airportTerminalIllustration})` }}
              >
                <div className="w-full lg:mx-auto lg:max-w-[270px]">
                  {path.id === 'flight' && (
                    <AirportFlightInformationPrototype
                      onOpenNavigation={(screenIndex) => openNavigation(screenIndex === 0 ? 'route' : 'vehicles')}
                      onOpenFood={(screenIndex) => openFood(screenIndex === 2 ? 'gifts' : 'discovery')}
                    />
                  )}
                  {path.id === 'navigation' && (
                    <AirportNavigationMobilityPrototype stage={navigationStage} onStageChange={setNavigationStage} onOpenFood={openFood} />
                  )}
                  {path.id === 'food' && (
                    <AirportFoodShoppingPrototype stage={foodStage} onStageChange={setFoodStage} />
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <button type="button" onClick={() => scrollToPath(activePathIndex - 1)} disabled={activePathIndex === 0} aria-label="Previous GenUI path" className="absolute left-2 top-[310px] z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#4B5563] bg-[#0A0A0A] text-white shadow-xl transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] disabled:pointer-events-none disabled:opacity-0 min-[480px]:top-[220px] sm:left-3 lg:top-1/2"><ArrowIcon direction="left" /></button>
        <button type="button" onClick={() => scrollToPath(activePathIndex + 1)} disabled={activePathIndex === paths.length - 1} aria-label="Next GenUI path" className="absolute right-2 top-[310px] z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#4B5563] bg-[#0A0A0A] text-white shadow-xl transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] disabled:pointer-events-none disabled:opacity-0 min-[480px]:top-[220px] sm:right-3 lg:top-1/2"><ArrowIcon direction="right" /></button>
      </div>

      <p className="text-xs leading-relaxed text-neutral-500">
        Twelve original thesis states are rebuilt interactively. Flight details and pickup matching are labelled new portfolio completion steps; the Group Pod continuation is a labelled completion variant. Media crops preserve original map, vehicle, venue and product evidence. Scenario values and integrations remain design assumptions rather than deployment claims.
      </p>
    </section>
  );
}
