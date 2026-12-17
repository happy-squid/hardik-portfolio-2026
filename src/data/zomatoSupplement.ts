/** Material present on Hardik's original case study; existing local copy stays authoritative. */
export const zomatoSourceUrl = 'https://hardikmonga.com/projects/project-1.html';

export const literatureGroups = [
  {
    title: 'How the system manages delivery work',
    summary: 'The original review grouped platform rules, worker representation, public policy and institutional support. This establishes the wider service context around the navigation problem.',
    items: [
      ['FairworkProjectRating(qz.com).png', 'Fairwork platform labour-practice rating · Quartz'],
      ['ZOMATO-termination-t&c.png', 'Delivery-partner termination terms · Zomato'],
      ['thenewsminute(govt.law).png', 'Gig-worker protection and government policy · The News Minute'],
      ['training provided(the wire).png', 'Delivery-worker training · The Wire'],
      ['defindia-pg5-about.png', 'Digital inclusion and institutional support · Digital Empowerment Foundation'],
      ['the hindu 5.png', 'Worker representation and recognition · The Hindu'],
    ],
  },
  {
    title: 'How scale reshapes the delivery economy',
    summary: 'Demand, staffing, fuel costs and alternative delivery models appear together in the collected reporting. These pressures informed the broader systems exploration.',
    items: [
      ['economicTimes - Lack of DPs.png', 'Delivery-partner shortages · Economic Times'],
      ['economicTimes - Increased Orders.png', 'Growth in delivery demand · Economic Times'],
      ['economicTimes - SwiggyFuelPolicy.png', 'Fuel policy and rider costs · Economic Times'],
      ['economicTimes - EVs.png', 'Electric vehicles for delivery · Economic Times'],
      ['economicTimes - ExploringOtherOptions.png', 'Alternative delivery models · Economic Times'],
      ['economicTimes - Restraunts Impacted.png', 'Impact on restaurant operations · Economic Times'],
      ['economicTimes - Grab.in.png', 'Alternative gig-work model · Economic Times'],
    ],
  },
  {
    title: 'What delivery work feels like on the ground',
    summary: 'The collected articles describe working conditions, income uncertainty, safety and support. They explain why rest and charging were explored alongside wayfinding.',
    items: [
      ['thenewsminute2.png', 'Delivery work in extreme weather · The News Minute'],
      ['thenewsminute.png', 'Working hours and pay · The News Minute'],
      ['the hindu.png', 'Delivery-worker conditions · The Hindu'],
      ['the hindu 2.png', 'Income uncertainty · The Hindu'],
      ['the hindu 3.png', 'Health and safety · The Hindu'],
      ['the hindu 4.png', 'Social security · The Hindu'],
      ['toi-article.png', 'Public perception of delivery workers · Times of India'],
    ],
  },
];

export const systemArtifacts = [
  {
    title: 'The constraints around every order',
    body: 'The mind map connects navigation with food, rest, charging, income and safety. It records the wider problem space before the project narrowed to entrance-finding.',
    src: '/projects/zomato/Delivery-MindMap.png',
    alt: 'Delivery-worker mind map connecting working conditions, basic needs and delivery constraints.',
  },
  {
    title: 'Where design could intervene',
    body: 'The opportunity map links those needs to possible interventions. It provides the context for the two alternatives below: AR guidance and integrated rest stops.',
    src: '/projects/zomato/leverage-map.png',
    alt: 'Opportunity map relating delivery-worker needs to possible design interventions.',
  },
  {
    title: 'The baseline pickup-to-drop flow',
    body: 'The original case describes this flow as a synthesis of delivery-partner vlogs and street-level observation. It maps decisions across an order, complementing the local delivery-gap map above.',
    src: '/projects/zomato/user-flow.jpeg',
    alt: 'Baseline delivery flow showing decisions and handoffs between pickup and customer drop-off.',
  },
];

export const zomatoTakeaways = [
  ['Small breakdowns accumulate', 'Mapping repeated moments at the door and between orders helped make an everyday service problem visible.'],
  ['Place guidance inside the existing flow', 'The reached-location screen is the point where shared references can help without introducing a separate navigation mode.'],
  ['Reduce the concept to its useful core', 'Moving away from spatial AR kept the focus on location-specific photos, notes and community voting. The local scope keeps rest stops as future work.'],
];

export const sourceMedia = {
  video: {
    title: 'Delivery, as lived',
    body: 'Delivery-partner footage referenced in the original case study provides context for the shift and delivery journey.',
    embed: 'https://www.youtube.com/embed/6MWDPjJFPIY',
    href: 'https://www.youtube.com/watch?v=6MWDPjJFPIY',
    action: 'Play reference video',
  },
  prototype: {
    title: 'Explore the original Figma prototype',
    body: 'The original prototype places Community Landmarks inside the reached-location screen. Riders can inspect shared photos and notes, vote on useful guidance and contribute a reference.',
    embed: 'https://embed.figma.com/proto/ObD9xcbxwJ1p26tZNwXQJZ/zomato-delivery-app?page-id=0%3A1&node-id=1-2&starting-point-node-id=1%3A2&embed-host=share',
    href: 'https://www.figma.com/proto/ObD9xcbxwJ1p26tZNwXQJZ/zomato-delivery-app?page-id=0%3A1&node-id=1-2&starting-point-node-id=1%3A2',
    action: 'Load Figma prototype',
  },
};
