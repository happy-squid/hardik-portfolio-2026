import { useEffect, useRef, useState } from 'react';
import { AppShell } from '../components/AppShell';
import { Container } from '../components/Layout';
import { ProjectFooterNav } from '../components/ProjectFooterNav';
import { rentomojoDeckHref } from '../data/rentomojo';

export function RentomojoProject() {
  const viewer = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const fillsScreen = fullscreen || expanded;

  useEffect(() => {
    const element = stage.current;
    if (!element) return;

    const observer = new ResizeObserver(([entry]) => {
      element.style.setProperty('--preview-scale', String(entry.contentRect.width / 1280));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const syncFullscreen = () => setFullscreen(document.fullscreenElement === viewer.current);
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExpanded(false);
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      if (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable]')) return;

      const slide = frame.current?.contentDocument?.body;
      if (slide?.dispatchEvent(new KeyboardEvent('keydown', { key: event.key, bubbles: true, cancelable: true })) === false) {
        event.preventDefault();
      }
    };

    document.addEventListener('fullscreenchange', syncFullscreen);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('fullscreenchange', syncFullscreen);
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [expanded]);

  async function toggleFullscreen() {
    if (document.fullscreenElement === viewer.current) {
      await document.exitFullscreen();
    } else if (expanded) {
      setExpanded(false);
    } else if (viewer.current) {
      try {
        await viewer.current.requestFullscreen();
      } catch {
        setExpanded(true);
      }
    }
  }

  return (
    <AppShell>
      <Container>
        <article aria-labelledby="rentomojo-title" className="py-10 sm:py-14 lg:py-16">
          <header className="mb-6">
            <h1 id="rentomojo-title" className="text-3xl font-semibold text-[#111] sm:text-4xl lg:text-[2.75rem]">
              Designing from product view to cart
            </h1>
            <p className="mt-2 max-w-[680px] text-lg leading-relaxed text-neutral-700">
              At Rentomojo, we explored how the Baby &amp; Kids category could better serve parents comparing rentals. We prototyped motion at the category entrance, product imagery, and shoppable room scenes to give parents more context before they decided what to add to their cart.
            </p>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              <section aria-labelledby="rentomojo-explorations" className="rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 sm:px-5">
                <h2 id="rentomojo-explorations" className="text-sm font-semibold text-neutral-900">Design explorations</h2>
                <p className="mt-2 text-2xl font-semibold leading-tight">4 interactive prototypes</p>
                <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm text-neutral-700">
                  <li>6 image directions</li>
                  <li>2 banner video versions</li>
                  <li>3 tap animations</li>
                  <li>4 background treatments</li>
                  <li>4 shoppable scenes</li>
                </ul>
              </section>
              <section aria-labelledby="rentomojo-conversion" className="rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 sm:px-5">
                <h2 id="rentomojo-conversion" className="text-sm font-semibold text-neutral-900">Add-to-cart to order conversion</h2>
                <p className="mt-2 whitespace-nowrap text-2xl font-semibold leading-tight tabular-nums text-neutral-500">
                  16.7% <span aria-label="to" className="px-1 text-neutral-400">→</span> <strong className="font-semibold text-emerald-800">30.6%</strong>
                </p>
                <p className="mt-2 text-sm leading-snug text-neutral-700">
                  Best-performing layout after a month of A/B testing. Other design ideas are still being explored and tested.
                </p>
              </section>
            </div>
          </header>
          <section
            ref={viewer}
            aria-label="Interactive presentation"
            data-presentation-mode={fillsScreen ? 'fullscreen' : 'inline'}
            className={`flex scroll-mt-20 flex-col overflow-hidden bg-white [&:fullscreen]:h-dvh [&:fullscreen]:w-full ${expanded ? 'fixed inset-0 z-[60] h-dvh' : 'rounded-xl border border-neutral-200'}`}
          >
            <div className="flex shrink-0 justify-end border-b border-neutral-200 px-2 sm:px-3">
              <button
                type="button"
                data-presentation-fullscreen
                aria-label={fillsScreen ? 'Exit fullscreen' : 'Fullscreen'}
                title={fillsScreen ? 'Exit fullscreen' : 'Fullscreen'}
                onClick={toggleFullscreen}
                className="grid min-h-11 min-w-11 place-items-center rounded text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950 focus-visible:outline-2 focus-visible:-outline-offset-2"
              >
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d={fillsScreen ? 'M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6' : 'M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6'} />
                </svg>
              </button>
            </div>
            <div ref={stage} className={`relative min-h-0 w-full ${fillsScreen ? 'flex-1' : 'md:aspect-[1280/740]'}`}>
              <iframe
                ref={frame}
                title="Rentomojo Baby & Kids interactive presentation"
                src={rentomojoDeckHref}
                loading="lazy"
                onLoad={() => {
                  const deck = frame.current?.contentDocument;
                  deck?.addEventListener('keydown', event => {
                    if (event.key === 'Escape' && !event.defaultPrevented && !deck.querySelector('dialog[open]')) {
                      setExpanded(false);
                    }
                  });
                }}
                className={`block w-full ${fillsScreen ? 'h-full' : 'h-[var(--preview-slide-height,480px)] md:absolute md:top-0 md:left-0 md:h-[740px] md:w-[1280px] md:origin-top-left md:scale-[var(--preview-scale,1)]'}`}
              />
            </div>
          </section>
          <div className="mt-16 sm:mt-20">
            <ProjectFooterNav
              email="hardikmonga311@gmail.com"
              otherProjectHref="/projects/zomato-delivery"
              otherProjectTitle="Helping delivery partners find the right entrance after arrival"
              otherProjectDescription="A case study on last-hundred-meter delivery friction and rider-facing design decisions."
            />
          </div>
        </article>
      </Container>
    </AppShell>
  );
}
