export const projectYears: Record<string, number> = {
  '/projects/rentomojo': 2026,
  '/projects/airport-amr': 2026,
  '/projects/vedapath': 2025,
  '/projects/zomato-delivery': 2022,
};

export const projectMarks: Record<string, { file: string; label: string; width?: number } | undefined> = {
  '/projects/rentomojo': { file: 'rentomojo.webp', label: 'RentoMojo' },
  '/projects/airport-amr': { file: 'virya.webp', label: 'Virya' },
  '/projects/vedapath': { file: 'vedapath.png', label: 'Vedapath' },
  '/projects/zomato-delivery': { file: 'zomato.svg', label: 'Zomato', width: 46 },
};

export const experience = [
  {
    company: 'RentoMojo',
    role: 'UI/UX and Visual Designer',
    dates: 'May 2026–present',
    work: [
      'Design the UI/UX of a learning app for around 1,200 delivery helpers and assembly workers across 30+ warehouses.',
      'Iterated the Baby & Kids PLP-to-PDP flow: category entry points, visual identity and interaction feedback. Best A/B-tested PDP layout raised cart-to-order conversion from 16.7% to 30.6%.',
      'Owned Amazon Brand Store design from scratch, including competitor analysis and customer interviews.',
      'Build PDP graphics workflows in Figma Weave; automate video ads and product demo graphics using Higgsfield.',
    ],
    brand: 'rentomojo',
  },
  {
    company: 'Elocien',
    role: 'Product Design Intern',
    dates: 'January–April 2025',
    work: [
      'Designed a structured creation workflow for an AI tutorial platform.',
      'Defined rewrite and apply actions so users could control AI revisions.',
    ],
    brand: 'elocien',
  },
  {
    company: 'Sutra Networks',
    role: 'UX Design Intern',
    dates: 'September–November 2021',
    work: ['Built reusable UI templates and adapted visual systems across digital and print, including advertisements for Floret.'],
    brand: 'sutra',
  },
];
