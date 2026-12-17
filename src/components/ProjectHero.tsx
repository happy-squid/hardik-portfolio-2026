import { Reading } from './Layout';

interface ProjectHeroProps {
  title: string;
  tags?: string[];
  promise?: string;
  heroAlt: string;
  /** Path to a looping background video (served from /public). Optional. */
  heroVideo?: string;
}

/**
 * ProjectHero renders the project title, one-line promise, and hero media.
 * When heroVideo is supplied the video plays silently on loop with no controls.
 * Aspect ratio: 4/3 on mobile, 16/7 on md+ breakpoint.
 */
export function ProjectHero({ title, tags, promise, heroAlt, heroVideo }: ProjectHeroProps) {
  return (
    <section aria-label="Project overview">
      {/* Title and promise — reading width */}
      <Reading className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-[#111] sm:text-4xl lg:text-[2.75rem]">
          {title}
        </h1>
        {tags && <ul aria-label="Project highlights" className="mt-6 flex flex-wrap gap-2">{tags.map(tag => <li key={tag} className="rounded-full border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-600">{tag}</li>)}</ul>}
        {promise && (
          <p className="mt-3 text-base text-neutral-500 sm:text-lg">
            {promise}
          </p>
        )}
      </Reading>

      {/* Hero media — aspect ratio switches at md breakpoint */}
      <div
        className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-neutral-100 md:aspect-auto"
      >
        {heroVideo ? (
          <video
            src={heroVideo}
            aria-label={heroAlt}
            autoPlay
            loop
            muted
            playsInline
            disablePictureInPicture
            className="h-full w-full object-cover md:h-auto md:object-contain"
          />
        ) : (
          <div
            role="img"
            aria-label={heroAlt}
            className="flex h-full w-full items-center justify-center"
          >
            <span className="text-sm text-neutral-400">
              Product screen composition — asset pending
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
