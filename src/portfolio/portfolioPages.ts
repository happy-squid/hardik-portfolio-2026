import type { ComponentType } from 'react';
import { homePageData } from '../../src/data/home';
import { rentomojoProject } from '../../src/data/rentomojo';
import type { NameScriptControl } from './NameScriptHeading';
import { playPath } from './portfolioContent';

export const siteOrigin = 'https://hardikmonga.com';
export const siteName = homePageData.name;
export const shareImage = '/projects/airport-amr/hero/hero-genui-system-overview.webp';

type PageMeta = { title: string; description: string; image: string; caseStudy?: boolean };
type PageLoader = () => Promise<{ default: ComponentType<NameScriptControl> }>;

export const pages = {
  '/about': {
    title: 'About Hardik Monga',
    description: 'Hardik Monga is a product and interaction designer. Explore his design practice, experience at RentoMojo, and résumé.',
    image: shareImage,
    caseStudy: false,
    load: () => import('./AboutPage').then(page => ({ default: page.AboutPage })),
  },
  [playPath]: {
    title: 'Play · Hardik Monga',
    description: 'Photography, motion studies, visual design, brand identities, and writing by Hardik Monga.',
    image: shareImage,
    caseStudy: false,
    load: () => import('./PlayPage').then(page => ({ default: page.PlayPage })),
  },
  '/projects/airport-amr': {
    title: 'Autonomous Airport Mobility · Hardik Monga',
    description: 'An interaction design thesis exploring passenger interfaces across phones, airport kiosks, and autonomous vehicles.',
    image: '/projects/airport-amr/hero/hero-genui-system-overview.webp',
    caseStudy: true,
    load: () => import('../../src/pages/AirportProject').then(page => ({ default: page.AirportProject })),
  },
  '/projects/zomato-delivery': {
    title: 'Zomato Delivery Partner Case Study · Hardik Monga',
    description: 'Designing contextual guidance to help delivery partners find the right entrance after they arrive.',
    image: '/projects/zomato/drivers-ill.png',
    caseStudy: true,
    load: () => import('../../src/pages/ZomatoProject').then(page => ({ default: page.ZomatoProject })),
  },
  '/projects/vedapath': {
    title: 'Vedapath App Redesign · Hardik Monga',
    description: 'A mobile app redesign for browsing Hindu scriptures and finding a clearer path to reading each shloka.',
    image: '/projects/vedapath/01.png',
    caseStudy: true,
    load: () => import('../../src/pages/VedapathProject').then(page => ({ default: page.VedapathProject })),
  },
  '/projects/rentomojo': {
    title: 'RentoMojo Baby & Kids Case Study · Hardik Monga',
    description: 'Interaction design explorations for the RentoMojo Baby & Kids category, with interactive prototypes and an A/B-tested product page.',
    image: rentomojoProject.thumbnail.src,
    caseStudy: true,
    load: () => import('../../src/pages/RentomojoProject').then(page => ({ default: page.RentomojoProject })),
  },
} satisfies Record<string, PageMeta & { load: PageLoader }>;

export type PagePath = keyof typeof pages;
export type LoadedPage = { path: PagePath; Component: ComponentType<NameScriptControl> };

export const homeMeta: PageMeta = {
  title: 'Hardik Monga · Product and Interaction Designer',
  description: 'Explore Hardik Monga’s product and interaction design portfolio, including RentoMojo, airport mobility, Vedapath, and Zomato delivery.',
  image: shareImage,
};

export function pagePath(pathname: string) {
  return pathname.replace(/\/+$/, '') || '/';
}

export function isPortfolioPage(path: string): path is PagePath {
  return Object.hasOwn(pages, path);
}

export function getPageMeta(path: string): PageMeta {
  return isPortfolioPage(path) ? pages[path] : homeMeta;
}

export function canonicalUrl(path: string) {
  return siteOrigin + (path === '/' ? path : `${path}/`);
}

const person = {
  '@type': 'Person',
  '@id': `${canonicalUrl('/about')}#hardik-monga`,
  name: siteName,
  url: canonicalUrl('/about'),
  jobTitle: homePageData.role,
  sameAs: [homePageData.contact.linkedin],
};

export function getStructuredData(path: string) {
  const meta = getPageMeta(path);
  const url = canonicalUrl(path);
  const author = { '@id': person['@id'] };
  const entity = path === '/'
    ? { '@type': 'WebSite', name: siteName, url, author }
    : path === '/about'
      ? { '@type': 'ProfilePage', url, mainEntity: author }
      : {
        '@type': meta.caseStudy ? 'CreativeWork' : 'CollectionPage',
        name: meta.title,
        description: meta.description,
        url,
        image: siteOrigin + meta.image,
        author,
      };
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': [person, entity] }).replace(/</g, '\\u003c');
}

export async function loadPortfolioPage(pathname: string): Promise<LoadedPage | undefined> {
  const path = pagePath(pathname);
  if (!isPortfolioPage(path)) return;
  const { default: Component } = await pages[path].load();
  return { path, Component };
}
