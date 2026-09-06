import { useLayoutEffect, useRef, useState, type FormEvent } from 'react';

type FlightStage = 'entry' | 'details' | 'confirmed' | 'gate-change' | 'arrived';

interface AirportFlightInformationPrototypeProps {
  onOpenNavigation: (screenIndex: number) => void;
  onOpenFood: (screenIndex: number) => void;
}

type FlightIconName =
  | 'arrow-up'
  | 'bag'
  | 'belt'
  | 'check'
  | 'clock'
  | 'face'
  | 'food'
  | 'location'
  | 'menu'
  | 'navigation'
  | 'plane'
  | 'plus'
  | 'pod'
  | 'warning';

const STAGE_META: Record<FlightStage, { label: string; provenance: string }> = {
  entry: { label: '1.1 · Entry', provenance: 'Rebuilt from original thesis screen' },
  details: { label: 'Flight details', provenance: 'New portfolio completion step' },
  confirmed: { label: '1.2 · Flight Confirmed', provenance: 'Rebuilt from original thesis screen' },
  'gate-change': { label: '1.4 · Gate Change', provenance: 'Rebuilt from original thesis screen' },
  arrived: { label: '1.6 · Arrived', provenance: 'Rebuilt from original thesis screen' },
};

function FlightIcon({ name, className = 'h-4 w-4' }: { name: FlightIconName; className?: string }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} {...common}>
      {name === 'arrow-up' && <><path d="m7 11 5-5 5 5" /><path d="M12 18V6" /></>}
      {name === 'bag' && <><path d="M6 8h12l1 11H5L6 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>}
      {name === 'belt' && <><rect x="6" y="5" width="12" height="14" rx="2" /><path d="M9 5V3h6v2M9 9h6" /></>}
      {name === 'check' && <path d="m5 12 4 4L19 6" />}
      {name === 'clock' && <><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3 2" /></>}
      {name === 'face' && <><path d="M7 3H4a1 1 0 0 0-1 1v3M17 3h3a1 1 0 0 1 1 1v3M7 21H4a1 1 0 0 1-1-1v-3M17 21h3a1 1 0 0 0 1-1v-3" /><circle cx="12" cy="10" r="3" /><path d="M7.5 18a5 5 0 0 1 9 0" /></>}
      {name === 'food' && <><path d="M7 3v7M4 3v5a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2V3M6.5 10v11M15 3v18M15 3c3 2 4 5 4 8h-4" /></>}
      {name === 'location' && <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>}
      {name === 'menu' && <><path d="M5 7h14M5 12h14M5 17h14" /></>}
      {name === 'navigation' && <path d="m4 11 16-7-7 16-2-7-7-2Z" />}
      {name === 'plane' && <path d="m3 13 7-2 3-8 2 1-1 7 6 3-1.5 1.5-5-1-3 6-1.5-.5 1-6-6-1Z" />}
      {name === 'plus' && <><path d="M12 5v14M5 12h14" /></>}
      {name === 'pod' && <><path d="M5 16h14l-1.5-6a3 3 0 0 0-3-2h-5a3 3 0 0 0-3 2L5 16Z" /><path d="M7 16v2M17 16v2M7 12h10" /></>}
      {name === 'warning' && <><path d="M12 3 2.8 20h18.4L12 3Z" /><path d="M12 9v5M12 17.5v.1" /></>}
    </svg>
  );
}

function StatusBar({ time }: { time: string }) {
  return (
    <div className="flex h-11 items-center justify-between bg-[#f7f7f8] px-5 text-[15px] font-semibold text-black">
      <span>{time}</span>
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="flex gap-[2px]"><i className="h-[7px] w-[7px] rounded-full bg-black" /><i className="h-[7px] w-[7px] rounded-full bg-black" /><i className="h-[7px] w-[7px] rounded-full bg-black" /></span>
        <svg viewBox="0 0 18 12" className="h-3 w-[18px] fill-black"><path d="M1 4.4A12 12 0 0 1 17 4.4L15.3 6A9.5 9.5 0 0 0 2.7 6L1 4.4Zm3.2 3A7.2 7.2 0 0 1 13.8 7.4L12 9a4.8 4.8 0 0 0-6 0L4.2 7.4ZM7.7 10a2 2 0 0 1 2.6 0L9 11.2 7.7 10Z" /></svg>
        <span className="relative h-[11px] w-[18px] rounded-[2px] border border-black"><i className="absolute inset-[2px] bg-black" /><i className="absolute -right-[3px] top-[3px] h-[5px] w-[2px] rounded-r bg-black" /></span>
      </div>
    </div>
  );
}

function ChatHeader() {
  return (
    <div className="flex h-[54px] items-center border-b border-[#e5e5e5] bg-white px-3">
      <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full text-black">
        <FlightIcon name="menu" className="h-[19px] w-[19px]" />
      </span>
      <p className="ml-1 text-[18px] font-semibold tracking-[-0.02em] text-black">ChatGPT <span className="text-[13px] font-normal text-[#9CA3AF]">4o ›</span></p>
    </div>
  );
}

function Composer() {
  return (
    <div className="flex h-[70px] items-center gap-2 border-t border-[#e5e5e5] bg-white px-3">
      <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d8d8d8] text-[#9CA3AF]">
        <FlightIcon name="plus" className="h-[18px] w-[18px]" />
      </span>
      <div className="flex h-10 flex-1 items-center rounded-full border border-[#d8d8d8] bg-[#f7f7f8] px-4 text-[14px] text-[#9CA3AF]">Ask anything</div>
      <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black text-white">
        <FlightIcon name="arrow-up" className="h-[19px] w-[19px]" />
      </span>
    </div>
  );
}

function SourceAction({ icon, children, onClick }: { icon: FlightIconName; children: React.ReactNode; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex h-11 w-full items-center gap-2 rounded-[12px] bg-white px-3 text-left text-[13px] font-semibold text-black transition-colors hover:bg-[#f7f7f8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">
      <FlightIcon name={icon} className="h-4 w-4 shrink-0" />
      <span>{children}</span>
    </button>
  );
}

function EntryState({ onEnterDetails }: { onEnterDetails: () => void }) {
  return (
    <div className="flex h-full flex-col justify-end px-4 pb-5">
      <p className="mb-3 text-[15px] leading-[1.45] text-[#111]">Welcome to BLR Airport. Share your flight details<br />and I'll keep you updated throughout your journey.</p>
      <div className="space-y-2" style={{ fontFamily: "'Barlow Semi Condensed', system-ui, sans-serif" }}>
        <SourceAction icon="plane" onClick={onEnterDetails}>Enter Flight Number</SourceAction>
        <SourceAction icon="face" onClick={onEnterDetails}>DigiYatra Face Scan</SourceAction>
      </div>
    </div>
  );
}

function FlightDetailsState({ onSubmit }: { onSubmit: () => void }) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <div className="h-full px-4 py-5">
      <p className="text-[15px] leading-[1.45] text-[#111]">Enter your flight details and I’ll look up the journey.</p>
      <form onSubmit={submit} className="mt-4 rounded-[18px] bg-white p-4 shadow-[0_8px_24px_rgba(0,0,0,0.04)]" style={{ fontFamily: "'Barlow Semi Condensed', system-ui, sans-serif" }}>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#9CA3AF]"><FlightIcon name="plane" /><span className="text-[12px] font-medium">Flight details</span></div>
          <span className="rounded-md bg-[#fff7dc] px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.08em] text-[#9b7411]">Confirm</span>
        </div>
        <label className="block text-[11px] font-medium text-[#4B5563]">Flight number
          <input name="flight" defaultValue="AI 505" className="mt-1 h-11 w-full rounded-[10px] border border-[#d7d7d7] bg-[#f7f7f8] px-3 text-[15px] font-semibold text-black outline-none focus:border-[#D4AF37]" />
        </label>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <label className="block text-[11px] font-medium text-[#4B5563]">Destination
            <input name="destination" defaultValue="Delhi" className="mt-1 h-11 w-full rounded-[10px] border border-[#d7d7d7] bg-[#f7f7f8] px-3 text-[14px] text-black outline-none focus:border-[#D4AF37]" />
          </label>
          <label className="block text-[11px] font-medium text-[#4B5563]">Departure
            <input name="departure" defaultValue="2:30 pm" className="mt-1 h-11 w-full rounded-[10px] border border-[#d7d7d7] bg-[#f7f7f8] px-3 text-[14px] text-black outline-none focus:border-[#D4AF37]" />
          </label>
        </div>
        <button type="submit" className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-[12px] bg-black text-[14px] font-semibold text-[#D4AF37] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]">
          <FlightIcon name="check" /> Use these details
        </button>
      </form>
    </div>
  );
}

function FlightConfirmedState({ onOpenNavigation, onOpenFood, onSkip }: { onOpenNavigation: () => void; onOpenFood: (screenIndex: number) => void; onSkip: () => void }) {
  return (
    <div className="h-full overflow-y-auto px-4 pb-4 pt-3">
      <div className="ml-auto max-w-[280px] rounded-[18px_18px_4px_18px] bg-[#eeeeee] px-4 py-3 text-[14px] leading-[1.25] text-[#111]">I'm flying AI 505 to Delhi today at<br />2:30pm</div>
      <p className="mt-4 text-[15px] leading-[1.45] text-[#111]">Found it — your flight is on time.<br />Your Boarding Time is <strong>1:30 pm</strong> from Gate <strong>B22.</strong></p>
      <section className="mt-3 overflow-hidden rounded-[18px] bg-[#dedede]" style={{ fontFamily: "'Barlow Semi Condensed', system-ui, sans-serif" }}>
        <div className="bg-[#050505] p-4 text-white">
          <div className="flex items-center gap-2 text-[#9CA3AF]"><FlightIcon name="plane" /><span className="text-[12px]">IndiGo</span></div>
          <div className="mt-4 grid grid-cols-[1fr_1.2fr_1fr] items-center gap-3">
            <div><p className="text-[26px] font-bold leading-none">BLR</p><p className="mt-2 text-[12px] text-[#9CA3AF]">14:30</p></div>
            <div>
              <div className="relative h-px bg-[#4B5563]"><FlightIcon name="plane" className="absolute left-1/2 top-1/2 h-[14px] w-[14px] -translate-x-1/2 -translate-y-1/2 bg-[#050505] text-[#9CA3AF]" /></div>
              <p className="mt-2 text-center text-[11px] font-semibold text-[#D4AF37]">2h 45m</p>
            </div>
            <div className="text-right"><p className="text-[26px] font-bold leading-none">DEL</p><p className="mt-2 text-[12px] text-[#9CA3AF]">17:15</p></div>
          </div>
          <div className="mt-3 flex items-end justify-between gap-3">
            <p className="text-[11px] text-[#9CA3AF]">Gate <strong className="text-[#D4AF37]">B22</strong> · T1 · Seat 14A</p>
            <span className="rounded-full bg-[#14532d] px-3 py-1 text-[10px] font-semibold text-[#86efac]">On Time</span>
          </div>
        </div>
        <div className="space-y-2 p-4 pt-3">
          <p className="mb-1 text-[12px] font-semibold text-[#111]">Would You like to?</p>
          <SourceAction icon="navigation" onClick={onOpenNavigation}>Go to the Boarding Gate: B22</SourceAction>
          <SourceAction icon="food" onClick={() => onOpenFood(0)}>Food and Dine</SourceAction>
          <SourceAction icon="bag" onClick={() => onOpenFood(2)}>Explore Duty Free Shopping</SourceAction>
          <button type="button" onClick={onSkip} className="mx-auto block min-h-11 px-4 text-[10px] font-semibold underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-black">SKIP</button>
        </div>
      </section>
    </div>
  );
}

function GateChangeState({ onOpenNavigation, onShowArrival }: { onOpenNavigation: (screenIndex: number) => void; onShowArrival: () => void }) {
  return (
    <div className="h-full px-4 py-5">
      <p className="flex items-center gap-2 text-[15px] text-[#111]"><FlightIcon name="warning" className="h-[17px] w-[17px] text-[#D4AF37]" />Your gate just changed.</p>
      <section className="mt-4 rounded-[18px] bg-white p-4" style={{ fontFamily: "'Barlow Semi Condensed', system-ui, sans-serif" }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#9CA3AF]"><FlightIcon name="plane" /><span className="text-[12px]">IndiGo</span></div>
          <span className="rounded-md bg-[#fff7dc] px-3 py-1.5 text-[9px] font-semibold uppercase text-[#9b7411]">Gate change</span>
        </div>
        <div className="mt-4 flex items-center gap-4 text-[28px] font-bold"><span className="text-[#9CA3AF]">B17</span><span className="text-[#9CA3AF]">→</span><span className="text-[#D4AF37]">B22</span></div>
        <p className="mt-1 text-[13px] text-[#9CA3AF]">~8 min walk from you</p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button type="button" onClick={() => onOpenNavigation(0)} className="flex h-12 items-center justify-center gap-2 rounded-[12px] bg-black text-[13px] font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"><FlightIcon name="navigation" />Navigate</button>
          <button type="button" onClick={() => onOpenNavigation(1)} className="flex h-12 items-center justify-center gap-2 rounded-[12px] border border-[#d3d3d3] bg-white text-[13px] font-semibold text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"><FlightIcon name="pod" />Get a ride</button>
        </div>
      </section>
      <button type="button" onClick={onShowArrival} className="mt-5 flex min-h-12 w-full items-center justify-between rounded-[14px] border border-[#D4AF37] bg-[#fff9e8] px-4 text-left text-[12px] font-semibold text-[#6d5210] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]">
        <span className="flex items-center gap-2"><FlightIcon name="clock" />After landing · view arrival guidance</span><span aria-hidden="true">→</span>
      </button>
    </div>
  );
}

function ArrivedState() {
  const [beltReady, setBeltReady] = useState(false);
  return (
    <div className="h-full px-4 py-5">
      <p className="text-[15px] leading-[1.45] text-[#111]">Welcome to Delhi! Your bags should be at Belt 4 in<br />about 12 minutes.</p>
      <section className="mt-5 rounded-[18px] bg-[#050505] p-4 text-white" style={{ fontFamily: "'Barlow Semi Condensed', system-ui, sans-serif" }}>
        <div className="flex items-center gap-2 text-[#9CA3AF]"><FlightIcon name="plane" /><span className="text-[12px]">IndiGo</span></div>
        <p className="mt-4 flex items-center gap-2 text-[17px] font-semibold"><FlightIcon name="belt" />Belt 4 · ~12 min wait</p>
        <p className="mt-3 flex items-center gap-2 text-[13px] text-[#9CA3AF]"><FlightIcon name="location" />6 min walk from Gate 42</p>
        <button type="button" aria-pressed={beltReady} onClick={() => setBeltReady(true)} className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-[12px] border border-[#4B5563] text-[13px] font-semibold text-[#D4AF37] transition-colors hover:border-[#D4AF37] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]">
          {beltReady ? <><FlightIcon name="check" />Route ready · 6 min walk</> : <><FlightIcon name="navigation" />To belt</>}
        </button>
      </section>
    </div>
  );
}

export function AirportFlightInformationPrototype({ onOpenNavigation, onOpenFood }: AirportFlightInformationPrototypeProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [stage, setStage] = useState<FlightStage>('entry');

  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const updateScale = () => setScale(frame.clientWidth / 393);
    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  const time = stage === 'confirmed' ? '11:31' : '9:41';
  const meta = STAGE_META[stage];

  return (
    <div className="mx-auto w-full max-w-[393px]">
      <div ref={frameRef} data-genui-flight-phone className="relative aspect-[393/852] w-full overflow-hidden rounded-[28px] border border-[#4B5563] bg-[#f7f7f8] shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
        <div className="absolute left-0 top-0 flex h-[852px] w-[393px] origin-top-left flex-col overflow-hidden bg-[#f7f7f8] text-[#111]" style={{ transform: `scale(${scale})`, fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif" }}>
          <StatusBar time={time} />
          <ChatHeader />
          <main className="min-h-0 flex-1" aria-live="polite">
            {stage === 'entry' && <EntryState onEnterDetails={() => setStage('details')} />}
            {stage === 'details' && <FlightDetailsState onSubmit={() => setStage('confirmed')} />}
            {stage === 'confirmed' && <FlightConfirmedState onOpenNavigation={() => onOpenNavigation(0)} onOpenFood={onOpenFood} onSkip={() => setStage('gate-change')} />}
            {stage === 'gate-change' && <GateChangeState onOpenNavigation={onOpenNavigation} onShowArrival={() => setStage('arrived')} />}
            {stage === 'arrived' && <ArrivedState />}
          </main>
          <Composer />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9CA3AF] lg:absolute lg:bottom-8 lg:left-8 lg:mt-0 lg:w-[260px] lg:flex-col lg:items-start lg:justify-start lg:gap-1 xl:bottom-10 xl:left-10">
        <span>{meta.label}</span>
        <span>{meta.provenance}</span>
      </div>
    </div>
  );
}
