export interface CraftLens {
  id: string;
  label: string;
  title: string;
  claim: string;
  assetId: string;
  alt: string;
  details: Array<{ title: string; text: string }>;
}

export const craftLenses: CraftLens[] = [
  {
    id: 'change',
    label: '01 · Action hierarchy',
    title: 'Make the disruption legible before offering recovery',
    claim: 'The gate change is the first thing to understand; navigation and mobility are the next decisions.',
    assetId: 'asset-genui-1-4',
    alt: 'Gate Change GenUI screen showing a move from Gate B17 to Gate B22 with Navigate and Get a ride actions.',
    details: [
      { title: 'Change first', text: 'B17 → B22 carries the highest visual weight, so the passenger can reorient before choosing.' },
      { title: 'Two recovery paths', text: 'Navigate and Get a ride translate the alert into immediate, bounded actions.' },
      { title: 'Distance stays contextual', text: 'The walk estimate explains why mobility is relevant without forcing it as the default.' },
    ],
  },
  {
    id: 'compare',
    label: '02 · Decision framing',
    title: 'Compare mobility through consequences, not vehicle names',
    claim: 'Arrival time, ride time and scenario price make the choice understandable before commitment.',
    assetId: 'asset-genui-2-4',
    alt: 'Vehicle Selector GenUI screen comparing Personal Pod and Group Pod options with times and scenario prices.',
    details: [
      { title: 'Comparable structure', text: 'Both paid options use the same arrival, journey-time and price fields.' },
      { title: 'Choice before commitment', text: 'The passenger sees the consequence of each option before entering confirmation.' },
      { title: 'Scenario values', text: 'Prices and times communicate the tier; they are not verified operating data.' },
    ],
  },
  {
    id: 'continuity',
    label: '03 · Continuity in motion',
    title: 'Keep boarding context visible after the ride begins',
    claim: 'The mobility task does not replace the airport journey; the gate remains the governing context.',
    assetId: 'asset-genui-2-7',
    alt: 'In Transit GenUI screen showing three minutes to Gate B22 with optional food and shopping actions.',
    details: [
      { title: 'Primary state persists', text: 'Time to Gate B22 remains the first message during the ride.' },
      { title: 'Optional actions stay secondary', text: 'Food and shopping are available without competing with arrival progress.' },
      { title: 'Known edge remains visible', text: 'The thesis does not include final drop-off or boarding-verification states.' },
    ],
  },
];

export const surfaceGrammar = [
  {
    surface: 'Phone / GenUI',
    distance: 'Near · held',
    passengerJob: 'Understand, compare, confirm',
    interfaceRule: 'Detailed context and explicit consequences',
  },
  {
    surface: 'Pickup kiosk',
    distance: 'Standing · shared',
    passengerJob: 'Orient, see availability, start',
    interfaceRule: 'Parallel entry with a designed QR handoff',
  },
  {
    surface: 'Vehicle exterior',
    distance: 'Far-to-near · glance',
    passengerJob: 'Identify the right vehicle',
    interfaceRule: 'Route, assignment and readiness before detail',
  },
  {
    surface: 'Vehicle interior',
    distance: 'Seated · moving',
    passengerJob: 'Track progress and re-plan',
    interfaceRule: 'Persistent journey state with few large choices',
  },
] as const;

export interface BusinessEvaluationItem {
  lens: string;
  hypothesis: string;
  signals: string;
  guardrail: string;
  artifact?: ResearchArtifact;
}

export const businessEvaluation: BusinessEvaluationItem[] = [
  {
    lens: 'Passenger value',
    hypothesis: 'A contextual next action reduces uncertainty when the expected journey changes.',
    signals: 'Noticeability, decision confidence, recovery time, wrong-turn or help-seeking events',
    guardrail: 'Do not trade speed for intrusive personalisation or inaccessible prompts.',
    artifact: {
      src: '/projects/airport-amr/research/business-evaluation/passenger-service-blueprint.png',
      alt: 'Thesis service blueprint connecting the airport journey from taxi or metro through boarding with five passenger needs, frontstage touchpoints, backstage services and support systems.',
      title: 'Secondary-service blueprint',
      sourceLabel: 'Thesis service map · Historical framing',
      caption: 'The blueprint links common secondary-service needs to visible touchpoints, backstage providers and the operating systems a coordinated response would depend on.',
    },
  },
  {
    lens: 'Operational fit',
    hypothesis: 'A shared passenger-facing layer can make existing services easier to reach without replacing their operators.',
    signals: 'Handoff completion, stale-data incidents, dispatch exceptions, staff escalation load',
    guardrail: 'The interface must degrade safely when feeds, staff or fleet capacity are unavailable.',
    artifact: {
      src: '/projects/airport-amr/research/business-evaluation/operational-and-scaling-criteria.png',
      alt: 'Thesis evaluation board outlining revenue uplift, operational efficiency and scalability criteria including passenger flow, staff dependency, maintenance and long-term feasibility.',
      title: 'Operational and scaling criteria',
      sourceLabel: 'Thesis evaluation board · Concept framing',
      caption: 'This board broadens operational fit beyond the interface to cost, passenger flow, staff dependency, maintenance, sustainability and long-term feasibility.',
    },
  },
  {
    lens: 'Commercial relevance',
    hypothesis: 'Time-aware discovery may help passengers use dwell time without obscuring boarding priority.',
    signals: 'Qualified service discovery, completed bookings, abandoned actions, return-to-gate success',
    guardrail: 'Commercial prompts cannot outrank flight, accessibility or recovery needs.',
    artifact: {
      src: '/projects/airport-amr/research/business-evaluation/dwell-time-commercial-hypothesis.png',
      alt: 'Historical thesis board defining airport dwell time and relating a ten percent increase in dwell time to claimed retail and food-and-beverage revenue increases alongside concession charts.',
      title: 'Dwell-time commercial hypothesis',
      sourceLabel: 'Historical thesis board · Figures not independently reverified',
      caption: 'The historical board framed dwell time as a commercial opportunity. Its percentages and concession data remain unverified and are shown only as hypothesis context.',
    },
  },
] as const;

export const dependencyLayers = [
  {
    id: 'designed',
    label: 'Designed',
    summary: 'Passenger-facing interactions shown in thesis screens, renders or motion.',
    items: [
      ['Flight and gate states', 'Entry, confirmation, gate change and arrival guidance are visibly designed.'],
      ['Wayfinding and mobility', 'Route, comparison, confirmation, tracking and in-transit states exist.'],
      ['Physical touchpoints', 'Kiosk QR handoff and vehicle exterior/interior interfaces are demonstrated.'],
    ],
  },
  {
    id: 'assumed',
    label: 'Assumed',
    summary: 'Capabilities the experience needs but the thesis did not technically implement.',
    items: [
      ['Live operational data', 'Flight status, gates, venue availability and operating hours need reliable feeds.'],
      ['Position and dispatch', 'Indoor routing, fleet assignment, tracking and staff handoffs need operational systems.'],
      ['Shared state', 'Kiosk and phone may use the same fleet truth, but synchronisation was not demonstrated.'],
    ],
  },
  {
    id: 'speculative',
    label: 'Speculative',
    summary: 'Extensions explored to show adaptability, not validated product requirements.',
    items: [
      ['Opt-in personalisation', 'Preferences and trip purpose could adapt cards if passengers choose to share them.'],
      ['Proactive assistance', 'Accessibility and low-battery prompts require consent, dignity and reliable sensing.'],
      ['External handoffs', 'A platform handoff appears in one screen but was not defined as part of the service.'],
    ],
  },
  {
    id: 'unknown',
    label: 'Open gaps',
    summary: 'Critical service moments that remain unresolved rather than silently completed.',
    items: [
      ['Completion and resumption', 'Several flows have no explicit return-to-journey screen.'],
      ['Verification and payment', 'Passenger-to-vehicle verification, payment, refunds and cancellation were not designed.'],
      ['Failure recovery', 'No fallback state exists for stale routes, failed dispatch or unavailable services.'],
    ],
  },
] as const;

export interface ResearchArtifact {
  src: string;
  alt: string;
  title: string;
  sourceLabel: string;
  caption: string;
}

export interface ResearchRecord {
  title: string;
  evidence: string;
  decision: string;
  limitation: string;
  sources: string;
  artifacts?: ResearchArtifact[];
}

export const researchLibrary: ResearchRecord[] = [
  {
    title: 'Cross-surface mobility journey maps',
    evidence: 'Three team-ideation swimlanes map Autonomous Buggy, Group Pod and Personal Pod journeys across passenger, system, vehicle-screen, kiosk/signage and phone lanes. Together they make the handoffs from discovery or pre-booking through boarding, transit, transfer, baggage and onward movement explicit.',
    decision: 'Define each mobility service through coordinated touchpoints rather than a single vehicle interface: visible availability and transfer cues for the Buggy, shared verification and baggage continuity for the Group Pod, and ride-or-follow plus luggage continuity for the Personal Pod.',
    limitation: 'These swimlanes document concept requirements and intended interactions. They do not prove technical feasibility, airport approval, operational integration, passenger testing or implementation of every state.',
    sources: 'Team ideation swimlane maps for Gautam’s Autonomous Buggy, Mahie’s Group AMR and Rajalakshmi’s Solo Passenger Pod, supplied by Hardik',
    artifacts: [
      {
        src: '/projects/airport-amr/research/journey-swimlanes/autonomous-buggy-swimlane.png',
        alt: 'Swimlane journey map for Gautam’s autonomous low-floor airport buggy, showing six stages across passenger, system, on-vehicle display, kiosk and signage, and phone lanes.',
        title: 'Autonomous Buggy journey',
        sourceLabel: 'Concept map · Gautam’s Autonomous Buggy',
        caption: 'Six stages connect discovery and request to boarding, in-transit guidance, lift transfer and arrival across five service lanes.',
      },
      {
        src: '/projects/airport-amr/research/journey-swimlanes/group-pod-swimlane.png',
        alt: 'Swimlane journey map for Mahie’s group airport mobility concept, showing seven stages across passenger group, system, AMR screen, kiosk and signage, and phone lanes.',
        title: 'Group Pod journey',
        sourceLabel: 'Concept map · Mahie’s Group AMR',
        caption: 'Seven stages concentrate verification and boarding friction before a seated group journey coordinates check-in, baggage, lounge or gate choice and arrival.',
      },
      {
        src: '/projects/airport-amr/research/journey-swimlanes/personal-pod-swimlane.png',
        alt: 'Swimlane journey map for Rajalakshmi’s solo passenger airport pod, showing six stages across passenger, system, pod screen, kiosk and signage, and phone lanes.',
        title: 'Personal Pod journey',
        sourceLabel: 'Concept map · Rajalakshmi’s Solo Passenger Pod',
        caption: 'Six stages coordinate a pre-assigned solo pod through check-in, ride-or-follow mode, security, baggage handoff and post-security dwell.',
      },
    ],
  },
  {
    title: 'Market and interface scan',
    evidence: 'Historical interface examples and secondary-data boards compared airport and airline app coverage, adoption and service gaps.',
    decision: 'Explore a contextual GenUI layer instead of a standalone airport super-app.',
    limitation: 'The reproduced claims and market figures are historical thesis inputs. Their underlying external sources have not been independently reverified for this portfolio.',
    sources: 'Three supplied screenshots from the P012–P015 thesis market and interface scan; embedded external sources remain historical',
    artifacts: [
      {
        src: '/projects/airport-amr/research/library/airport-app-interface-scan.png',
        alt: 'Research board comparing mobile interface examples from Schiphol, Changi, Hong Kong and Bengaluru airport apps.',
        title: 'Airport app interface scan',
        sourceLabel: 'Historical desk research · Interface examples',
        caption: 'Examples compared itinerary, wayfinding, booking and airport-service patterns across four airport apps.',
      },
      {
        src: '/projects/airport-amr/research/library/airport-app-market-data.png',
        alt: 'Historical research board with charts comparing airport-app and airline-app use and the share of top airports with an active app.',
        title: 'Airport and airline app adoption',
        sourceLabel: 'Historical secondary data · Not independently reverified',
        caption: 'The thesis used external 2022–23 figures to question whether a standalone airport app could earn repeat adoption.',
      },
      {
        src: '/projects/airport-amr/research/library/airport-app-opportunity-framing.png',
        alt: 'Historical thesis board comparing airport and airline app service offerings and listing proposed reasons for declining airport-app use.',
        title: 'Situational support gap',
        sourceLabel: 'Thesis synthesis · Historical claim',
        caption: 'A feature comparison framed situational, in-airport support as the opportunity left between airport and airline apps.',
      },
    ],
  },
  {
    title: 'System and service mapping',
    evidence: 'A thesis system map organised the airport around people, operations, spaces, support and rules, with the passenger journey crossing those domains.',
    decision: 'Treat GenUI as a passenger-facing coordination layer across existing providers and touchpoints.',
    limitation: 'The supplied map is shown as historical team-context evidence. Individual authorship, operational completeness and airport validation remain unresolved.',
    sources: 'Supplied A3 airport system map, service architecture records and information-handoff documentation',
    artifacts: [
      {
        src: '/projects/airport-amr/research/library/airport-system-map.png',
        alt: 'Airport system map connecting people, operations, spaces, support and rules around the customer journey.',
        title: 'Airport ecosystem map',
        sourceLabel: 'Thesis system map · Team context',
        caption: 'People, operations, spaces, support and rules converge around the passenger journey, exposing dependencies beyond a single interface.',
      },
    ],
  },
  {
    title: 'Interaction alternatives',
    evidence: 'Five ideation boards explored interactive pillars, responsive floor cues, tagged-luggage handling, projected wayfinding and movable telepresence before the final GenUI direction.',
    decision: 'Use GenUI as the flexible response layer while carrying the alternatives’ strongest principles forward: guidance at the point of need, continuity across physical and digital touchpoints, and visible service status.',
    limitation: 'These boards are exploratory process evidence. Their sensors, tracking, projection, robotics, integrations and impact statements were not technically implemented, operationally validated or passenger-tested.',
    sources: 'Five supplied A2 ideation concept boards; embedded reference imagery and examples remain third-party context',
    artifacts: [
      {
        src: '/projects/airport-amr/research/interaction-alternatives/interactive-pillars.png',
        alt: 'Interactive Pillars concept board showing a passenger scanning a QR-enabled airport information pillar for personalised navigation and service access.',
        title: 'Interactive pillars',
        sourceLabel: 'A2 ideation · Shared physical touchpoint',
        caption: 'A screen-enabled pillar turns passive signage into a shared entry point, then hands personalised directions and service access to the passenger’s phone.',
      },
      {
        src: '/projects/airport-amr/research/interaction-alternatives/responsive-floor-service.png',
        alt: 'Floor as a Service Enabler concept board showing a passenger standing on a responsive tile that communicates buggy availability and waiting time.',
        title: 'Responsive floor service',
        sourceLabel: 'A2 ideation · Environmental interface',
        caption: 'Sensor-enabled tiles explore whether service availability and wait time could appear directly where a passenger requests assistance.',
      },
      {
        src: '/projects/airport-amr/research/interaction-alternatives/tagged-luggage-service.png',
        alt: 'Geotag and RFID luggage-service concept board showing a phone-controlled luggage AMR alongside AirTag, Bluetooth tracker and smart baggage references.',
        title: 'Tagged luggage service',
        sourceLabel: 'A2 ideation · Connected baggage',
        caption: 'Passenger-shared tag location is used to imagine on-demand AMR pickup, storage and delivery across luggage touchpoints.',
      },
      {
        src: '/projects/airport-amr/research/interaction-alternatives/floor-projection-wayfinding.png',
        alt: 'Floor Projections for Wayfinding concept board showing projected directional paths, animation studies and an airport-light-projection research reference.',
        title: 'Projected wayfinding',
        sourceLabel: 'A2 ideation · Dynamic environmental guidance',
        caption: 'Projected arrows and symbols explore route guidance that stays in the environment and could respond to changing terminal conditions.',
      },
      {
        src: '/projects/airport-amr/research/interaction-alternatives/telepresence-assistance.png',
        alt: 'Movable Telepresence Assistance concept board showing mobile screen robots supporting a passenger with a trolley and connecting airport services.',
        title: 'Movable telepresence assistance',
        sourceLabel: 'A2 ideation · Human assistance at distance',
        caption: 'A mobile telepresence concept brings staff guidance, route visibility and service connections alongside a passenger moving through the terminal.',
      },
    ],
  },
  {
    title: 'Review evidence',
    evidence: 'The work was reviewed by a Virya designer and college faculty and demonstrated through interfaces, renders and motion. A supplied working-session photo documents the team process, not those review events.',
    decision: 'Refine the passenger-facing system and integrate screens into team vehicle proposals.',
    limitation: 'The photo is not evidence of stakeholder review, passenger testing, formal usability testing or measured business validation. Public-release consent for the people shown remains unresolved.',
    sources: 'Recorded project-truth review boundary and supplied team-working-session photo',
    artifacts: [
      {
        src: '/projects/airport-amr/research/library/team-working-session-clockwise.png',
        alt: 'Four team members gathered around a laptop and project materials during a studio working session.',
        title: 'Team working session',
        sourceLabel: 'Process photo · Supplied by Hardik',
        caption: 'Process documentation from a team working session; it does not depict the Virya or faculty reviews and is not user-research evidence.',
      },
    ],
  },
];

export const validationRoadmap = [
  {
    phase: '01',
    title: 'Interface fidelity and comprehension',
    method: 'Re-export priority screens from canonical Figma nodes, then run task-based comprehension checks on phone and physical-display compositions.',
    decision: 'Can a passenger identify what changed, the next action and the consequence without explanation?',
  },
  {
    phase: '02',
    title: 'Moving-passenger simulation',
    method: 'Test with bags, divided attention, time pressure and distance from kiosk or vehicle displays in a controlled mock terminal.',
    decision: 'Which information survives motion, glare, distance and stress—and what should be removed?',
  },
  {
    phase: '03',
    title: 'Operational handoff rehearsal',
    method: 'Tabletop the staff, venue and fleet workflows with stale data, unavailable services and dispatch failure scenarios.',
    decision: 'Where must the passenger interface expose uncertainty, fallback or a human handoff?',
  },
  {
    phase: '04',
    title: 'Controlled pilot measurement',
    method: 'If integrations are feasible, pilot one bounded deviation and compare noticeability, completion, recovery and escalation signals.',
    decision: 'Does the service improve recovery without increasing distraction, exclusion or operational burden?',
  },
] as const;
