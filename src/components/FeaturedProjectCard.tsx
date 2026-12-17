import { Link } from 'react-router-dom';
import type { FeaturedProject } from '../data/home';

/**
 * FeaturedProjectCard is a single clickable case-study card. The whole card is a
 * semantic Link to the project route; all information is visible without hover.
 */
export function FeaturedProjectCard({ project }: { project: FeaturedProject }) {
  const content = (
    <>
      <div className={`relative aspect-[16/10] w-full overflow-hidden ${project.thumbnail.fit === 'contain' ? 'bg-white' : 'bg-neutral-100'}`}>
        {project.thumbnail.video ? <video src={project.thumbnail.video} aria-label={project.title} autoPlay loop muted playsInline preload="metadata" className={`h-full w-full ${project.thumbnail.fit === 'contain' ? 'object-contain' : 'object-cover'}`} /> : <img
          src={project.thumbnail.src!}
          alt={project.thumbnail.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />}
        {project.ribbon && <span className="absolute left-0 top-5 bg-blue-700 py-2 pl-4 pr-7 text-xs font-semibold text-white" style={{ clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%)' }}>{project.ribbon}</span>}
      </div>

      <div className={`flex flex-1 flex-col gap-3 p-5 transition-colors ${project.invertContentOnHover ? 'group-hover:bg-black' : ''}`}>
        <h3 className={`text-lg font-semibold leading-snug text-[#111] transition-colors ${project.invertContentOnHover ? 'group-hover:text-white' : ''}`}>
          {project.title}
        </h3>
        {project.description && <p className={`text-sm leading-relaxed text-neutral-600 transition-colors ${project.invertContentOnHover ? 'group-hover:text-neutral-200' : ''}`}>
          {project.description}
        </p>}

        {project.tags && project.tags.length > 0 && <ul className="flex flex-wrap gap-2 pt-1">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className={`rounded-full border border-neutral-200 px-2.5 py-1 text-xs text-neutral-500 transition-colors ${project.invertContentOnHover ? 'group-hover:border-neutral-600 group-hover:text-white' : ''}`}
            >
              {tag}
            </li>
          ))}
        </ul>}

      </div>
    </>
  );

  if (!project.href) {
    return <article className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200">{content}</article>;
  }

  return (
    <Link
      to={project.href}
      className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 transition-colors hover:border-neutral-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111]"
    >
      {content}
    </Link>
  );
}
