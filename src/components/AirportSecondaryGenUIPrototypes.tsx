import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import stepByStep from '../../section-lab/ecosystem/assets/genui/Wayfinding and Mobility/2.3 — Step-by-Step.png';
import vehicleSelector from '../../section-lab/ecosystem/assets/genui/Wayfinding and Mobility/2.4 — Vehicle Selector.png';
import restaurantDiscovery from '../../section-lab/ecosystem/assets/genui/Food and Shopping/3.1 - Restaurant Discovery.png';
import restaurantDetail from '../../section-lab/ecosystem/assets/genui/Food and Shopping/3.2 — Restaurant Discovery.png';
import giftShopping from '../../section-lab/ecosystem/assets/genui/Personalisation Examples/P2 — Gift Shopping.png';

export type NavigationStage = 'route' | 'vehicles' | 'confirm' | 'tracking' | 'pickup' | 'transit';
export type FoodStage = 'discovery' | 'detail' | 'gifts';

type VehicleChoice = 'personal' | 'group';
type ProductId = 'cadbury' | 'anand';

interface AirportNavigationMobilityPrototypeProps {
  stage: NavigationStage;
  onStageChange: (stage: NavigationStage) => void;
  onOpenFood: (stage: FoodStage) => void;
}

interface AirportFoodShoppingPrototypeProps {
  stage: FoodStage;
  onStageChange: (stage: FoodStage) => void;
}

type GenUIIconName =
  | 'arrow-up'
  | 'bag'
  | 'car'
  | 'check'
  | 'chevron-down'
  | 'clock'
  | 'expand'
  | 'external'
  | 'food'
  | 'location'
  | 'menu'
  | 'navigation'
  | 'plus'
  | 'route'
  | 'shop'
  | 'star';

const NAVIGATION_META: Record<NavigationStage, { label: string; provenance: string }> = {
  route: { label: '2.3 · Step-by-Step', provenance: 'Rebuilt from original thesis screen' },
  vehicles: { label: '2.4 · Vehicle Selector', provenance: 'Rebuilt from original thesis screen' },
  confirm: { label: '2.5 · Confirm Booking', provenance: 'Rebuilt from original thesis screen' },
  tracking: { label: '2.6 · Live Tracking', provenance: 'Rebuilt from original thesis screen' },
  pickup: { label: 'Pickup match', provenance: 'New portfolio completion step' },
  transit: { label: '2.7 · In Transit', provenance: 'Rebuilt from original thesis screen' },
};

const FOOD_META: Record<FoodStage, { label: string; provenance: string }> = {
  discovery: { label: '3.1 · Restaurant Discovery', provenance: 'Rebuilt from original thesis screen' },
  detail: { label: '3.2 · Restaurant Detail', provenance: 'Rebuilt from original thesis screen' },
  gifts: { label: 'P2 · Gift Shopping', provenance: 'Rebuilt from original thesis screen' },
};

const PRODUCTS: Record<ProductId, { name: string; detail: string; price: string; crop: { x: number; y: number; width: number; height: number } }> = {
  cadbury: {
    name: 'Cadbury Celebrations',
    detail: 'Premium Assorted · 500g',
    price: '₹599',
    crop: { x: 32, y: 206, width: 90, height: 90 },
  },
  anand: {
    name: 'Anand Sweets Box',
    detail: 'Kaju Katli & Badam Pista · 1kg',
    price: '₹1,250',
    crop: { x: 32, y: 353, width: 90, height: 78 },
  },
};

function GenUIIcon({ name, className = 'h-4 w-4' }: { name: GenUIIconName; className?: string }) {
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
      {name === 'car' && <><path d="M4 15h16l-1.6-6a3 3 0 0 0-2.9-2.2h-7A3 3 0 0 0 5.6 9L4 15Z" /><path d="M6 15v3M18 15v3M7 11h10" /></>}
      {name === 'check' && <path d="m5 12 4 4L19 6" />}
      {name === 'chevron-down' && <path d="m6 9 6 6 6-6" />}
      {name === 'clock' && <><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3 2" /></>}
      {name === 'expand' && <><path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" /><path d="m4 9 6-6M20 9l-6-6M4 15l6 6M20 15l-6 6" /></>}
      {name === 'external' && <><path d="M14 5h5v5M13 11l6-6" /><path d="M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></>}
      {name === 'food' && <><path d="M7 3v7M4 3v5a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2V3M6.5 10v11M15 3v18M15 3c3 2 4 5 4 8h-4" /></>}
      {name === 'location' && <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>}
      {name === 'menu' && <><path d="M5 7h14M5 12h14M5 17h14" /></>}
      {name === 'navigation' && <path d="m4 11 16-7-7 16-2-7-7-2Z" />}
      {name === 'plus' && <><path d="M12 5v14M5 12h14" /></>}
      {name === 'route' && <><path d="M5 19c1.5-5 5-2 6-6s4-1 6-6" /><circle cx="5" cy="19" r="2" /><circle cx="18" cy="5" r="2" /></>}
      {name === 'shop' && <><path d="M4 9h16l-1 11H5L4 9Z" /><path d="M8 9V7a4 4 0 0 1 8 0v2" /></>}
      {name === 'star' && <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.8-5.4 2.8 1-6-4.4-4.3 6.1-.9L12 3Z" />}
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
      <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full text-black"><GenUIIcon name="menu" className="h-[19px] w-[19px]" /></span>
      <p className="ml-1 text-[18px] font-semibold tracking-[-0.02em] text-black">ChatGPT <span className="text-[13px] font-normal text-[#9CA3AF]">4o ›</span></p>
    </div>
  );
}

function Composer() {
  return (
    <div className="flex h-[70px] items-center gap-2 border-t border-[#e5e5e5] bg-white px-3">
      <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d8d8d8] text-[#9CA3AF]"><GenUIIcon name="plus" className="h-[18px] w-[18px]" /></span>
      <div className="flex h-10 flex-1 items-center rounded-full border border-[#d8d8d8] bg-[#f7f7f8] px-4 text-[14px] text-[#9CA3AF]">Ask anything</div>
      <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black text-white"><GenUIIcon name="arrow-up" className="h-[19px] w-[19px]" /></span>
    </div>
  );
}

function PhoneFrame({ dataAttribute, time, children, meta }: { dataAttribute: string; time: string; children: ReactNode; meta: { label: string; provenance: string } }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const updateScale = () => setScale(frame.clientWidth / 393);
    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mx-auto w-full max-w-[393px]">
      <div ref={frameRef} data-genui-prototype={dataAttribute} className="relative aspect-[393/852] w-full overflow-hidden rounded-[28px] border border-[#4B5563] bg-[#f7f7f8] shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
        <div className="absolute left-0 top-0 flex h-[852px] w-[393px] origin-top-left flex-col overflow-hidden bg-[#f7f7f8] text-[#111]" style={{ transform: `scale(${scale})`, fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif" }}>
          <StatusBar time={time} />
          <ChatHeader />
          <main className="min-h-0 flex-1" aria-live="polite">{children}</main>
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

function SourceCrop({ src, sourceWidth = 393, x, y, width, height, className = '' }: { src: string; sourceWidth?: number; x: number; y: number; width: number; height: number; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`shrink-0 bg-no-repeat ${className}`}
      style={{
        width,
        height,
        backgroundImage: `url("${src}")`,
        backgroundPosition: `-${x}px -${y}px`,
        backgroundSize: `${sourceWidth}px 852px`,
      }}
    />
  );
}

function RouteState({ onBookRide }: { onBookRide: () => void }) {
  return (
    <div className="h-full overflow-y-auto px-4 pb-4 pt-4">
      <p className="text-[15px] leading-[1.45]">Here's your route — I'll update as you go.</p>
      <section className="mt-4 overflow-hidden rounded-[18px] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.04)]" style={{ fontFamily: "'Barlow Semi Condensed', system-ui, sans-serif" }}>
        <SourceCrop src={stepByStep} x={16} y={155} width={361} height={190} className="bg-[#050505]" />
        <div className="space-y-3 px-4 pb-4 pt-3 text-[12px] text-[#4B5563]">
          <p className="flex items-center gap-2 text-[#9CA3AF] line-through"><GenUIIcon name="check" />Straight past check-in (150m)</p>
          <div className="flex items-center justify-between gap-3 font-semibold text-black"><span className="flex items-center gap-2"><span aria-hidden="true">▶</span>Take Buggy B4 for Parking(P4)</span><span className="rounded bg-[#407eea] px-2 py-1 text-[9px] text-white">NOW</span></div>
          <div className="rounded-[12px] bg-[#f4f4f4] px-4 py-3">
            <div className="flex items-center gap-3"><span className="rounded bg-[#D4AF37] px-2 py-1 text-[10px] font-semibold text-white">Terminal 2</span><span className="h-px flex-1 bg-[#D4AF37]" /><span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#d6d6d6] bg-white text-[#D4AF37]"><GenUIIcon name="car" /></span><span className="h-px flex-1 bg-[#d0d0d0]" /><span className="rounded border border-[#D4AF37] px-2 py-1 text-[10px] font-semibold text-[#D4AF37]">Parking P4</span></div>
            <p className="mt-1 text-center text-[10px] text-black">1 min</p>
          </div>
          <p>○&nbsp; Right at Duty Free (200m)</p>
          <p>○&nbsp; Escalator UP to Level 2</p>
          <p>○&nbsp; Gate B22 on your left</p>
          <button type="button" onClick={onBookRide} className="flex h-12 w-full items-center justify-center gap-2 rounded-[12px] border border-[#D4AF37] bg-[#fff9e8] text-[13px] font-semibold text-[#6d5210] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"><GenUIIcon name="car" />Tired? Book a ride →</button>
        </div>
      </section>
    </div>
  );
}

function VehicleCard({ type, onBook }: { type: VehicleChoice; onBook: () => void }) {
  const personal = type === 'personal';
  return (
    <section className="w-[310px] rounded-[18px] border border-[#e1e1e1] bg-white p-4" style={{ fontFamily: "'Barlow Semi Condensed', system-ui, sans-serif" }}>
      <SourceCrop src={vehicleSelector} x={32} y={personal ? 250 : 527} width={278} height={personal ? 129 : 130} className="-ml-px overflow-hidden rounded-[12px] bg-[#f1f1f1]" />
      <h4 className="mt-3 text-[18px] font-bold">{personal ? 'Personal Pod' : 'Group Pod'}</h4>
      <p className="mt-1 text-[11px] text-[#9CA3AF]">{personal ? 'Solo · Private' : 'Group · Private'} · Climate control</p>
      <p className="mt-1 text-[11px] text-[#4B5563]">Arrives 2 min · Ride 3 min</p>
      <div className="mt-3 flex items-center justify-between"><strong className="text-[21px]">{personal ? '₹299' : '₹1199'}</strong><button type="button" onClick={onBook} className="h-11 rounded-[10px] bg-black px-7 text-[12px] font-semibold text-[#D4AF37] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]">Book →</button></div>
    </section>
  );
}

function VehicleSelectorState({ onBook }: { onBook: (choice: VehicleChoice) => void }) {
  return (
    <div className="h-full overflow-y-auto px-4 pb-5 pt-3">
      <div className="ml-auto w-fit rounded-[18px_18px_4px_18px] bg-[#eeeeee] px-4 py-3 text-[14px]">I'd like a ride</div>
      <p className="mt-4 text-[15px]">Here are your options — swipe to compare:</p>
      <p className="mt-5 flex items-center gap-2 text-[11px] text-[#9CA3AF]"><GenUIIcon name="car" />AeroMove</p>
      <div className="mt-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Swipe to compare ride options">
        <div className="flex w-max gap-3 pr-8">
          <VehicleCard type="personal" onBook={() => onBook('personal')} />
          <VehicleCard type="group" onBook={() => onBook('group')} />
        </div>
      </div>
      <p className="mt-3 text-[10px] text-[#9CA3AF]">Swipe the cards to compare both original options.</p>
    </div>
  );
}

function ConfirmBookingState({ choice, onConfirm }: { choice: VehicleChoice; onConfirm: () => void }) {
  const personal = choice === 'personal';
  return (
    <div className="h-full px-4 pt-4">
      <p className="text-[15px]">Confirm your {personal ? 'Personal Pod' : 'Group Pod'} to Gate B22?</p>
      <section className="mt-5 rounded-[18px] bg-white p-4" style={{ fontFamily: "'Barlow Semi Condensed', system-ui, sans-serif" }}>
        <p className="flex items-center gap-2 text-[11px] text-[#9CA3AF]"><GenUIIcon name="car" />AeroMove</p>
        <h4 className="mt-3 text-[16px] font-bold">{personal ? 'Personal Pod' : 'Group Pod'} → Gate B22</h4>
        <p className="mt-2 text-[12px] text-[#4B5563]">Pickup: Escalator E2, Level 2</p>
        <p className="mt-2 text-[12px] text-[#4B5563]">Arrives in ~2 min</p>
        <button type="button" onClick={onConfirm} className="mt-8 flex h-12 w-full items-center justify-center gap-2 rounded-[12px] bg-black text-[14px] font-semibold text-[#D4AF37] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"><GenUIIcon name="check" />Confirm · {personal ? '₹299' : '₹1199'}</button>
      </section>
    </div>
  );
}

function TrackingState({ choice, onOpenPickup }: { choice: VehicleChoice; onOpenPickup: () => void }) {
  const personal = choice === 'personal';
  return (
    <div className="h-full px-4 pt-4">
      <p className="text-[15px] leading-[1.45]">Booked! Your {personal ? 'pod' : 'Group Pod'} is on its way. Head to Escalator E2.</p>
      <section className="mt-5 rounded-[18px] bg-[#050505] p-4 text-white" style={{ fontFamily: "'Barlow Semi Condensed', system-ui, sans-serif" }}>
        <div className="flex items-center justify-between text-[11px] text-[#9CA3AF]"><span className="flex items-center gap-2"><GenUIIcon name="car" />AeroMove</span><span>{personal ? 'POD-042' : 'GPOD-014'}</span></div>
        <div className="mt-5 h-1 overflow-hidden rounded-full bg-[#4B5563]"><div className="h-full w-2/3 rounded-full bg-[#D4AF37]" /></div>
        <div className="mt-2 grid grid-cols-3 text-[9px] text-[#9CA3AF]"><span>Dispatched</span><span className="text-center text-[#D4AF37]">En Route</span><span className="text-right">Arrived</span></div>
        <p className="mt-5 text-[20px] font-bold text-[#D4AF37]">1 min away</p>
        <p className="mt-2 text-[12px] text-[#9CA3AF]">Pickup: Escalator E2, Level 2</p>
        <button type="button" onClick={onOpenPickup} className="mt-5 h-12 w-full rounded-[12px] border border-[#4B5563] text-[12px] text-[#9CA3AF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]">Open in BLR Pulse →</button>
      </section>
    </div>
  );
}

function PickupMatchState({ choice, onBoard }: { choice: VehicleChoice; onBoard: () => void }) {
  const personal = choice === 'personal';
  return (
    <div className="h-full px-4 pt-4">
      <p className="text-[15px] leading-[1.45]">Your {personal ? 'Personal Pod' : 'Group Pod'} is at Escalator E2. Match the vehicle code before boarding.</p>
      <section className="mt-5 overflow-hidden rounded-[18px] bg-white p-4" style={{ fontFamily: "'Barlow Semi Condensed', system-ui, sans-serif" }}>
        <div className="flex items-center justify-between"><span className="flex items-center gap-2 text-[11px] text-[#9CA3AF]"><GenUIIcon name="car" />AeroMove</span><span className="rounded bg-[#fff7dc] px-2 py-1 text-[9px] font-semibold uppercase text-[#9b7411]">Arrived</span></div>
        <h4 className="mt-5 text-[21px] font-bold">{personal ? 'POD-042' : 'GPOD-014'} is here</h4>
        <p className="mt-2 text-[12px] text-[#4B5563]">Escalator E2 · Level 2</p>
        <div className="mt-5 rounded-[14px] bg-[#050505] px-4 py-5 text-white"><p className="text-[10px] uppercase tracking-[0.16em] text-[#9CA3AF]">Match code</p><p className="mt-2 text-[32px] font-bold tracking-[0.18em] text-[#D4AF37]">B4</p></div>
        <button type="button" onClick={onBoard} className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-[12px] bg-black text-[13px] font-semibold text-[#D4AF37] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"><GenUIIcon name="check" />I'm with my pod</button>
      </section>
    </div>
  );
}

function InTransitState({ onOpenFood, onOpenGifts }: { onOpenFood: () => void; onOpenGifts: () => void }) {
  return (
    <div className="h-full px-4 pt-4">
      <p className="text-[15px]">Enjoy the ride! 3 minutes to Gate B22.</p>
      <section className="mt-5 rounded-[18px] bg-[#050505] p-4 text-white" style={{ fontFamily: "'Barlow Semi Condensed', system-ui, sans-serif" }}>
        <p className="flex items-center gap-2 text-[11px] text-[#9CA3AF]"><GenUIIcon name="car" />AeroMove</p>
        <div className="mt-5 flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#D4AF37]" /><span className="h-1 flex-1 overflow-hidden rounded-full bg-[#4B5563]"><i className="block h-full w-2/5 bg-[#D4AF37]" /></span><span className="flex items-center gap-1 text-[12px] font-semibold text-[#D4AF37]"><GenUIIcon name="navigation" />B22</span></div>
        <p className="mt-3 text-[12px] text-[#9CA3AF]">ETA 2:30 remaining</p>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button type="button" onClick={onOpenFood} className="flex h-12 items-center justify-center gap-2 rounded-[12px] border border-[#4B5563] text-[12px] text-[#9CA3AF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"><GenUIIcon name="food" />Pre-order food</button>
          <button type="button" onClick={onOpenGifts} className="flex h-12 items-center justify-center gap-2 rounded-[12px] border border-[#4B5563] text-[12px] text-[#9CA3AF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"><GenUIIcon name="shop" />Shop</button>
        </div>
      </section>
    </div>
  );
}

export function AirportNavigationMobilityPrototype({ stage, onStageChange, onOpenFood }: AirportNavigationMobilityPrototypeProps) {
  const [choice, setChoice] = useState<VehicleChoice>('personal');
  const groupVariantMeta: Partial<Record<NavigationStage, { label: string; provenance: string }>> = {
    confirm: { label: '2.5 · Group Pod confirmation', provenance: 'New portfolio completion variant' },
    tracking: { label: '2.6 · Group Pod tracking', provenance: 'New portfolio completion variant' },
    transit: { label: '2.7 · Group Pod in transit', provenance: 'New portfolio completion variant' },
  };
  const meta = choice === 'group' && groupVariantMeta[stage] ? groupVariantMeta[stage]! : NAVIGATION_META[stage];

  function chooseVehicle(nextChoice: VehicleChoice) {
    setChoice(nextChoice);
    onStageChange('confirm');
  }

  return (
    <PhoneFrame dataAttribute="navigation" time="9:41" meta={meta}>
      {stage === 'route' && <RouteState onBookRide={() => onStageChange('vehicles')} />}
      {stage === 'vehicles' && <VehicleSelectorState onBook={chooseVehicle} />}
      {stage === 'confirm' && <ConfirmBookingState choice={choice} onConfirm={() => onStageChange('tracking')} />}
      {stage === 'tracking' && <TrackingState choice={choice} onOpenPickup={() => onStageChange('pickup')} />}
      {stage === 'pickup' && <PickupMatchState choice={choice} onBoard={() => onStageChange('transit')} />}
      {stage === 'transit' && <InTransitState onOpenFood={() => onOpenFood('discovery')} onOpenGifts={() => onOpenFood('gifts')} />}
    </PhoneFrame>
  );
}

function RestaurantDiscoveryState({ onOpenDetail }: { onOpenDetail: () => void }) {
  return (
    <div className="h-full overflow-y-auto px-4 pb-4 pt-3">
      <div className="ml-auto w-fit rounded-[18px_18px_4px_18px] bg-[#eeeeee] px-4 py-3 text-[14px]">What food is near my gate?</div>
      <p className="mt-5 text-[15px] leading-[1.45]">Based on your love for North Indian cuisine, here are some picks near Gate B22:</p>
      <section className="relative mt-5 h-[350px] overflow-hidden rounded-[18px] bg-[#0A0A0A]" style={{ fontFamily: "'Barlow Semi Condensed', system-ui, sans-serif" }}>
        <SourceCrop src={restaurantDiscovery} sourceWidth={394} x={19} y={419} width={357} height={270} className="absolute inset-x-0 top-0" />
        <span aria-hidden="true" className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-[10px] bg-white text-black"><GenUIIcon name="expand" /></span>
        <button type="button" onClick={onOpenDetail} className="absolute bottom-3 left-3 flex h-[80px] w-[278px] items-center gap-3 rounded-[16px] bg-white p-3 text-left text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]">
          <span aria-hidden="true" className="h-14 w-14 rounded-[10px] bg-[#dedede]" />
          <span><strong className="block text-[17px]">Punjab Grill</strong><span className="mt-1 block text-[11px] text-[#9CA3AF]">North Indian · 3 min · ₹₹₹</span><span className="mt-2 flex w-fit items-center gap-1 rounded-full bg-black px-2 py-1 text-[10px] font-semibold text-white"><GenUIIcon name="star" className="h-3 w-3 text-[#D4AF37]" />4.5</span></span>
        </button>
        <span aria-hidden="true" className="absolute -right-20 bottom-3 h-[80px] w-[132px] rounded-[16px] bg-white p-3"><i className="block h-14 w-14 rounded-[10px] bg-[#dedede]" /></span>
      </section>
    </div>
  );
}

function RestaurantDetailState() {
  const [routeStarted, setRouteStarted] = useState(false);
  const [menuReady, setMenuReady] = useState(false);
  return (
    <div className="h-full overflow-y-auto px-4 pb-4 pt-3">
      <div className="ml-auto w-fit rounded-[18px_18px_4px_18px] bg-[#eeeeee] px-4 py-3 text-[14px]">What food is near my gate?</div>
      <p className="mt-4 text-[15px]">Here's what's near Gate B22. You've got 50 min.</p>
      <section className="mt-4 rounded-[18px] border border-[#e1e1e1] bg-white p-4" style={{ fontFamily: "'Barlow Semi Condensed', system-ui, sans-serif" }}>
        <div className="flex items-start gap-3"><span aria-hidden="true" className="h-[60px] w-[60px] shrink-0 rounded-[12px] bg-[#dedede]" /><div className="min-w-0 flex-1"><h4 className="text-[18px] font-bold">Punjab Grill</h4><p className="mt-1 text-[11px] text-[#9CA3AF]">North Indian · 3 min · ₹₹₹</p><span className="mt-2 flex w-fit items-center gap-1 rounded-full bg-black px-2 py-1 text-[10px] font-semibold text-white"><GenUIIcon name="star" className="h-3 w-3 text-[#D4AF37]" />4.5</span></div><span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#dedede]"><GenUIIcon name="chevron-down" /></span></div>
        <p className="mt-4 text-[10px] text-[#9CA3AF]">Photos</p>
        <div className="mt-2 flex gap-3 overflow-hidden"><SourceCrop src={restaurantDetail} x={32} y={314} width={200} height={122} className="rounded-[12px]" /><span aria-hidden="true" className="h-[122px] w-[150px] shrink-0 rounded-[12px] bg-[#dedede]" /></div>
        <p className="mt-4 text-[10px] text-[#9CA3AF]">Reviews</p>
        <div aria-hidden="true" className="mt-3 flex items-center gap-3"><span className="h-9 w-9 rounded-full bg-[#dedede]" /><span className="h-4 w-[230px] bg-[#dedede]" /></div>
        {(routeStarted || menuReady) && <p className="mt-4 rounded-[10px] bg-[#fff9e8] px-3 py-2 text-[11px] font-semibold text-[#6d5210]" role="status">{routeStarted ? 'Route started · Punjab Grill is 3 min away.' : 'External menu handoff ready.'}</p>}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button type="button" aria-pressed={routeStarted} onClick={() => { setRouteStarted(true); setMenuReady(false); }} className="flex h-12 items-center justify-center gap-2 rounded-[12px] bg-black text-[13px] font-semibold text-[#D4AF37] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"><GenUIIcon name={routeStarted ? 'check' : 'navigation'} />{routeStarted ? 'Route started' : 'Start'}</button>
          <button type="button" aria-pressed={menuReady} onClick={() => { setMenuReady(true); setRouteStarted(false); }} className="flex h-12 items-center justify-center gap-2 rounded-[12px] border border-[#D4AF37] bg-[#D4AF37] text-[13px] font-semibold text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">{menuReady ? 'Menu ready' : 'Open Menu'}<GenUIIcon name={menuReady ? 'check' : 'external'} /></button>
        </div>
      </section>
    </div>
  );
}

function GiftShoppingState() {
  const [selectedProduct, setSelectedProduct] = useState<ProductId | null>(null);
  const selected = selectedProduct ? PRODUCTS[selectedProduct] : null;
  return (
    <div className="relative h-full overflow-y-auto px-4 pb-4 pt-4">
      <p className="text-[15px] leading-[1.45]">Since you're visiting family, here are some gift hampers you can grab before boarding:</p>
      <p className="mt-5 text-[11px] text-[#9CA3AF]">DutyFree BLR · Gifting</p>
      <div className="mt-2 space-y-4">
        {(Object.keys(PRODUCTS) as ProductId[]).map((productId) => {
          const product = PRODUCTS[productId];
          return (
            <section key={productId} className="flex items-center gap-4 rounded-[18px] bg-white p-4" style={{ fontFamily: "'Barlow Semi Condensed', system-ui, sans-serif" }}>
              <SourceCrop src={giftShopping} x={product.crop.x} y={product.crop.y} width={product.crop.width} height={product.crop.height} className="overflow-hidden rounded-[12px]" />
              <div className="min-w-0 flex-1"><h4 className="text-[16px] font-bold leading-tight">{product.name}</h4><p className="mt-1 text-[11px] leading-[1.35] text-[#9CA3AF]">{product.detail}</p><div className="mt-3 flex items-center justify-between gap-2"><strong className="text-[18px]">{product.price}</strong><button type="button" aria-haspopup="dialog" onClick={() => setSelectedProduct(productId)} className="h-11 rounded-[10px] bg-black px-4 text-[11px] font-semibold text-[#D4AF37] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]">See More</button></div></div>
            </section>
          );
        })}
      </div>
      {selected && selectedProduct && (
        <div role="dialog" aria-modal="true" aria-labelledby="gift-dialog-title" className="absolute inset-0 z-10 flex items-end bg-black/45 p-4">
          <section className="w-full rounded-[20px] bg-white p-5 shadow-2xl" style={{ fontFamily: "'Barlow Semi Condensed', system-ui, sans-serif" }}>
            <div className="flex items-start gap-4"><SourceCrop src={giftShopping} x={selected.crop.x} y={selected.crop.y} width={selected.crop.width} height={selected.crop.height} className="overflow-hidden rounded-[12px]" /><div><h4 id="gift-dialog-title" className="text-[20px] font-bold">{selected.name}</h4><p className="mt-2 text-[12px] text-[#4B5563]">{selected.detail}</p><p className="mt-3 text-[22px] font-bold">{selected.price}</p></div></div>
            <button type="button" autoFocus onClick={() => setSelectedProduct(null)} className="mt-5 h-12 w-full rounded-[12px] bg-black text-[13px] font-semibold text-[#D4AF37] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]">Close details</button>
          </section>
        </div>
      )}
    </div>
  );
}

export function AirportFoodShoppingPrototype({ stage, onStageChange }: AirportFoodShoppingPrototypeProps) {
  return (
    <PhoneFrame dataAttribute="food" time={stage === 'discovery' ? '11:30' : '9:41'} meta={FOOD_META[stage]}>
      {stage === 'discovery' && <RestaurantDiscoveryState onOpenDetail={() => onStageChange('detail')} />}
      {stage === 'detail' && <RestaurantDetailState />}
      {stage === 'gifts' && <GiftShoppingState />}
    </PhoneFrame>
  );
}
