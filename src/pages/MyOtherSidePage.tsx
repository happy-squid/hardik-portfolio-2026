import { AppShell } from '../components/AppShell';
import { Container, Reading } from '../components/Layout';
import { NearViewportVideo } from '../components/NearViewportVideo';
import { Link } from 'react-router-dom';

const photographyPlaceholders = [
  {
    title: 'Street study',
    src: '/projects/my-other-side/photography/street-study.webp',
    alt: 'A man walking with dogs along a sunlit path through dense greenery',
  },
  {
    title: 'Light and form',
    src: '/projects/my-other-side/photography/light-and-form.webp',
    alt: 'Flower sellers framed by warm hanging lights in a market stall',
  },
  {
    title: 'Quiet landscape',
    src: '/projects/my-other-side/photography/quiet-landscape.webp',
    alt: 'A passenger seated beside a city bus window',
  },
  {
    title: 'In transit',
    src: '/projects/my-other-side/photography/in-transit.webp',
    alt: 'Two men riding in the front of a vehicle in warm afternoon light',
  },
  {
    title: 'Hillside home',
    src: '/projects/my-other-side/photography/hillside-home.webp',
    alt: 'A small house surrounded by terraced green hills and trees',
  },
  {
    title: 'Still life',
    src: '/projects/my-other-side/photography/still-life.webp',
    alt: 'A white ceramic teapot lit against a black background',
  },
];

const visualDesignImages = [
  {
    src: '/projects/my-other-side/visual-design/speaker-render.webp',
    alt: 'Warm amber product render of a portable speaker',
  },
  {
    src: '/projects/my-other-side/visual-design/sword-in-stone.webp',
    alt: 'Atmospheric sword embedded in stone visual',
  },
  {
    src: '/projects/my-other-side/visual-design/tea-illustration.webp',
    alt: 'Black and white illustration of a hand holding a tea mug',
  },
  {
    src: '/projects/my-other-side/visual-design/octopus-illustration.webp',
    alt: 'Black and white octopus illustration on a red background',
  },
  {
    src: '/projects/my-other-side/visual-design/sword-detail.webp',
    alt: 'Close-up product render of an illuminated sword hilt',
  },
  {
    src: '/projects/my-other-side/visual-design/footwear-illustration.webp',
    alt: 'Black and white line illustration of a foot wearing a sandal',
  },
];

const logoIdentityMedia = [
  {
    type: 'image',
    src: '/projects/my-other-side/logo-identity/porcupine-wordmark.webp',
    alt: 'Porcupine symbol and wordmark applied to paper',
  },
  {
    type: 'image',
    src: '/projects/my-other-side/logo-identity/cook-my-site.webp',
    alt: 'Cook My Site identity applied to a white T-shirt',
  },
  {
    type: 'video',
    src: '/projects/my-other-side/logo-identity/logo-motion-01.mp4',
    alt: 'Logo identity motion study 1',
  },
  {
    type: 'image',
    src: '/projects/my-other-side/logo-identity/logo-sketches.webp',
    alt: 'Collection of six white logo explorations on a dark background',
  },
  {
    type: 'image',
    src: '/projects/my-other-side/logo-identity/sutronet-process.png',
    alt: 'Sutronet identity development from sketches to final mark',
  },
  {
    type: 'video',
    src: '/projects/my-other-side/logo-identity/logo-motion-02.mp4',
    alt: 'Logo identity motion study 2',
  },
  {
    type: 'image',
    src: '/projects/my-other-side/logo-identity/bat-apparel.webp',
    alt: 'BAT identity applied to a black athletic shirt',
  },
] as const;

const articles = [
  {
    title: 'Game Design Essentials: From Psychology to Interfaces',
    summary: 'Rules, systems and environments working together to create patterns of play.',
    href: 'https://medium.com/@hardikmonga311/how-game-design-shapes-player-behaviour-32a62158b95a',
    thumbnail: '/projects/my-other-side/articles/game-design.png',
  },
  {
    title: 'What Happens When Global Service Robots Meet Indian Crowds?',
    summary: 'Lessons from mall experiments, human-robot interaction research, and the dynamics of Indian public spaces.',
    href: 'https://medium.com/@hardikmonga311/what-happens-when-global-service-robots-meet-indian-crowds-8918b68713e3',
    thumbnail: '/projects/my-other-side/articles/service-robots.png',
  },
];

const motionStudies = [
  '/projects/my-other-side/am2.mp4',
  '/projects/my-other-side/motion/am1.mp4',
  '/projects/my-other-side/motion/am3.mp4',
  '/projects/my-other-side/motion/study-04.mp4',
  '/projects/my-other-side/motion/study-05.mp4',
];

function MediumMark() {
  return (
    <svg viewBox="0 0 48 24" aria-hidden="true" className="h-6 w-12 fill-current">
      <ellipse cx="12" cy="12" rx="11" ry="11" />
      <ellipse cx="31" cy="12" rx="6" ry="10.5" />
      <ellipse cx="43" cy="12" rx="3" ry="9" />
    </svg>
  );
}

function UnsplashMark() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="h-6 w-6 fill-current">
      <path d="M10 9V0h12v9H10Zm12 4h10v19H0V13h10v9h12v-9Z" />
    </svg>
  );
}

function PublicationMarks() {
  return (
    <div
      className="mt-3 flex flex-wrap items-center gap-4 text-white"
      aria-label="World Economic Forum, The Wire, The Indian Express, and others"
    >
      <span aria-hidden="true" className="text-center text-[9px] font-semibold leading-[0.82] tracking-tight">
        WORLD<br />ECONOMIC<br />FORUM
      </span>
      <span aria-hidden="true" className="inline-flex h-9 w-12 flex-col items-center justify-center bg-[#bd1e24] leading-none">
        <span className="text-[5px] font-semibold">THE</span>
        <span className="text-sm font-bold tracking-tight">WIRE</span>
      </span>
      <span aria-hidden="true" className="inline-flex items-center gap-1.5">
        <svg viewBox="0 0 20 28" className="h-8 w-5 fill-[#e52729]">
          <path d="M10.4 0c-.8 5.4 1.7 7.2 4.1 9.2 2.8 2.4 4.4 5.1 3.8 8.5-.5 3.2-2.8 6.7-7.5 10.3 1.1-3.2.5-5.7-2-8-3-2.9-4.6-5.4-3.7-9.2.7-3 2.7-6.4 5.3-10.8ZM4.5 8.5c-1.1 3.6.5 5.8 2.7 8.1 2.2 2.4 2.7 5.2 1.4 8.7C2.9 21.8.4 18.2 1.2 14c.4-2 1.5-3.8 3.3-5.5Z" />
        </svg>
        <span className="font-serif text-[7px] leading-[0.9]">The Indian<br /><span className="text-[9px] font-bold">EXPRESS</span></span>
      </span>
      <span aria-hidden="true" className="text-2xl text-neutral-500">+</span>
    </div>
  );
}

export function MyOtherSidePage() {
  return (
    <AppShell theme="dark">
      <Container>
        <article className="py-10 sm:py-14 lg:py-16" aria-labelledby="other-side-title">
          <header className="pb-10 sm:pb-14">
            <Reading>
              <h1 id="other-side-title" className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">My other side</h1>
              <p className="mt-5 text-lg leading-relaxed text-neutral-300 sm:text-xl">
                A space for photography, motion, graphic design, and writing—work that sits outside my product-design case studies but still shapes how I see and make things.
              </p>
            </Reading>
          </header>

          <section id="writing" aria-labelledby="writing-title" className="py-14 sm:py-20">
            <div className="mb-7">
              <div className="flex items-center gap-3">
                <h2 id="writing-title" className="text-2xl font-semibold text-white sm:text-3xl">Writing on</h2>
                <a
                  href="https://medium.com/@hardikmonga311"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Visit Hardik Monga on Medium"
                  className="inline-flex min-h-11 items-center text-white transition-opacity hover:opacity-70"
                >
                  <MediumMark />
                </a>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {articles.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group grid grid-cols-[5rem_1fr] gap-4 rounded-xl border border-neutral-800 bg-neutral-900/60 p-4 transition-colors hover:border-neutral-600 sm:grid-cols-[7rem_1fr]"
                >
                  <img src={item.thumbnail} alt="" loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-lg object-cover" />
                  <span className="flex min-w-0 flex-col">
                    <span className="text-lg font-semibold leading-snug text-white group-hover:underline">{item.title}</span>
                    <span className="mt-2 text-sm leading-relaxed text-neutral-400">{item.summary}</span>
                  </span>
                </a>
              ))}
            </div>
          </section>

          <section id="photography" aria-labelledby="photography-title" className="scroll-mt-8 py-14 sm:py-20">
            <div className="mb-7 lg:flex lg:items-start lg:justify-between lg:gap-10">
              <div>
                <div className="flex items-center gap-4">
                  <h2 id="photography-title" className="text-2xl font-semibold text-white sm:text-3xl">Photography</h2>
                  <a
                    href="https://unsplash.com/@hardikmonga"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Visit Hardik Monga on Unsplash"
                    className="inline-flex min-h-11 min-w-11 items-center justify-center text-white transition-opacity hover:opacity-70"
                  >
                    <UnsplashMark />
                  </a>
                </div>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-400">A responsive image wall for selected observations, places, and everyday details.</p>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-5 lg:mt-0 lg:grid-cols-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-neutral-500">Views</p>
                  <p className="mt-1 text-3xl font-semibold text-white">2M+</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-neutral-500">Downloads</p>
                  <p className="mt-1 text-3xl font-semibold text-white">10k+</p>
                </div>
                <div className="col-span-2 lg:col-span-1">
                  <p className="text-xs uppercase tracking-[0.14em] text-neutral-500">Published in</p>
                  <PublicationMarks />
                </div>
              </div>
            </div>
            <div className="columns-1 gap-6 px-3 sm:columns-2 sm:gap-4 sm:px-0 lg:columns-3">
              {photographyPlaceholders.map((item) => (
                <figure key={item.title} className="mb-6 break-inside-avoid sm:mb-4">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full rounded-xl border border-neutral-800"
                  />
                </figure>
              ))}
            </div>
          </section>

          <section id="motion" aria-labelledby="motion-title" className="scroll-mt-8 py-14 sm:py-20">
            <div className="grid gap-8">
              <div>
                <h2 id="motion-title" className="text-2xl font-semibold text-white sm:text-3xl">Motion design</h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-neutral-300">A home for short animation studies, visual loops, title experiments, and motion-led storytelling.</p>
              </div>
              <div className="columns-1 gap-6 px-3 sm:columns-2 sm:gap-4 sm:px-0">
                {motionStudies.map((src, index) => (
                  <figure key={src} className="mb-6 break-inside-avoid overflow-hidden rounded-xl sm:mb-4">
                    <NearViewportVideo
                      src={src}
                      ariaLabel={`Motion design study ${index + 1}`}
                      className="h-auto w-full rounded-xl object-contain"
                    />
                  </figure>
                ))}
              </div>
            </div>
          </section>

          <section id="graphic-design" aria-labelledby="graphic-title" className="scroll-mt-8 py-14 sm:py-20">
            <div className="mb-7">
              <h2 id="graphic-title" className="text-2xl font-semibold text-white sm:text-3xl">Visual design</h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-300">A flexible grid for posters, identity studies, campaigns, and editorial experiments.</p>
            </div>
            <div className="columns-1 gap-6 px-3 sm:columns-2 sm:gap-4 sm:px-0 lg:columns-3">
              {visualDesignImages.map((item) => (
                <figure key={item.src} className="mb-6 break-inside-avoid sm:mb-4">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full rounded-xl border border-neutral-800"
                  />
                </figure>
              ))}
            </div>
          </section>

          <section id="logo-identity" aria-labelledby="logo-identity-title" className="scroll-mt-8 py-14 sm:py-20">
            <div className="mb-7">
              <div className="flex items-center gap-3">
                <h2 id="logo-identity-title" className="text-2xl font-semibold text-white sm:text-3xl">Logo Identity Design</h2>
                <a
                  href="https://www.instagram.com/holy.pix/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Visit Holy Pix on Instagram"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center overflow-hidden rounded-lg transition-opacity hover:opacity-70"
                >
                  <img
                    src="/projects/my-other-side/logo-identity/holy-pix-logo.webp"
                    alt=""
                    decoding="async"
                    className="h-11 w-11 scale-[1.7] object-cover"
                  />
                </a>
              </div>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-300">Logo explorations, identity applications, and motion studies.</p>
            </div>
            <div className="columns-1 gap-6 px-3 sm:columns-2 sm:gap-4 sm:px-0 lg:columns-3">
              {logoIdentityMedia.map((item, index) => (
                <figure key={item.src} className="mb-6 break-inside-avoid overflow-hidden rounded-xl sm:mb-4">
                  {item.type === 'video' ? (
                    <NearViewportVideo
                      src={item.src}
                      ariaLabel={item.alt || `Logo identity motion study ${index + 1}`}
                      className="h-auto w-full rounded-xl object-contain"
                    />
                  ) : (
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full rounded-xl border border-neutral-800"
                    />
                  )}
                </figure>
              ))}
            </div>
          </section>

          <footer aria-labelledby="other-side-footer-title" className="border-t border-neutral-800 py-14 sm:py-16">
            <Reading>
              <h2 id="other-side-footer-title" className="text-2xl font-semibold text-white sm:text-3xl">Want to connect?</h2>
              <p className="mt-4 text-base leading-relaxed text-neutral-400">
                Get in touch to talk about design, collaboration, or new opportunities—or head back to the main portfolio.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="mailto:hardikmonga311@gmail.com"
                  className="inline-flex min-h-11 items-center rounded-full bg-white px-5 text-sm font-medium text-neutral-950 transition-colors hover:bg-neutral-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Email me
                </a>
                <Link
                  to="/"
                  className="inline-flex min-h-11 items-center rounded-full border border-neutral-700 px-5 text-sm font-medium text-white transition-colors hover:border-neutral-500 hover:bg-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Back to home
                </Link>
              </div>
            </Reading>
          </footer>

        </article>
      </Container>
    </AppShell>
  );
}
