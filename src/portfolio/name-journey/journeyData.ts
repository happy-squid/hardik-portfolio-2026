import type { JourneyIconName } from './journeyIcons';

type JourneyStep = { label: string; icon: JourneyIconName; when: string; title: string; text: string };

/** Seven chapters, oldest first. `label` is what fits in the box; `icon` replaces it while the box is read. `when` is the full date. */
export const journey: JourneyStep[] = [
  { label: '9th', icon: 'computer', when: 'Ninth standard', title: 'My first computer', text: 'A place to try things and see what I could make.' },
  { label: '2019', icon: 'anchor', when: '2019', title: 'My first graphics', text: 'I tried Illustrator and found I liked making graphics.' },
  { label: '2020', icon: 'logo', when: '2020', title: 'Making identities', text: 'I started making brand identities and asking what held them together.' },
  { label: '2021', icon: 'play', when: '2021', title: 'Making things move', text: 'After Effects got me into motion design.' },
  { label: '2022', icon: 'book', when: '2022', title: 'Reading about design', text: 'I started reading about design and noticing the choices behind my work.' },
  { label: '22–26', icon: 'cap', when: '2022–26', title: 'Studying design at Srishti', text: 'I studied Human Centered Design and went deeper into the practice.' },
  { label: 'now', icon: 'armchair', when: '2026 · Now', title: 'UI/UX and Visual Designer at RentoMojo', text: 'I design the bit between “Will this fit?” and “Add to cart”, plus the app that trains our delivery helpers and assembly workers.' },
];
