import { useRef, useState, type KeyboardEvent } from 'react';
import { content, getAsset, type Scenario } from '../content';
import { InterfaceFragment } from '../primitives/InterfaceFragment';

interface ScenarioScreenRailProps {
  scenario: Scenario;
}

/** Selected-scenario interface evidence, separated from the architecture. */
export function ScenarioScreenRail({ scenario }: ScenarioScreenRailProps) {
  const items = content.screenRail.items[scenario.id];
  const railRef = useRef<HTMLOListElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  function scrollToIndex(index: number) {
    const rail = railRef.current;
    const item = rail?.children.item(index) as HTMLElement | null;
    if (!rail || !item) return;
    rail.scrollTo({
      left: item.offsetLeft - rail.offsetLeft,
      behavior: 'auto',
    });
    setCurrentIndex(index);
  }

  function updateCurrentItem() {
    const rail = railRef.current;
    if (!rail) return;
    const children = Array.from(rail.children) as HTMLElement[];
    let nearest = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;
    children.forEach((child, index) => {
      const distance = Math.abs(
        child.offsetLeft - rail.offsetLeft - rail.scrollLeft,
      );
      if (distance < nearestDistance) {
        nearest = index;
        nearestDistance = distance;
      }
    });
    setCurrentIndex(nearest);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLOListElement>) {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollToIndex(Math.min(currentIndex + 1, items.length - 1));
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollToIndex(Math.max(currentIndex - 1, 0));
    }
  }

  return (
    <section
      aria-labelledby="scenario-screen-rail-heading"
      data-testid="scenario-screen-rail"
      className="mt-12 border-t border-neutral-300 pt-8"
    >
      <div className="max-w-[680px]">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">Designed evidence</p>
        <h3 id="scenario-screen-rail-heading" className="mt-2 text-2xl font-semibold tracking-[-0.02em]">
          {content.screenRail.heading}
        </h3>
        <p
          id="scenario-screen-rail-description"
          className="mt-2 text-sm leading-relaxed text-neutral-600"
        >
          {content.screenRail.intro}
        </p>
        <p className="mt-3 text-xs leading-relaxed text-neutral-500">
          Hardik owned the passenger-facing interface design. Kiosk and vehicle-screen integration was collaborative; vehicle bodies and physical models remain team context.
        </p>
      </div>

      <ol
        ref={railRef}
        tabIndex={0}
        aria-label={`Interface screens for Scenario ${scenario.number}: ${scenario.title}`}
        aria-describedby="scenario-screen-rail-description"
        onKeyDown={handleKeyDown}
        onScroll={updateCurrentItem}
        className="relative mt-5 flex max-w-full snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111]"
      >
        {items.map((item) => {
          const asset = getAsset(item.assetId);
          const stage = content.stages.find((entry) => entry.id === item.stageId)!;
          const physical = asset.kind !== 'phone';

          return (
            <li
              id={`screen-rail-${scenario.id}-${item.assetId}`}
              data-asset-id={item.assetId}
              key={item.assetId}
              className={[
                'scroll-mt-[156px] shrink-0 snap-start rounded-[20px] border border-neutral-200 bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] sm:scroll-mt-[104px]',
                'w-[82vw] max-w-[330px] md:max-w-none',
                physical ? 'md:w-[500px]' : 'md:w-[340px]',
              ].join(' ')}
            >
              <div className="min-h-[52px]">
                <p className="text-[11px] font-medium uppercase tracking-wide text-neutral-500">
                  Stage {content.stages.findIndex((entry) => entry.id === item.stageId) + 1}
                  {' · '}
                  {stage.loopName}
                </p>
                <h4 className="mt-1 text-sm font-semibold">{asset.caption}</h4>
              </div>

              <p className="mt-3 min-h-[54px] text-sm leading-relaxed text-neutral-600">
                {item.explanation}
              </p>

              <InterfaceFragment
                assetId={item.assetId}
                className="mt-4"
                maxHeightClass={physical ? 'max-h-[360px]' : 'max-h-[580px]'}
                hideCaption
              />
            </li>
          );
        })}
      </ol>

      <p className="text-[11px] text-neutral-500">
        Swipe or scroll horizontally. Focus the rail and use Left or Right Arrow keys.
        Select any image to inspect it in the existing zoom dialog.
      </p>
    </section>
  );
}
