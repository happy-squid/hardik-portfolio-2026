import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { journey } from './journeyData';
import { journeyIcons, type JourneyIconName } from './journeyIcons';
import './name-journey.css';

const desktopQuery = '(min-width: 761px) and (hover: hover) and (pointer: fine)';
const watchDesktop = (update: () => void) => {
  const desktop = window.matchMedia(desktopQuery);
  desktop.addEventListener('change', update);
  return () => desktop.removeEventListener('change', update);
};

function JourneyIcon({ name }: { name: JourneyIconName }) {
  const rows = journeyIcons[name];
  const blocks = rows.flatMap((row, y) =>
    [...row.matchAll(/#+/g)].map(({ 0: run, index }) => `M${index} ${y}h${run.length}v1h-${run.length}z`));
  return (
    <svg className="lab-journey-icon" aria-hidden="true" width={rows[0].length * 2} height={rows.length * 2}
      viewBox={`0 0 ${rows[0].length} ${rows.length}`} fill="currentColor" shapeRendering="crispEdges">
      <path d={blocks.join('')} />
    </svg>
  );
}

type NameJourneyProps = { name: string; children: ReactNode };

/** The name and intro on the Work page. On desktop, the name also opens the journey drawer. */
export function NameJourney({ name, children }: NameJourneyProps) {
  const isDesktop = useSyncExternalStore(watchDesktop, () => window.matchMedia(desktopQuery).matches, () => false);
  if (isDesktop) return <NameWithDrawer name={name}>{children}</NameWithDrawer>;
  return <><h1 className="lab-name-heading">{name}</h1>{children}</>;
}

function NameWithDrawer({ name, children }: NameJourneyProps) {
  const [arrowIntroduced, setArrowIntroduced] = useState(false);
  const [open, setOpen] = useState(false);
  const [pointed, setPointed] = useState<number | null>(null);
  const [kept, setKept] = useState<number | null>(null);
  // The last chapter read. Its text stays while it fades out.
  const [last, setLast] = useState<number | null>(null);
  const row = useRef<HTMLDivElement>(null);
  const toggleButton = useRef<HTMLButtonElement>(null);
  const steps = useRef<(HTMLButtonElement | null)[]>([]);
  const leaveTimer = useRef<number | undefined>(undefined);
  const drawerId = useId();
  const hintId = useId();

  // Pointing at a year previews it. A clicked year is kept, and comes back when the pointer leaves.
  const active = pointed ?? kept;
  const story = journey[active ?? last ?? -1];

  const close = () => {
    window.clearTimeout(leaveTimer.current);
    setLast(active);
    setOpen(false);
    setPointed(null);
    setKept(null);
  };
  const toggle = () => {
    if (open) return close();
    setLast(null);
    setOpen(true);
  };
  const point = (index: number) => {
    window.clearTimeout(leaveTimer.current);
    setPointed(index);
    setLast(index);
  };

  useEffect(() => {
    const revealTimer = window.setTimeout(() => setArrowIntroduced(true), 2000);
    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(leaveTimer.current);
    };
  }, []);

  // A press anywhere outside the name and drawer closes it.
  useEffect(() => {
    if (!open) return;
    const pressOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !row.current?.contains(event.target)) {
        window.clearTimeout(leaveTimer.current);
        setLast(active);
        setOpen(false);
        setPointed(null);
        setKept(null);
      }
    };
    document.addEventListener('pointerdown', pressOutside);
    return () => document.removeEventListener('pointerdown', pressOutside);
  }, [open, active]);

  const leaveDrawer = () => {
    window.clearTimeout(leaveTimer.current);
    leaveTimer.current = window.setTimeout(() => {
      const usingKeyboard = steps.current.some(step => step?.matches(':focus-visible'));
      if (!usingKeyboard) setPointed(null);
    }, 160);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && open) {
      close();
      toggleButton.current?.focus();
      return;
    }
    const index = steps.current.findIndex(step => step === event.target);
    if (index < 0) return;
    const end = journey.length - 1;
    const next = ({ ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: end } as Record<string, number>)[event.key];
    if (next === undefined) return;
    event.preventDefault();
    steps.current[Math.max(0, Math.min(end, next))]?.focus();
  };

  return (
    <div className="lab-journey" data-open={open} data-arrow-introduced={arrowIntroduced}
      data-reading={active !== null} data-kept={kept !== null} onKeyDown={onKeyDown}>
      <div className="lab-journey-row" ref={row}>
        <h1 className="lab-name-heading">
          <button className="lab-journey-toggle" type="button" ref={toggleButton} aria-expanded={open}
            aria-controls={drawerId} aria-describedby={hintId} onClick={toggle}>
            {name}
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M2 11h17M12.5 4.5 19 11l-6.5 6.5" />
            </svg>
          </button>
        </h1>
        <span className="sr-only" id={hintId}>{open ? 'Hides' : 'Shows'} my design journey.</span>
        <div className="lab-journey-drawer" id={drawerId} role="group" aria-label="My design journey" inert={!open}
          onPointerLeave={leaveDrawer}
          onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setPointed(null); }}>
          <div className="lab-journey-tray">
            {journey.map((step, index) => (
              <button className="lab-journey-step" type="button" key={step.when} ref={node => { steps.current[index] = node; }}
                tabIndex={index === (active ?? last ?? 0) ? 0 : -1} data-active={index === active} aria-pressed={index === kept}
                aria-label={`${step.when}: ${step.title}`}
                onPointerEnter={() => point(index)} onFocus={() => point(index)}
                onClick={() => setKept(current => current === index ? null : index)}>
                <span className="lab-journey-label">{step.label}</span>
                <JourneyIcon name={step.icon} />
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="lab-journey-words">
        {children}
        <p className="lab-journey-story" aria-live="polite">
          {story && <><strong>{story.when} · {story.title}</strong>{story.text}</>}
        </p>
      </div>
    </div>
  );
}
