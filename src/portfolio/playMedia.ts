// Sizes come from the served files. Clips with a silent encoded track are marked as having no audible audio.
type MediaDimensions = { width: number; height: number };
type VideoDetails = MediaDimensions & { poster: string; hasAudio: boolean };
type GalleryMedia = MediaDimensions | VideoDetails;

export const playMedia: Record<string, GalleryMedia | undefined> = {
  '/projects/my-other-side/photography/street-study.webp': { width: 1467, height: 2200 },
  '/projects/my-other-side/photography/light-and-form.webp': { width: 1170, height: 779 },
  '/projects/my-other-side/photography/quiet-landscape.webp': { width: 2200, height: 1467 },
  '/projects/my-other-side/photography/in-transit.webp': { width: 1170, height: 1463 },
  '/projects/my-other-side/photography/hillside-home.webp': { width: 2200, height: 1467 },
  '/projects/my-other-side/photography/still-life.webp': { width: 1650, height: 2200 },
  '/projects/my-other-side/visual-design/speaker-render.webp': { width: 1080, height: 1080 },
  '/projects/my-other-side/visual-design/sword-in-stone.webp': { width: 1080, height: 1350 },
  '/projects/my-other-side/visual-design/tea-illustration.webp': { width: 1080, height: 1080 },
  '/projects/my-other-side/visual-design/octopus-illustration.webp': { width: 1080, height: 1080 },
  '/projects/my-other-side/visual-design/sword-detail.webp': { width: 1080, height: 1350 },
  '/projects/my-other-side/visual-design/footwear-illustration.webp': { width: 1080, height: 1080 },
  '/projects/my-other-side/logo-identity/porcupine-wordmark.webp': { width: 800, height: 800 },
  '/projects/my-other-side/logo-identity/cook-my-site.webp': { width: 1080, height: 1080 },
  '/projects/my-other-side/logo-identity/logo-motion-01.mp4': { width: 720, height: 720, poster: '/projects/my-other-side/posters/logo-motion-01.webp', hasAudio: false },
  '/projects/my-other-side/logo-identity/logo-sketches.webp': { width: 800, height: 800 },
  '/projects/my-other-side/logo-identity/sutronet-process.png': { width: 1644, height: 1204 },
  '/projects/my-other-side/logo-identity/logo-motion-02.mp4': { width: 720, height: 720, poster: '/projects/my-other-side/posters/logo-motion-02.webp', hasAudio: false },
  '/projects/my-other-side/logo-identity/bat-apparel.webp': { width: 1080, height: 1080 },
  '/projects/my-other-side/articles/game-design.png': { width: 1024, height: 628 },
  '/projects/my-other-side/articles/service-robots.png': { width: 1024, height: 576 },
  '/projects/my-other-side/am2.mp4': { width: 606, height: 1080, poster: '/projects/my-other-side/posters/am2.webp', hasAudio: true },
  '/projects/my-other-side/motion/am1.mp4': { width: 720, height: 720, poster: '/projects/my-other-side/posters/am1.webp', hasAudio: false },
  '/projects/my-other-side/motion/am3.mp4': { width: 1280, height: 720, poster: '/projects/my-other-side/posters/am3.webp', hasAudio: false },
  '/projects/my-other-side/motion/study-04.mp4': { width: 1280, height: 720, poster: '/projects/my-other-side/posters/study-04.webp', hasAudio: true },
  '/projects/my-other-side/motion/study-05.mp4': { width: 720, height: 720, poster: '/projects/my-other-side/posters/study-05.webp', hasAudio: true },
};
