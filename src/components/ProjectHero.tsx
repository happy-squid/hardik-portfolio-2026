import { Reading } from './Layout';

interface ProjectHeroProps {
  title: string;
  tags?: string[];
  promise?: string;
  heroAlt: string;
  heroImage: string;
}

export function ProjectHero({ title, tags, promise, heroAlt, heroImage }: ProjectHeroProps) {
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

      <img src={heroImage} alt={heroAlt} fetchPriority="high" className="w-full rounded-lg object-contain" />
    </section>
  );
}
