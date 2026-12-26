import type { FeaturedProject } from './home';

export const rentomojoDeckHref = '/projects/rentomojo/presentation/deck/index.html?preview=1';

export const rentomojoProject = {
  title: 'Rentomojo Baby & Kids',
  description: 'Interaction design explorations for browsing and evaluating baby and kids’ rentals.',
  tags: ['Interaction design', 'Product discovery', 'Motion'],
  href: '/projects/rentomojo',
  thumbnail: {
    // The cover is the first frame of the loop.
    src: '/projects/rentomojo/thumbnail/one-tap-whole-app.webp',
    video: '/projects/rentomojo/thumbnail/one-tap-whole-app.mp4',
    mobileOpening: '/projects/rentomojo/thumbnail/one-tap-whole-app-opening.webp',
    mobileLoop: '/projects/rentomojo/thumbnail/one-tap-whole-app-mobile.webp',
    alt: 'Baby & Kids category button from the Rentomojo app, shown close up. It leads into the redesigned product images for a children’s chair and the 30.6% cart-to-order conversion of the best tested page layout.',
  },
} satisfies FeaturedProject;
