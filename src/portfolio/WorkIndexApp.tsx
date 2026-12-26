import { LinkArrow } from './LinkArrow';
import { projectArrows } from './projectArrows';
import { lazy, Suspense, useEffect, useState } from 'react';
import type { ComponentType, LazyExoticComponent } from 'react';
import { BrowserRouter, Link, NavLink, Navigate, Route, Routes, useLocation, useSearchParams } from 'react-router-dom';
import { ScrollToTop } from '../components/ScrollToTop';
import { HeaderLogo } from './HeaderLogo';
import { ProjectFooterPreviewContext, type ProjectFooterPreviewProps } from '../components/ProjectFooterPreviewContext';
import { homePageData, type FeaturedProject } from '../data/home';
import { projectReadTime } from '../data/projectReadTime';
import { projectMarks, projectYears } from './workIndexData';
import { NameJourney } from './name-journey/NameJourney';
import type { NameScriptControl } from './NameScriptHeading';
import { intro, playPath, featuredProjects, workProjects, type WorkProject } from './portfolioContent';
import { canonicalUrl, getPageMeta, getStructuredData, isPortfolioPage, pagePath, pages, siteOrigin, type LoadedPage, type PagePath } from './portfolioPages';
import { useNearViewport } from './useNearViewport';
import { afterFirstPreview } from './afterFirstPreview';
import { MotionThumbnail } from './MotionThumbnail';

const { name, resumeUrl, contact } = homePageData;
const FooterDesk = lazy(() => import('./FooterDesk').then(module => ({ default: module.FooterDesk })));
const lazyPages = Object.fromEntries(
  Object.entries(pages).map(([path, page]) => [path, lazy(page.load)]),
) as Record<PagePath, LazyExoticComponent<ComponentType<NameScriptControl>>>;

const groupsByYear = new Map<number | 'More work', WorkProject[]>();
for (const project of workProjects) {
  const year = projectYears[project.href] ?? 'More work';
  const yearProjects = groupsByYear.get(year) ?? [];
  yearProjects.push(project);
  groupsByYear.set(year, yearProjects);
}
const groupedProjects = [...groupsByYear].sort(([first], [second]) => (Number(second) || 0) - (Number(first) || 0));
const galleryProjects = groupedProjects.flatMap(([year, projects]) => projects.map(project => ({ year, project })));

function Thumbnail({ project, className, decorative = false, mobile = false, priority = false, playOn = 'view' }: {
  project: FeaturedProject;
  className?: string;
  decorative?: boolean;
  mobile?: boolean;
  priority?: boolean;
  playOn?: 'view' | 'hover';
}) {
  const { src, alt, video, mobileOpening, mobileLoop } = project.thumbnail;
  const [openingFailed, setOpeningFailed] = useState(false);
  if (!src) {
    return <video className={className} src={video} aria-hidden={decorative || undefined} aria-label={decorative ? undefined : alt} preload="none" muted playsInline />;
  }
  const opening = mobile && priority && !openingFailed ? mobileOpening : undefined;
  const cover = (
    <picture>
      {opening && <source media="(max-width: 760px) and (prefers-reduced-motion: no-preference)" type="image/webp" srcSet={opening} />}
      <source media={mobile ? '(max-width: 760px)' : '(min-width: 761px)'} srcSet={src} />
      <img ref={opening ? image => {
        // The preload scanner can hit a missing opening before React hydrates.
        if (image?.complete && !image.naturalWidth) setOpeningFailed(true);
      } : undefined}
        onError={opening ? () => setOpeningFailed(true) : undefined}
        className={className} alt={decorative ? '' : alt} loading={playOn === 'view' ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'} decoding={priority ? 'auto' : 'async'} />
    </picture>
  );
  if (!video) return cover;
  return (
    <MotionThumbnail firstMobile={mobile && priority} fallback={mobile ? mobileLoop : undefined}
      mobile={mobile} video={video} playOn={playOn}>
      {cover}
    </MotionThumbnail>
  );
}

type ProjectArrow = keyof typeof projectArrows;

function ProjectReadMeta({ href }: { href: string }) {
  const mark = projectMarks[href];
  const minutes = projectReadTime(href);
  if (!mark && !minutes) return null;

  return (
    <span className="lab-project-meta">
      {mark && <img className="lab-project-mark" src={`/project-marks/${mark.file}`} alt={mark.label} width={mark.width ?? 22} height={22} />}
      {minutes && <span className="lab-read-time">~{minutes} min read</span>}
    </span>
  );
}

function WorkProjectLink({ project, arrow, active, onPreview, showArtwork = false, priority = false }: {
  project: WorkProject;
  arrow?: ProjectArrow;
  active?: boolean;
  onPreview?: (href: string) => void;
  showArtwork?: boolean;
  priority?: boolean;
}) {
  const minutes = projectReadTime(project.href);
  return (
    <Link
      to={project.href}
      className={active ? 'lab-project is-previewed' : 'lab-project'}
      onPointerEnter={event => { if (event.pointerType === 'mouse') onPreview?.(project.href); }}
      onFocus={() => onPreview?.(project.href)}
    >
      {showArtwork && <div className="lab-mobile-art"><Thumbnail project={project} decorative mobile priority={priority} /></div>}
      <span className="lab-project-copy"><strong>{project.title}</strong>
        {showArtwork ? <ProjectReadMeta href={project.href} />
          : minutes && <span className="sr-only">About {minutes} minutes to read</span>}
      </span>
      {arrow && <svg aria-hidden="true" className="lab-arrow" data-arrow={arrow} viewBox="0 0 16 16"
        width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        <path d={projectArrows[arrow]} />
      </svg>}
    </Link>
  );
}

function MobileWorkGallery() {
  const [year, setYear] = useState(galleryProjects[0]?.year);
  const syncYear = (list: HTMLUListElement) => {
    const firstCard = list.firstElementChild;
    if (!firstCard) return;

    const start = firstCard.getBoundingClientRect().left + list.scrollLeft;
    let nearest = 0;
    let distance = Number.POSITIVE_INFINITY;
    for (const [index, card] of Array.from(list.children).entries()) {
      const offset = Math.abs(card.getBoundingClientRect().left - start);
      if (offset < distance) {
        distance = offset;
        nearest = index;
      }
    }
    setYear(galleryProjects[nearest].year);
  };

  return (
    <section className="lab-mobile-gallery" aria-label="Projects">
      <h2 className="lab-gallery-year" aria-live="polite" aria-atomic="true">{year}</h2>
      <ul className="lab-project-list" onScroll={event => syncYear(event.currentTarget)}>
        {galleryProjects.map(({ project }, index) => (
          <li key={project.href}><WorkProjectLink project={project} showArtwork priority={index === 0} /></li>
        ))}
      </ul>
    </section>
  );
}

function WorkIndex() {
  const [params] = useSearchParams();
  const choice = params.get('arrow');
  const arrow = choice === 'chevron' || choice === 'diagonal' ? choice : 'right';
  const [active, setActive] = useState(workProjects[0]?.href);
  const preview = workProjects.find(project => project.href === active);

  return (
    <main id="main-content" className="lab-container">
      <header className="lab-intro">
        <NameJourney name={name}><p>{intro}</p></NameJourney>
      </header>
      <div className="lab-index">
        <section aria-label="Projects">
          {groupedProjects.map(([year, projects], i) => (
            <section className="lab-project-year" aria-labelledby={`work-year-${i}`} key={year}>
              <h2 id={`work-year-${i}`}>{year}</h2>
              <ul>
                {projects.map(project => (
                  <li key={project.href}>
                    <WorkProjectLink project={project} arrow={arrow} active={project.href === active} onPreview={setActive} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </section>
        {workProjects.map(project => (
          <figure className="lab-preview" key={project.href} hidden={project !== preview}>
            <ProjectReadMeta href={project.href} />
            <Link className="lab-preview-link" to={project.href} aria-label={`Open case study: ${project.title}`}>
              <Thumbnail className="lab-preview-art" project={project} priority={project === workProjects[0]} />
            </Link>
            <figcaption>{project.description}</figcaption>
          </figure>
        ))}
      </div>
      <MobileWorkGallery />
    </main>
  );
}

function Masthead({ play }: { play: boolean }) {
  return (
    <header className="lab-masthead">
      <HeaderLogo />
      <nav aria-label="Primary">
        <NavLink to="/" end>Work</NavLink>
        <div className="play-link"><NavLink to={playPath} onClick={() => { if (play) window.scrollTo(0, 0); }}>Play</NavLink>
        {play && <button className="lab-shuffle" form="shuffle-gallery" aria-label="Shuffle Play gallery" title="Shuffle gallery">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M2 5h3c6 0 8 14 14 14h3m-4-4 4 4-4 4M2 19h3c6 0 8-14 14-14h3m-4-4 4 4-4 4"/>
        </svg>
      </button>}</div>
        <NavLink to="/about">About</NavLink>
      </nav>
    </header>
  );
}

function NextProjectPreview({ href, title }: ProjectFooterPreviewProps) {
  const project = featuredProjects.find(project => project.href === href);
  return (
    <nav className="lab-next-project" aria-label="Continue to another project">
      <Link to={href} className="lab-next-link">
        <span className="lab-next-label">
          <span>{title}</span>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor"
            strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"><path d={projectArrows.right} /></svg>
        </span>
        {project && <Thumbnail className="lab-next-art" project={project} decorative playOn="hover" />}
      </Link>
    </nav>
  );
}

const renderNextProjectPreview = (props: ProjectFooterPreviewProps) => <NextProjectPreview {...props} />;

function Footer() {
  const home = useLocation().pathname === '/';
  const { ref, reached } = useNearViewport('120px 0px');
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!home || ready) return;
    const controller = new AbortController();
    afterFirstPreview(() => setReady(true), controller.signal);
    return () => controller.abort();
  }, [home, ready]);
  return <footer className="lab-footer" onClick={event => {
    const link = (event.target as Element).closest('a');
    if (link?.href === window.location.href) window.scrollTo(0, 0);
  }}>
    <nav aria-label="Footer">
      <div><a href={resumeUrl}>Résumé<LinkArrow /></a><a href="#main-content" onClick={() => window.scrollTo(0, 0)}>Top<LinkArrow up /></a></div>
      <div><Link to="/">Home</Link><Link to={playPath}>Play</Link></div>
      <div><Link to="/about">About</Link><a href={contact.linkedin}>LinkedIn<LinkArrow /></a></div>
      <div><a href="https://medium.com/@hardikmonga311">Medium<LinkArrow /></a><a href="https://unsplash.com/@hardikmonga">Unsplash<LinkArrow /></a></div>
      <div><a href="https://www.instagram.com/holy.pix/">Instagram<LinkArrow /></a><a href={`mailto:${contact.email}`}>Email<LinkArrow /></a></div>
    </nav>
    <div ref={ref}>
      <Suspense fallback={<div className="lab-desk-placeholder" />}>
        {ready || reached ? <FooterDesk playPath={playPath} eager={home && ready} /> : <div className="lab-desk-placeholder" />}
      </Suspense>
    </div>
    <p className="lab-footer-note">Built with intention 🌱 · © 2026 Hardik Monga</p>
  </footer>;
}

export function PortfolioLayout({ initialPage }: { initialPage?: LoadedPage }) {
  const { pathname, search } = useLocation();
  const [manualScript, setManualScript] = useState<NameScriptControl['manualScript']>(null);
  useEffect(() => { window.scrollTo(0, 0); }, [search]);
  const route = pagePath(pathname);
  const play = route === playPath;
  useEffect(() => {
    const meta = getPageMeta(route);
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalUrl(route));
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonicalUrl(route));
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', meta.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', meta.description);
    document.querySelector('meta[property="og:image"]')?.setAttribute('content', siteOrigin + meta.image);
    document.querySelector('meta[property="og:type"]')?.setAttribute('content', meta.caseStudy ? 'article' : 'website');
    const structuredData = document.getElementById('portfolio-structured-data');
    if (structuredData) structuredData.textContent = getStructuredData(route);
  }, [route]);

  return (
    <div className={play ? 'lab-layout playing' : 'lab-layout'}>
      <ScrollToTop />
      <a className="lab-skip" href="#main-content">Skip to content</a>
      <Masthead play={play} />
      <ProjectFooterPreviewContext.Provider value={renderNextProjectPreview}>
        <Suspense fallback={<main id="main-content" className="lab-container lab-route-loading" role="status">Loading…</main>}>
          <Routes>
            <Route path="/" element={<WorkIndex />} />
            {Object.keys(lazyPages).filter(isPortfolioPage).map(path => {
              const Component = initialPage?.path === path ? initialPage.Component : lazyPages[path];
              const page = <Component manualScript={manualScript} onManualScriptChange={setManualScript} />;
              return <Route key={path} path={path} element={pages[path].caseStudy ? <div className="lab-case">{page}</div> : page} />;
            })}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </ProjectFooterPreviewContext.Provider>
      <Footer />
    </div>
  );
}

export function WorkIndexApp({ initialPage }: { initialPage?: LoadedPage }) {
  return <BrowserRouter><PortfolioLayout initialPage={initialPage} /></BrowserRouter>;
}
