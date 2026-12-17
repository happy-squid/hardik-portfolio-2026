export type JourneyBranchId = 'navigate' | 'dwell' | 'assistance' | 'mobility';
export type JourneyStateKind = 'screen' | 'parallel' | 'gap';

export interface JourneyState {
  id: string;
  kind: JourneyStateKind;
  label: string;
  title: string;
  explanation: string;
  designReason: string;
  assetId?: string;
  alt?: string;
  featuredHere?: boolean;
}

export interface JourneyBranch {
  id: JourneyBranchId;
  number: string;
  label: string;
  source: string;
  outcome: string;
  openGap: string;
  claim: string;
  boundary: string;
  states: JourneyState[];
}

export const canonicalJourneyBranches: JourneyBranch[] = [
  {
    id: 'navigate',
    number: '01',
    label: 'Navigate to gate',
    source: 'From the Gate B22 action in 1.2',
    outcome: 'Route updates around the passenger.',
    openGap: 'Gate arrival and boarding verification',
    claim: 'Keep the route active while allowing context to change what the passenger does next.',
    boundary: 'Indoor positioning and route progress are assumed. Route values shown in the thesis exports are scenario data.',
    states: [
      {
        id: 'navigate-gate-change',
        kind: 'screen',
        label: 'Designed screen',
        title: '1.4 — Gate Change',
        explanation: 'A gate change interrupts the expected journey and presents navigation or ride actions from the passenger’s current context.',
        designReason: 'The central deviation stays inside the canonical path instead of appearing only as separate architecture evidence.',
        assetId: 'asset-genui-1-4',
        alt: 'Gate Change GenUI screen showing a move from Gate B17 to Gate B22 with Navigate and Get a ride actions.',
      },
      {
        id: 'navigate-active-route',
        kind: 'screen',
        label: 'Designed screen',
        title: '2.3 — Step-by-Step',
        explanation: 'The passenger sees the remaining distance, the next physical instruction, and a ride option without leaving the route.',
        designReason: 'Wayfinding remains the primary task; mobility appears as a contextual branch rather than a separate destination.',
        assetId: 'asset-genui-2-3',
        alt: 'Step-by-step GenUI route showing six minutes and 470 metres remaining, a buggy route instruction, and a Tired? Book a ride action.',
      },
      {
        id: 'navigate-arrival-gap',
        kind: 'gap',
        label: 'Documented gap',
        title: 'Gate arrival or boarding verification',
        explanation: 'The thesis does not include a screen confirming arrival at the gate or verifying boarding.',
        designReason: 'The intended continuation is boarding, but the interaction must remain a gap rather than an invented completion state.',
      },
    ],
  },
  {
    id: 'dwell',
    number: '02',
    label: 'Use dwell time',
    source: 'From Food and Dine or shopping actions in 1.2',
    outcome: 'A time-aware venue or retail option.',
    openGap: 'Return to the boarding route',
    claim: 'Turn spare time into a useful option without hiding the passenger’s time and distance to boarding.',
    boundary: 'Venue availability, ratings, prices and walk times are illustrative scenario data. A post-visit return screen was not designed.',
    states: [
      {
        id: 'dwell-discovery',
        kind: 'screen',
        label: 'Designed screen',
        title: '3.1 — Restaurant Discovery',
        explanation: 'A request for food near the gate becomes a contextual map with a relevant restaurant surfaced first.',
        designReason: 'The recommendation is constrained by location, preference and remaining time rather than presented as a generic directory.',
        assetId: 'asset-genui-3-1',
        alt: 'Restaurant discovery GenUI screen showing food options near Gate B22 and a highlighted Punjab Grill recommendation.',
      },
      {
        id: 'dwell-detail',
        kind: 'screen',
        label: 'Designed screen',
        title: '3.2 — Restaurant Detail',
        explanation: 'The detail state keeps the fifty-minute boarding window visible alongside venue information and a Start action.',
        designReason: 'Time-to-gate stays part of the decision instead of disappearing when the passenger inspects a venue.',
        assetId: 'asset-genui-3-2',
        alt: 'Punjab Grill detail screen framed by a fifty-minute boarding window, with reviews, photos and Start and Open Menu actions.',
      },
      {
        id: 'dwell-retail',
        kind: 'parallel',
        label: 'Parallel branch',
        title: 'P2 — Gift Shopping',
        explanation: 'Gift shopping demonstrates a parallel retail response to useful dwell time; it is not the next screen after restaurant detail.',
        designReason: 'The same time-aware context can support a different intent without forcing every passenger through the food sequence.',
        assetId: 'asset-genui-p2',
        alt: 'Gift Shopping GenUI card recommending two gift hampers near the passenger before boarding.',
      },
      {
        id: 'dwell-return-gap',
        kind: 'gap',
        label: 'Documented gap',
        title: 'Return to boarding',
        explanation: 'No exported state shows the passenger finishing the visit and returning to the gate route.',
        designReason: 'The loop closure is design intent and must not be presented as a completed historical flow.',
      },
    ],
  },
  {
    id: 'assistance',
    number: '03',
    label: 'Request assistance',
    source: 'From a passenger request or an opt-in accessibility preference',
    outcome: 'Assistance appears in the current route.',
    openGap: 'Confirmation and attendant arrival',
    claim: 'Bring an existing assistance service into context instead of making the passenger locate the right counter.',
    boundary: 'Profile-led proactive assistance is speculative and should be opt-in. The staff-side dispatch workflow was outside the thesis scope.',
    states: [
      {
        id: 'assistance-offer',
        kind: 'screen',
        label: 'Designed screen',
        title: 'P5 — Wheelchair Service',
        explanation: 'The card states the route, cost, meeting point and immediate choice to request or decline assistance.',
        designReason: 'The service is framed around the passenger’s current route rather than as an isolated accessibility directory.',
        assetId: 'asset-genui-p5',
        alt: 'Wheelchair assistance GenUI card for the route from Security to Gate B22 with Request now and No thanks actions.',
      },
      {
        id: 'assistance-confirmation-gap',
        kind: 'gap',
        label: 'Documented gap',
        title: 'Request confirmation and attendant arrival',
        explanation: 'No confirmation, tracking or attendant-arrival state was designed after Request now.',
        designReason: 'The portfolio can show the intended handoff to airport staff, but not claim a completed service workflow.',
      },
    ],
  },
  {
    id: 'mobility',
    number: '04',
    label: 'Switch to mobility',
    source: 'Nested inside wayfinding from the ride action in 2.3',
    outcome: 'Compare, book, meet and ride.',
    openGap: 'Boarding verification and drop-off',
    claim: 'Preserve the route context while moving the passenger from comparison to booking, pickup and an in-ride state.',
    boundary: 'Prices are scenario data. Payment, fleet dispatch, passenger-to-vehicle verification and final drop-off were not fully designed or demonstrated.',
    states: [
      {
        id: 'mobility-select',
        kind: 'screen',
        label: 'Designed screen',
        title: '2.4 — Vehicle Selector',
        explanation: 'The passenger compares paid Personal Pod and Group Pod options by arrival time, ride time and price.',
        designReason: 'The selector separates paid bookable vehicles from the free buggy infrastructure shown in wayfinding.',
        assetId: 'asset-genui-2-4',
        alt: 'Vehicle Selector GenUI screen comparing Personal Pod and Group Pod options with times and scenario prices.',
      },
      {
        id: 'mobility-confirm',
        kind: 'screen',
        label: 'Designed screen',
        title: '2.5 — Confirm Booking',
        explanation: 'The selected Personal Pod, destination, pickup point, arrival time and scenario price are consolidated before confirmation.',
        designReason: 'The confirmation reduces ambiguity before the passenger commits to a physical pickup.',
        assetId: 'asset-genui-2-5',
        alt: 'Confirm Booking screen for a Personal Pod to Gate B22 with pickup at Escalator E2, Level 2 and scenario price of 299 rupees.',
        featuredHere: true,
      },
      {
        id: 'mobility-track',
        kind: 'screen',
        label: 'Designed screen',
        title: '2.6 — Live Tracking',
        explanation: 'The passenger receives the assigned vehicle ID, pickup location, wait estimate and trip status.',
        designReason: 'Identity and pickup information bridge the digital booking to the approaching physical vehicle.',
        assetId: 'asset-genui-2-6',
        alt: 'Live Tracking screen showing Personal Pod POD-042 en route and one minute from pickup at Escalator E2, Level 2.',
      },
      {
        id: 'mobility-transit',
        kind: 'screen',
        label: 'Designed screen',
        title: '2.7 — In Transit',
        explanation: 'During the ride, time to Gate B22 remains visible and optional food or shopping actions stay available.',
        designReason: 'The service does not stop at booking; it carries boarding context into the moving environment.',
        assetId: 'asset-genui-2-7',
        alt: 'In Transit screen showing three minutes to Gate B22 with pre-order food and shopping actions.',
        featuredHere: true,
      },
      {
        id: 'mobility-arrival-gap',
        kind: 'gap',
        label: 'Documented gap',
        title: 'Vehicle boarding and final drop-off',
        explanation: 'No screen verifies the passenger at pickup or shows the completed drop-off after the in-transit state.',
        designReason: 'These operational handoffs remain explicit gaps, not silent completion states.',
      },
    ],
  },
];
