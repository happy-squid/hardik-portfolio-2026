import type { FeaturedProject } from './home';

export const rentomojoDeckHref = '/projects/rentomojo/presentation/deck/index.html?preview=1';

export const rentomojoProject = {
  title: 'Rentomojo Baby & Kids',
  description: 'Interaction design explorations for browsing and evaluating baby and kids’ rentals.',
  tags: ['Interaction design', 'Product discovery', 'Motion'],
  href: '/projects/rentomojo',
  thumbnail: {
    src: '/projects/rentomojo/presentation/deck/images/preview-video.webp',
    alt: 'Rentomojo mobile catalogue with a yellow category banner above the product listings.',
  },
} satisfies FeaturedProject;
