/**
 * Shared content for the Final Service Architecture section and its preserved
 * prototype evidence.
 *
 * Both concepts (A: Passenger Service Loop, B: Coordination Stack) render ALL
 * wording from this file — no scenario copy may live in concept components
 * (fair-comparison rule, SHARED_CONTENT_PLAN.md).
 *
 * Resolved decisions recorded here (2026-07-21 build commission), superseding
 * the draft ai-workbench/service-architecture/service-architecture-content.json:
 *
 * - Vehicle naming: "Group Pod" only. Group AMR / Group Shuttle / family pod are
 *   older labels for the same vehicle and are never used.
 * - The "04 Check-in Zone A / Sharma Group" screen is the Group Pod EXTERIOR
 *   display. The live page's interior caption is superseded (live page untouched;
 *   contradiction recorded for final integration).
 * - Three vehicles, never confusable: free autonomous buggy (hail-style route
 *   infrastructure, no booking), paid Group Pod (bookable), paid Personal Pod
 *   (bookable).
 * - BLR Pulse is a real BIAL app (external platform).
 * - Restaurant Discovery 3.3 is excluded (near-duplicate of 3.1).
 * - WiFi is excluded from the designed service — research evidence only, never a
 *   GenUI-surfaced service.
 * - The kiosk is a PARALLEL physical entry point, never a required step between
 *   GenUI and the vehicle. QR handoff to the phone is designed; kiosk–fleet
 *   synchronisation is assumed/unresolved.
 * - Service completion / journey resumption and boarding verification remain
 *   documented gaps; where the journey resumes, that is design intent.
 * - P009 passenger-deviation map is not rendered in these prototypes (it belongs
 *   to the preceding problem section).
 */

export type EvidenceStatus =
  | 'designed'
  | 'assumed-integration'
  | 'design-intent'
  | 'speculative'
  | 'not-evaluated';

export type Ownership = 'i-owned' | 'collaborative' | 'team-context' | 'external';

export type StageId =
  | 'stage-context'
  | 'stage-genui'
  | 'stage-response'
  | 'stage-fulfilment'
  | 'stage-next-action';

export type ScenarioId =
  | 'sc-1-flight'
  | 'sc-2-accessibility'
  | 'sc-3-dwell'
  | 'sc-4-mobility';

export interface AssetRef {
  id: string;
  alt: string;
  kind: 'phone' | 'scene' | 'display';
  ownership: Ownership;
  status: EvidenceStatus;
  caption: string;
}

export type ScreenRailRelationship =
  | 'journey'
  | 'extension'
  | 'alternative'
  | 'parallel';

export interface ScreenRailItem {
  assetId: string;
  stageId: StageId;
  explanation: string;
  relationship: ScreenRailRelationship;
}

export interface StageDef {
  id: StageId;
  loopName: string;
  stackName: string;
  mobileName: string;
  responsibility: string;
}

export interface VehicleDef {
  id: 'veh-buggy' | 'veh-group-pod' | 'veh-personal-pod';
  name: string;
  tier: 'free' | 'paid';
  tierLine: string;
}

/** The kiosk branch attached to a fulfilment stage — always parallel, never sequential. */
export interface ParallelEntry {
  heading: string;
  text: string;
  assetIds: string[];
  designedNote: string;
  assumedNote: string;
}

export interface StagePayload {
  stageId: StageId;
  text: string;
  assetIds: string[];
  status: EvidenceStatus;
  /** Extra status line where a single chip would over-generalise (e.g. S4 surfaces). */
  statusNote?: string;
  ownership?: Ownership;
  assumptionIds?: string[];
  gapIds?: string[];
  parallelEntry?: ParallelEntry;
}

export interface Scenario {
  id: ScenarioId;
  number: 1 | 2 | 3 | 4;
  title: string;
  trigger: string;
  endState: string;
  stages: [StagePayload, StagePayload, StagePayload, StagePayload, StagePayload];
  summarySentence: string;
  gapIds: string[];
  /** Rendered only for S4: the vehicle-tier distinction lines. */
  vehicleIds?: VehicleDef['id'][];
  /** One-time naming note (S4 panel only). */
  namingNote?: string;
}

export interface Gap {
  id: string;
  text: string;
}

export interface Assumption {
  id: string;
  label: string;
}

export interface ServiceArchitectureContent {
  header: {
    heading: string;
    claim: string;
    synthesisLabel: string;
    validationLine: string;
    scenarioDataNote: string;
  };
  stages: StageDef[];
  vehicles: VehicleDef[];
  scenarios: Scenario[];
  gaps: Gap[];
  assumptions: Assumption[];
  assets: AssetRef[];
  screenRail: {
    heading: string;
    intro: string;
    relationshipLabelText: Record<ScreenRailRelationship, string>;
    items: Record<ScenarioId, ScreenRailItem[]>;
  };
  evidenceLabelText: Record<EvidenceStatus, string>;
  ownershipLabelText: Record<Ownership, string>;
  /** Phrase allowed in place of the excluded P009 deviation map. */
  deviationPhrase: string;
  /** One-line tier distinction shown at S4's fulfilment stage in both concepts. */
  vehicleTierSummary: string;
  /** Ownership line shown once on the GenUI stage/band. */
  genuiOwnershipNote: string;
  fallbackDigestIntro: string;
  limitations: string[];
  loopReturnLine: string;
}

export const content: ServiceArchitectureContent = {
  header: {
    heading: 'Final Service Architecture',
    claim:
      "One flight context can coordinate different services as the passenger's journey changes.",
    synthesisLabel:
      'Portfolio synthesis of the thesis system — drawn for this portfolio, not a recovered thesis artifact or an implemented technical architecture.',
    validationLine:
      'Reviewed by a Virya designer and college faculty; demonstrated through interfaces, renders and motion. Not BIAL-approved, not deployed, not tested with passengers.',
    scenarioDataNote:
      'All on-screen flights, prices, times and names are scenario data.',
  },

  stages: [
    {
      id: 'stage-context',
      loopName: 'Passenger context',
      stackName: 'Passenger state',
      mobileName: 'Context',
      responsibility:
        'Where the passenger is, what has changed, and how much time they have.',
    },
    {
      id: 'stage-genui',
      loopName: 'GenUI interpretation',
      stackName: 'GenUI decision',
      mobileName: 'GenUI response',
      responsibility:
        'GenUI reads the situation and surfaces the one relevant action — designed as cards, not another airport app.',
    },
    {
      id: 'stage-response',
      loopName: 'Service or mobility response',
      stackName: 'Service or mobility fulfilment',
      mobileName: 'Fulfilment',
      responsibility:
        'Existing airport services and the vehicle fleet answer the need; their internal systems were assumed, not designed.',
    },
    {
      id: 'stage-fulfilment',
      loopName: 'Digital or physical fulfilment',
      stackName: 'Interaction surface',
      mobileName: 'Touchpoint',
      responsibility:
        'Phone, kiosk and vehicle screens carry the handoff — designed screens over assumed live feeds.',
    },
    {
      id: 'stage-next-action',
      loopName: 'Clear next journey action',
      stackName: 'Updated journey state',
      mobileName: 'Next action',
      responsibility:
        'The passenger regains a clear next step toward boarding — designed intent, shown where screens exist.',
    },
  ],

  vehicles: [
    {
      id: 'veh-buggy',
      name: 'Autonomous buggy',
      tier: 'free',
      tierLine: 'Free hail-style airport infrastructure; no booking needed.',
    },
    {
      id: 'veh-group-pod',
      name: 'Group Pod',
      tier: 'paid',
      tierLine: 'Paid bookable vehicle for groups (₹1,199 scenario fare).',
    },
    {
      id: 'veh-personal-pod',
      name: 'Personal Pod',
      tier: 'paid',
      tierLine:
        'Paid bookable single-passenger vehicle (₹299 scenario fare) with Ride and Follow modes.',
    },
  ],

  scenarios: [
    {
      id: 'sc-1-flight',
      number: 1,
      title: 'Flight and planned journey',
      trigger:
        'Passenger arrives at the airport and enters flight details — the moment the service begins.',
      endState: 'Moving toward Gate B22 with a chosen next action.',
      stages: [
        {
          stageId: 'stage-context',
          text: 'Arrived at BLR, flight AI 505 to Delhi, phone in hand.',
          assetIds: ['asset-genui-1-1'],
          status: 'designed',
        },
        {
          stageId: 'stage-genui',
          text: 'Flight confirmed: gate, boarding time, and three next actions — gate, food, or shopping.',
          assetIds: ['asset-genui-1-2'],
          status: 'designed',
        },
        {
          stageId: 'stage-response',
          text: 'Mid-journey the gate changes; GenUI raises the alert with Navigate and Get-a-ride options.',
          assetIds: ['asset-genui-1-4'],
          status: 'designed',
          assumptionIds: ['as-flight-data'],
        },
        {
          stageId: 'stage-fulfilment',
          text: 'Phone-only scenario: no physical touchpoint is needed on a smooth journey.',
          assetIds: [],
          status: 'designed',
        },
        {
          stageId: 'stage-next-action',
          text: 'The journey continues to boarding; at arrival, baggage-belt guidance extends the same loop.',
          assetIds: ['asset-genui-1-6'],
          status: 'designed',
        },
      ],
      summarySentence:
        'A passenger enters flight details, gets a confirmed flight card with next actions, is caught by a gate-change alert, and continues to boarding.',
      gapIds: ['gap-missing-flight-states'],
    },
    {
      id: 'sc-2-accessibility',
      number: 2,
      title: 'Accessibility',
      trigger:
        'The passenger requests wheelchair support, or GenUI offers it from a stated profile preference.',
      endState: 'Assisted to Gate B22 by an attendant.',
      stages: [
        {
          stageId: 'stage-context',
          text: 'A 620 m walk from security to the gate is too far for this passenger.',
          assetIds: [],
          status: 'designed',
        },
        {
          stageId: 'stage-genui',
          text: 'Wheelchair Service card: free, route shown, attendant meets at the checkpoint.',
          assetIds: ['asset-genui-p5'],
          status: 'designed',
        },
        {
          stageId: 'stage-response',
          text: "The request routes to the airport's assistance staff — an existing external service.",
          assetIds: [],
          status: 'assumed-integration',
          ownership: 'external',
          assumptionIds: ['as-staff-dispatch'],
        },
        {
          stageId: 'stage-fulfilment',
          text: 'What the passenger sees after Request now was not designed — a documented gap.',
          assetIds: [],
          status: 'design-intent',
          gapIds: ['gap-no-request-confirmation'],
        },
        {
          stageId: 'stage-next-action',
          text: 'Assisted continuation to the gate, rejoining the boarding path.',
          assetIds: [],
          status: 'design-intent',
        },
      ],
      summarySentence:
        'A passenger who cannot cover the distance is offered a free wheelchair service, an attendant meets them at the checkpoint, and they continue to the gate assisted — the post-request screen remains a documented gap.',
      gapIds: ['gap-no-request-confirmation'],
    },
    {
      id: 'sc-3-dwell',
      number: 3,
      title: 'Useful dwell time',
      trigger:
        'Fifty minutes before boarding; the passenger asks what food is near the gate.',
      endState: 'Back on the route to the gate after eating or shopping.',
      stages: [
        {
          stageId: 'stage-context',
          text: 'Surplus time near the gate, and a preference for North Indian food.',
          assetIds: [],
          status: 'designed',
        },
        {
          stageId: 'stage-genui',
          text: 'A time-aware map of food options near the gate, personalised to the passenger.',
          assetIds: ['asset-genui-3-1'],
          status: 'designed',
        },
        {
          stageId: 'stage-response',
          text: 'Venue detail framed by remaining time — "You\'ve got 50 min" — with Start and Open Menu; a gifting parallel exists for retail.',
          assetIds: ['asset-genui-3-2', 'asset-genui-p2'],
          status: 'designed',
          assumptionIds: ['as-venue-data'],
        },
        {
          stageId: 'stage-fulfilment',
          text: 'Start hands the venue to step-by-step navigation; the meal itself happens in the restaurant.',
          assetIds: [],
          status: 'designed',
          statusNote: 'Handoff designed · venue is an external service',
          ownership: 'external',
        },
        {
          stageId: 'stage-next-action',
          text: 'Intended return toward boarding with updated remaining time — the resume screen was not designed.',
          assetIds: [],
          status: 'design-intent',
          gapIds: ['gap-no-resume-screen'],
        },
      ],
      summarySentence:
        'A passenger with fifty spare minutes gets a time-aware restaurant recommendation, navigates to it, and is intended to return toward boarding — the return screen was never designed.',
      gapIds: ['gap-no-resume-screen'],
    },
    {
      id: 'sc-4-mobility',
      number: 4,
      title: 'Mobility',
      trigger:
        'Fatigue during step-by-step wayfinding — "Tired? Book a ride" appears on the active route.',
      endState: 'At the gate, or at the lounge with a designed way back.',
      stages: [
        {
          stageId: 'stage-context',
          text: '470 m still to walk; the route already offers a free buggy as a normal step.',
          assetIds: ['asset-genui-2-3'],
          status: 'designed',
        },
        {
          stageId: 'stage-genui',
          text: 'Vehicle choice: free buggy on the route, or a paid pod — Personal ₹299, Group ₹1,199.',
          assetIds: ['asset-genui-2-4'],
          status: 'designed',
        },
        {
          stageId: 'stage-response',
          text: 'Booking confirmed and tracked: POD-042, one minute away, pickup at Escalator E2.',
          assetIds: ['asset-genui-2-6'],
          status: 'designed',
          assumptionIds: ['as-fleet-dispatch', 'as-payment', 'as-blr-pulse'],
        },
        {
          stageId: 'stage-fulfilment',
          text: 'Exterior displays identify the booked vehicle; interior screens support the ride with Ride or Follow and mid-ride re-planning.',
          assetIds: [
            'asset-buggy-exterior',
            'asset-grouppod-exterior',
            'asset-pod-dock',
            'asset-pod-interior',
          ],
          status: 'designed',
          statusNote: 'Designed screens · Assumed live feeds',
          ownership: 'collaborative',
          gapIds: ['gap-no-boarding-verification'],
          parallelEntry: {
            heading: 'Parallel entry: the kiosk',
            text: 'A passenger who simply encounters the physical pickup point sees wait time, route and vehicle information at the kiosk, scans a QR, and continues the booking on the phone.',
            assetIds: ['asset-kiosk-scene'],
            designedNote: 'QR handoff to the phone — designed.',
            assumedNote:
              'Kiosk–fleet synchronisation — assumed, never demonstrated.',
          },
        },
        {
          stageId: 'stage-next-action',
          text: 'To the gate — or the lounge first, with "call gate AMR when ready" as the designed return path.',
          assetIds: [],
          status: 'design-intent',
          gapIds: ['gap-no-dropoff-state'],
        },
      ],
      summarySentence:
        'A tired passenger chooses between the free buggy and a paid pod, tracks the booked vehicle, identifies it by its exterior display, and rides with in-ride re-planning — boarding verification and the drop-off state remain documented gaps.',
      gapIds: [
        'gap-no-boarding-verification',
        'gap-no-dropoff-state',
        'gap-kiosk-one-way',
      ],
      vehicleIds: ['veh-buggy', 'veh-group-pod', 'veh-personal-pod'],
      namingNote:
        'Older assets may label the Group Pod as Group AMR, Group Shuttle or family pod — all the same vehicle.',
    },
  ],

  gaps: [
    {
      id: 'gap-missing-flight-states',
      text: 'Intermediate states 1.3 and 1.5 were never designed; these are key states, not a continuous flow.',
    },
    {
      id: 'gap-no-request-confirmation',
      text: 'No post-request confirmation or attendant-tracking screen was designed.',
    },
    {
      id: 'gap-no-resume-screen',
      text: 'No post-meal return-to-boarding screen was designed; the loop closure is design intent.',
    },
    {
      id: 'gap-no-boarding-verification',
      text: 'No boarding-verification interaction was designed between booking and riding.',
    },
    {
      id: 'gap-no-dropoff-state',
      text: 'No drop-off or arrival state after In Transit was designed.',
    },
    {
      id: 'gap-kiosk-one-way',
      text: 'The kiosk hands off to the phone by QR; kiosk-and-fleet synchronisation was never demonstrated.',
    },
  ],

  assumptions: [
    { id: 'as-flight-data', label: 'Live flight information and gate updates' },
    { id: 'as-staff-dispatch', label: 'Service-provider and staff dispatch' },
    {
      id: 'as-venue-data',
      label: 'Venue availability, prices and hours (scenario data)',
    },
    {
      id: 'as-fleet-dispatch',
      label: 'Vehicle availability, dispatch and tracking',
    },
    { id: 'as-payment', label: 'Payment flows' },
    {
      id: 'as-blr-pulse',
      label: 'BLR Pulse platform integration (a real BIAL app)',
    },
  ],

  assets: [
    {
      id: 'asset-genui-1-1',
      alt: 'GenUI phone screen 1.1 — Entry: the passenger enters flight details to start the service.',
      kind: 'phone',
      ownership: 'i-owned',
      status: 'designed',
      caption: '1.1 — Entry',
    },
    {
      id: 'asset-genui-1-2',
      alt: 'GenUI phone screen 1.2 — Flight Confirmed: flight AI 505 confirmed with gate, boarding time and next actions.',
      kind: 'phone',
      ownership: 'i-owned',
      status: 'designed',
      caption: '1.2 — Flight Confirmed',
    },
    {
      id: 'asset-genui-1-4',
      alt: 'GenUI phone screen 1.4 — Gate Change: alert card with Navigate and Get-a-ride options.',
      kind: 'phone',
      ownership: 'i-owned',
      status: 'designed',
      caption: '1.4 — Gate Change',
    },
    {
      id: 'asset-genui-1-6',
      alt: 'GenUI phone screen 1.6 — Arrived: baggage-belt guidance after landing extends the same loop.',
      kind: 'phone',
      ownership: 'i-owned',
      status: 'designed',
      caption: '1.6 — Arrived',
    },
    {
      id: 'asset-genui-2-3',
      alt: 'GenUI phone screen 2.3 — Step-by-Step: active walking route with a free buggy offered as a normal step.',
      kind: 'phone',
      ownership: 'i-owned',
      status: 'designed',
      caption: '2.3 — Step-by-Step',
    },
    {
      id: 'asset-genui-2-4',
      alt: 'GenUI phone screen 2.4 — Vehicle Selector: free buggy on the route, or paid Personal Pod ₹299 and Group Pod ₹1,199.',
      kind: 'phone',
      ownership: 'i-owned',
      status: 'designed',
      caption: '2.4 — Vehicle Selector',
    },
    {
      id: 'asset-genui-2-6',
      alt: 'GenUI phone screen 2.6 — Live Tracking: booked vehicle POD-042 one minute away, pickup at Escalator E2.',
      kind: 'phone',
      ownership: 'i-owned',
      status: 'designed',
      caption: '2.6 — Live Tracking',
    },
    {
      id: 'asset-genui-3-1',
      alt: 'GenUI phone screen 3.1 — Restaurant Discovery: time-aware map of food options near the gate.',
      kind: 'phone',
      ownership: 'i-owned',
      status: 'designed',
      caption: '3.1 — Restaurant Discovery',
    },
    {
      id: 'asset-genui-3-2',
      alt: "GenUI phone screen 3.2 — Restaurant Discovery: venue detail framed by remaining time, \"You've got 50 min\", with Start and Open Menu.",
      kind: 'phone',
      ownership: 'i-owned',
      status: 'designed',
      caption: '3.2 — Restaurant Discovery',
    },
    {
      id: 'asset-genui-p2',
      alt: 'GenUI phone screen P2 — Gift Shopping: gifting recommendation as the retail parallel to food discovery.',
      kind: 'phone',
      ownership: 'i-owned',
      status: 'designed',
      caption: 'P2 — Gift Shopping',
    },
    {
      id: 'asset-genui-p5',
      alt: 'GenUI phone screen P5 — Wheelchair Service: free wheelchair service card with route shown and attendant meeting point.',
      kind: 'phone',
      ownership: 'i-owned',
      status: 'designed',
      caption: 'P5 — Wheelchair Service',
    },
    {
      id: 'asset-kiosk-scene',
      alt: 'Kiosk at a buggy arrival spot: physical pickup point showing wait and route information with a QR handoff to the phone.',
      kind: 'scene',
      ownership: 'collaborative',
      status: 'designed',
      caption: 'Kiosk at the pickup point — QR handoff to phone',
    },
    {
      id: 'asset-buggy-exterior',
      alt: 'Autonomous buggy exterior display showing vehicle ID, destination and route for long-range identification.',
      kind: 'display',
      ownership: 'collaborative',
      status: 'designed',
      caption: 'Buggy exterior display — identification at a distance',
    },
    {
      id: 'asset-grouppod-exterior',
      alt: 'Group Pod exterior display reading "04 Check-in Zone A / Sharma Group" — assignment confirmation before boarding.',
      kind: 'display',
      ownership: 'collaborative',
      status: 'designed',
      caption: 'Group Pod exterior display',
    },
    {
      id: 'asset-pod-dock',
      alt: 'Personal Pod dock tablet: identity match and Ride or Follow mode choice at the dock.',
      kind: 'display',
      ownership: 'collaborative',
      status: 'designed',
      caption: 'Personal Pod dock tablet — Ride or Follow',
    },
    {
      id: 'asset-pod-interior',
      alt: 'Personal Pod interior screen asking "Where to next?" with boarding countdown and mid-ride re-planning choices.',
      kind: 'display',
      ownership: 'collaborative',
      status: 'designed',
      caption: 'Personal Pod interior screen — Where to next?',
    },
  ],

  screenRail: {
    heading: 'Interface evidence',
    intro:
      'The architecture explains the service logic. These selected thesis screens show how the active scenario appeared to the passenger.',
    relationshipLabelText: {
      journey: 'Journey state',
      extension: 'Journey extension',
      alternative: 'Alternative vehicle touchpoint',
      parallel: 'Parallel entry — not a required step',
    },
    items: {
      'sc-1-flight': [
        {
          assetId: 'asset-genui-1-1',
          stageId: 'stage-context',
          explanation:
            'Passenger-entered flight details establish the context that starts the service.',
          relationship: 'journey',
        },
        {
          assetId: 'asset-genui-1-2',
          stageId: 'stage-genui',
          explanation:
            'The confirmed-flight state turns one flight context into a clear set of next actions.',
          relationship: 'journey',
        },
        {
          assetId: 'asset-genui-1-4',
          stageId: 'stage-response',
          explanation:
            'A gate change surfaces the deviation and offers navigation or mobility responses.',
          relationship: 'journey',
        },
        {
          assetId: 'asset-genui-1-6',
          stageId: 'stage-next-action',
          explanation:
            'Arrival guidance extends the same service logic after the outbound journey; it is not evidence of the missing intermediate states.',
          relationship: 'extension',
        },
      ],
      'sc-2-accessibility': [
        {
          assetId: 'asset-genui-p5',
          stageId: 'stage-genui',
          explanation:
            'The designed card makes the free wheelchair service, route, and meeting point visible before the undocumented post-request handoff.',
          relationship: 'journey',
        },
      ],
      'sc-3-dwell': [
        {
          assetId: 'asset-genui-3-1',
          stageId: 'stage-genui',
          explanation:
            'The first discovery state relates nearby food options to the passenger’s gate and available time.',
          relationship: 'journey',
        },
        {
          assetId: 'asset-genui-3-2',
          stageId: 'stage-response',
          explanation:
            'Venue detail keeps remaining time visible while offering navigation and menu actions.',
          relationship: 'journey',
        },
        {
          assetId: 'asset-genui-p2',
          stageId: 'stage-response',
          explanation:
            'Gift Shopping shows the same useful-dwell-time logic applied to a retail need.',
          relationship: 'alternative',
        },
      ],
      'sc-4-mobility': [
        {
          assetId: 'asset-genui-2-3',
          stageId: 'stage-context',
          explanation:
            'Active wayfinding exposes fatigue and distance, while the free buggy remains part of the normal route.',
          relationship: 'journey',
        },
        {
          assetId: 'asset-genui-2-4',
          stageId: 'stage-genui',
          explanation:
            'The selector distinguishes free buggy infrastructure from paid Personal Pod and Group Pod bookings.',
          relationship: 'journey',
        },
        {
          assetId: 'asset-genui-2-6',
          stageId: 'stage-response',
          explanation:
            'Live tracking identifies the booked vehicle, pickup point, wait time, and BLR Pulse handoff.',
          relationship: 'journey',
        },
        {
          assetId: 'asset-buggy-exterior',
          stageId: 'stage-fulfilment',
          explanation:
            'The buggy display supports long-range vehicle and destination identification for the free route service.',
          relationship: 'alternative',
        },
        {
          assetId: 'asset-grouppod-exterior',
          stageId: 'stage-fulfilment',
          explanation:
            'The Group Pod exterior display confirms assignment and destination before boarding the paid vehicle.',
          relationship: 'alternative',
        },
        {
          assetId: 'asset-pod-dock',
          stageId: 'stage-fulfilment',
          explanation:
            'The Personal Pod dock tablet supports identity matching and the Ride or Follow mode choice.',
          relationship: 'alternative',
        },
        {
          assetId: 'asset-pod-interior',
          stageId: 'stage-fulfilment',
          explanation:
            'The Personal Pod interior display keeps boarding time visible while supporting mid-ride re-planning.',
          relationship: 'alternative',
        },
        {
          assetId: 'asset-kiosk-scene',
          stageId: 'stage-fulfilment',
          explanation:
            'The kiosk is a separate physical entry where a passenger can inspect availability and hand off to the phone by QR.',
          relationship: 'parallel',
        },
      ],
    },
  },

  evidenceLabelText: {
    designed: 'Designed',
    'assumed-integration': 'Assumed integration',
    'design-intent': 'Design intent',
    speculative: 'Speculative extension',
    'not-evaluated': 'Not user evaluated',
  },

  ownershipLabelText: {
    'i-owned': 'I owned',
    collaborative: 'Collaborative',
    'team-context': 'Team context',
    external: 'External service',
  },

  deviationPhrase: "When the passenger's journey deviates",

  vehicleTierSummary:
    'Buggy — free hail infrastructure · Pods — paid bookings',

  genuiOwnershipNote: 'GenUI screens and flows — I owned',

  fallbackDigestIntro: 'The four scenarios in one read:',

  limitations: [
    'This architecture visual was drawn for this portfolio as a synthesis of the thesis system; the thesis itself had no single authored architecture diagram.',
    'Live flight data, indoor positioning, venue data, fleet dispatch, staff dispatch, payment and DigiYatra entry are assumed integrations — required by the design, never implemented.',
    'Deep personalisation and proactive sensing appear in some thesis screens as speculative extensions; they are not claimed as validated capabilities.',
    'No boarding verification, no service-completion screens, and no post-request confirmation were designed; where the journey resumes, that is design intent.',
    'The work was reviewed by a Virya designer and college faculty and demonstrated through interfaces, renders and motion. It was not approved by BIAL, not deployed, not tested with passengers, and produced no measured business results.',
  ],

  loopReturnLine:
    'The loop restarts: every next action becomes the next passenger context.',
};

export function getScenario(id: ScenarioId): Scenario {
  const scenario = content.scenarios.find((s) => s.id === id);
  if (!scenario) throw new Error(`Unknown scenario: ${id}`);
  return scenario;
}

export function getAsset(id: string): AssetRef {
  const asset = content.assets.find((a) => a.id === id);
  if (!asset) throw new Error(`Unknown asset: ${id}`);
  return asset;
}

export function getGap(id: string): Gap {
  const gap = content.gaps.find((g) => g.id === id);
  if (!gap) throw new Error(`Unknown gap: ${id}`);
  return gap;
}

export function getAssumption(id: string): Assumption {
  const assumption = content.assumptions.find((a) => a.id === id);
  if (!assumption) throw new Error(`Unknown assumption: ${id}`);
  return assumption;
}
