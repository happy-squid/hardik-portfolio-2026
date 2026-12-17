export interface FieldEvidence {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  objectPosition?: string;
}

export interface PassengerDeviation {
  id: 'wheelchair' | 'terminal-transfer' | 'buggy-assistance' | 'baggage-repacking';
  number: string;
  stageLabel: string;
  title: string;
  signal: string;
  responseLabel: 'Designed response' | 'Design opportunity';
  response: string;
  returnTo: string;
  fieldEvidence: FieldEvidence;
}

export interface ExternalDependency {
  id: 'human' | 'screen';
  label: string;
  title: string;
  description: string;
  frictions: string[];
  evidence: FieldEvidence;
}

export interface ValueOpportunity {
  id: 'dwell-time' | 'paid-mobility';
  label: string;
  title: string;
  body: string;
  guardrail: string;
}

export interface AirportPersona {
  id: 'primary' | 'older-adult';
  label: string;
  title: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    sourceUrl?: string;
    sourceLabel?: string;
  };
  details: readonly (readonly [string, string])[];
  rationaleLabel: string;
  rationale: string;
  researchUrl?: string;
  researchLabel?: string;
}

export const airportPersonas: readonly AirportPersona[] = [
  {
    id: 'primary',
    label: 'Persona · thesis brief',
    title: 'Urban middle-class domestic traveller',
    image: {
      src: '/projects/airport-amr/research/urban-domestic-traveller-persona.webp',
      alt: 'Portrait of a man in a navy-and-white striped shirt used to represent the urban middle-class domestic traveller persona.',
      width: 360,
      height: 353,
    },
    details: [
      ['Age', '25–45'],
      ['Occupation', 'IT professional, corporate employee, entrepreneur, or consultant'],
      ['City', 'Tier-1 or Tier-2 urban resident — Bengaluru, Delhi, Mumbai, Hyderabad, or Pune'],
      ['Income group', 'Middle to upper-middle class'],
      ['Travel frequency', '3–8 flights per year'],
      ['Trip type', 'Work trips, visiting family, and short holidays'],
    ],
    rationaleLabel: 'Why this persona',
    rationale: 'The supplied thesis brief positions this persona within India’s middle-class domestic-travel growth, enabled by low-cost airlines that it notes account for roughly 70% of market capacity.',
  },
  {
    id: 'older-adult',
    label: 'Secondary but essential · research-informed',
    title: 'Older adult traveller',
    image: {
      src: '/projects/airport-amr/research/older-adult-supplied.webp',
      alt: 'Supplied illustrative portrait of an older man with grey hair wearing a blazer.',
      width: 600,
      height: 900,
    },
    details: [
      ['Age focus', '60+'],
      ['Journey context', 'May navigate a long terminal independently or with a companion'],
      ['Design focus', 'Clear information, rest points, and assistance on request'],
    ],
    rationaleLabel: 'Research basis',
    rationale: 'WHO notes there is no “typical” older person and recommends transport that supports a range of mobility needs with accessible information and helpful staff.',
    researchUrl: 'https://extranet.who.int/agefriendlyworld/age-friendly-practices/transportation/',
    researchLabel: 'WHO age-friendly transport guidance',
  },

];

export const passengerDeviations: PassengerDeviation[] = [
  {
    id: 'wheelchair',
    number: '01',
    stageLabel: 'Arrival → passenger entry',
    title: 'Wheelchair assistance is needed',
    signal: 'A passenger needs a wheelchair before continuing through the terminal.',
    responseLabel: 'Designed response',
    response: 'Offer assistance with a clear meeting point and status while keeping the onward journey visible.',
    returnTo: 'Passenger entry, security, and the route to the gate.',
    fieldEvidence: {
      src: '/projects/airport-amr/research/wheelchair-staging.webp',
      alt: 'Airport wheelchairs staged behind a metal railing near a terminal entrance.',
      caption: 'Field observation · wheelchairs staged near the terminal approach.',
      width: 1600,
      height: 1124,
      objectPosition: 'center 52%',
    },
  },
  {
    id: 'terminal-transfer',
    number: '02',
    stageLabel: 'Before passenger entry',
    title: 'A terminal transfer interrupts the route',
    signal: 'The passenger must change terminals before the expected journey can continue.',
    responseLabel: 'Design opportunity',
    response: 'Surface the verified shuttle stop, next service, and adjusted time to security in one recovery step.',
    returnTo: 'Passenger entry at the correct terminal.',
    fieldEvidence: {
      src: '/projects/airport-amr/research/inter-terminal-transfer-clockwise.png',
      alt: 'Inter-terminal shuttle bus at a marked airport shuttle stop with service displays.',
      caption: 'Field observation · inter-terminal shuttle stop and service information.',
      width: 1050,
      height: 1400,
      objectPosition: 'center 48%',
    },
  },
  {
    id: 'buggy-assistance',
    number: '03',
    stageLabel: 'Passenger entry → security',
    title: 'Buggy assistance becomes necessary',
    signal: 'Distance, fatigue, or luggage makes the next leg difficult without in-terminal support.',
    responseLabel: 'Designed response',
    response: 'Keep the active route visible while surfacing the free buggy option and its pickup context.',
    returnTo: 'The active security or gate route after assistance.',
    fieldEvidence: {
      src: '/projects/airport-amr/research/buggy-assistance.webp',
      alt: 'An airport buggy beside passenger luggage in a busy terminal arrival area.',
      caption: 'Field observation · an airport buggy supporting passenger movement.',
      width: 1600,
      height: 1070,
      objectPosition: 'center 52%',
    },
  },
  {
    id: 'baggage-repacking',
    number: '04',
    stageLabel: 'Passenger entry → security',
    title: 'Baggage needs resolution before security',
    signal: 'A bag needs repacking or another airline resolution before the passenger can proceed.',
    responseLabel: 'Design opportunity',
    response: 'Explain the repacking, airline-desk, or payment path without losing the route and time context.',
    returnTo: 'Security after the baggage issue is resolved.',
    fieldEvidence: {
      src: '/projects/airport-amr/research/baggage-repacking.webp',
      alt: 'Airport baggage repacking station with a weighing platform near passenger entry.',
      caption: 'Field observation · a baggage repacking and weighing station near entry.',
      width: 806,
      height: 887,
      objectPosition: 'center 54%',
    },
  },
];

export const additionalDeviationSignals = [
  'Missed boarding announcement',
  'Gate-change confusion',
  'Medical emergency',
  'Payment failure at a kiosk',
  'Travelling with an infant stroller',
] as const;

export const externalDependencies: ExternalDependency[] = [
  {
    id: 'human',
    label: 'Human dependency',
    title: 'Staff and co-passengers often become the fallback interface',
    description: 'When the journey breaks, help still depends on asking the right person at the right moment.',
    frictions: [
      'Language, confidence, and willingness to ask vary',
      'Information can change by staff member or shift',
      'Queues form around informal help points',
    ],
    evidence: {
      src: '/projects/airport-amr/research/staff-wayfinding.webp',
      alt: 'Airport staff member gesturing to give directions inside a terminal.',
      caption: 'Field observation · staff providing directional help in the terminal.',
      width: 845,
      height: 1234,
      objectPosition: 'center 30%',
    },
  },
  {
    id: 'screen',
    label: 'Screen dependency',
    title: 'FIDS, maps, apps, and signage split the answer across surfaces',
    description: 'The information exists, but the passenger must scan, translate, and reconnect it to their own journey.',
    frictions: [
      'Dense tables and maps require high-effort scanning',
      'Passengers switch between phone, screen, and signage',
      'Public information is rarely personalised to the active journey',
    ],
    evidence: {
      src: '/projects/airport-amr/research/fids-wayfinding.webp',
      alt: 'Passenger looking at airport flight information and wayfinding screens.',
      caption: 'Field observation · flight information, walking times, map, and services split across public screens.',
      width: 1600,
      height: 1200,
      objectPosition: 'center 48%',
    },
  },
];

export const valueOpportunities: ValueOpportunity[] = [
  {
    id: 'dwell-time',
    label: 'Opportunity 01',
    title: 'Make useful dwell time easier to act on',
    body: 'Once the passenger is stable and on route, nearby food or retail can be suggested with remaining time and distance still visible.',
    guardrail: 'A relevant option, not a manufactured deviation or a claim of measured revenue.',
  },
  {
    id: 'paid-mobility',
    label: 'Opportunity 02',
    title: 'Offer paid mobility as a choice, not as access',
    body: 'After the free buggy and assistance paths are clear, Personal Pod or Group Pod can support passengers who value privacy, luggage capacity, or direct pickup.',
    guardrail: 'Keep paid pods distinct from free airport assistance and test willingness to pay.',
  },
];
