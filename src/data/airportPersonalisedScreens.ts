export interface AirportPersonalisedScreen {
  id: string;
  title: string;
  context: string;
  description: string;
  src: string;
  alt: string;
}

export const airportPersonalisedScreens: AirportPersonalisedScreen[] = [
  {
    id: 'purpose-aware-gifting',
    title: 'Purpose-aware gifting',
    context: 'Trip purpose · Visiting family',
    description:
      'Turns a known trip purpose into a concise gifting suggestion with nearby airport inventory and scenario prices, while leaving the passenger to inspect rather than auto-purchase.',
    src: '/projects/airport-amr/personalised-screens/purpose-aware-gifting.png',
    alt: 'ChatGPT concept screen suggesting two gift hampers at BLR Airport because the passenger is visiting family.',
  },
  {
    id: 'wishlist-nearby',
    title: 'A saved wish, surfaced nearby',
    context: 'Saved intent · Wishlist',
    description:
      'Connects a saved book to a store two minutes from the gate, turning recognition into a direct navigation choice instead of a generic retail recommendation.',
    src: '/projects/airport-amr/personalised-screens/wishlist-nearby.png',
    alt: 'ChatGPT concept screen showing Atomic Habits from a saved wishlist at a store two minutes from Gate B22.',
  },
  {
    id: 'wheelchair-assistance',
    title: 'Assistance without assumption',
    context: 'Accessibility preference · Opt-in',
    description:
      'Offers wheelchair assistance as a clear yes-or-no choice, with the pickup checkpoint and service timing visible before the passenger commits.',
    src: '/projects/airport-amr/personalised-screens/wheelchair-assistance.png',
    alt: 'ChatGPT concept screen offering free wheelchair assistance near Gate B22 with Request now and No thanks actions.',
  },
  {
    id: 'prayer-room',
    title: 'A timely space for prayer',
    context: 'Journey timing · Prayer time',
    description:
      'Uses time and location to surface the closest multi-faith prayer room, then provides a direct route without interrupting the broader boarding journey.',
    src: '/projects/airport-amr/personalised-screens/prayer-room.png',
    alt: 'ChatGPT concept screen locating a multi-faith prayer room three minutes away for Asr prayer.',
  },
  {
    id: 'infant-stroller',
    title: 'Family support at the right moment',
    context: 'Travelling party · Infant',
    description:
      'Brings the airport’s complimentary stroller service, pickup point and eligibility into one prompt when the passenger is travelling with a small child.',
    src: '/projects/airport-amr/personalised-screens/infant-stroller.png',
    alt: 'ChatGPT concept screen offering a complimentary infant stroller from the information desk at BLR Airport.',
  },
  {
    id: 'travel-connectivity',
    title: 'Connectivity matched to the trip',
    context: 'Destination · International travel',
    description:
      'Compares an instantly activated eSIM with a nearby physical SIM so the passenger can choose between speed, coverage and an in-person handoff.',
    src: '/projects/airport-amr/personalised-screens/travel-connectivity.png',
    alt: 'ChatGPT concept screen comparing an Airtel eSIM with a Jio physical SIM before an international flight.',
  },
];
