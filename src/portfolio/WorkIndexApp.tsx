import { useEffect, useState } from 'react';
import { BrowserRouter, Link, NavLink, Navigate, Route, Routes, useLocation, useSearchParams } from 'react-router-dom';
import { ScrollToTop } from '../components/ScrollToTop';
import { FooterDesk } from './FooterDesk';
import { HeaderLogo } from './HeaderLogo';
import aboutPortrait from './media/about-portrait.jpg';
import { ToolStrip } from '../components/ToolStrip';
import { ProjectFooterPreviewContext, type ProjectFooterPreviewProps } from '../components/ProjectFooterPreviewContext';
import { homePageData, type FeaturedProject } from '../data/home';
import { AirportProject } from '../pages/AirportProject';
import { NearViewportVideo } from '../components/NearViewportVideo';
import { articles, photographyPlaceholders as photos, visualDesignImages, logoIdentityMedia, motionStudies } from './playData';
import { RentomojoProject } from '../pages/RentomojoProject';
import { VedapathProject } from '../pages/VedapathProject';
import { ZomatoProject } from '../pages/ZomatoProject';

const { name, role, capabilities, tools, resumeUrl, contact } = homePageData;
const intro = 'I’ve always liked seeing how people figure things out when the instructions run out. That curiosity drew me to human-centered design, and it still shapes what I make today.';
const rentomojoPath = '/projects/rentomojo';
const featuredProjects = homePageData.featuredProjects.toSorted(
  (first, second) => Number(second.href === rentomojoPath) - Number(first.href === rentomojoPath),
);
const playPath = '/projects/my-other-side';

function Thumbnail({ project, className, decorative = false }: {
  project: FeaturedProject;
  className?: string;
  decorative?: boolean;
}) {
  const { src, alt, video } = project.thumbnail;
  return src
    ? <img className={className} src={src} alt={decorative ? '' : alt} />
    : <video className={className} src={video} aria-hidden={decorative || undefined} aria-label={decorative ? undefined : alt} preload="metadata" muted playsInline />;
}

const projectArrows = {
  right: 'M2.5 8h10m-4-4 4 4-4 4',
  chevron: 'm6 4 4 4-4 4',
  diagonal: 'M4 12 12 4M6 4h6v6',
};

function WorkIndex() {
  const [params] = useSearchParams();
  const choice = params.get('arrow');
  const arrow = choice === 'chevron' || choice === 'diagonal' ? choice : 'right';
  const [active, setActive] = useState(0);
  const preview = featuredProjects[active];

  return (
    <main id="main-content" className="lab-container">
      <header className="lab-intro">
        <h1>{name}</h1>
        <p>{intro}</p>
      </header>
      <div className="lab-index">
        <section aria-label="Projects">
        <ul className="lab-project-list" aria-label="Projects">
          {featuredProjects.map((project, index) => (
            <li key={project.href}>
              <Link
                to={project.href!}
                className={index === active ? 'lab-project is-previewed' : 'lab-project'}
                onPointerEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
              >
                <span className="lab-mobile-art"><Thumbnail project={project} /></span>
                <span className="lab-project-copy">
                  <strong>{project.title}</strong>
                </span>
                <svg aria-hidden="true" className="lab-arrow" data-arrow={arrow} viewBox="0 0 16 16"
                  width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                  <path d={projectArrows[arrow]} />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
        </section>
        <figure className="lab-preview" key={preview.href}>
          <Thumbnail className="lab-preview-art" project={preview} />
          <figcaption>{preview.description}</figcaption>
        </figure>
      </div>
    </main>
  );
}

function About() {
  return (
    <main id="main-content" className="lab-container lab-about">
      <header className="lab-about-intro">
        <div>
          <h1>{name}</h1>
          <p className="lab-role">{role}</p>
          <p>{intro}</p>
          <div className="lab-about-links">
            {resumeUrl && <a href={resumeUrl}>Résumé ↗</a>}
            {contact.linkedin && <a href={contact.linkedin}>LinkedIn ↗</a>}
          </div>
        </div>
        <img className="lab-portrait" src={aboutPortrait} width="540" height="360" alt={`Portrait of ${name}`} />
      </header>
      <section aria-labelledby="experience-heading">
        <h2 id="experience-heading">Experience</h2>
        <dl>
          <div><dt>RentoMojo</dt><dd>Visual Designer · May 2026–present</dd></div>
          <div><dt>Elocien</dt><dd>Product Design Intern · January–April 2025</dd></div>
          <div><dt>Sutra Networks</dt><dd>UX Design Intern · September–November 2021</dd></div>
        </dl>
      </section>
      <section aria-labelledby="education-heading">
        <h2 id="education-heading">Education</h2>
        <dl>
          <div><dt>Srishti Manipal Institute of Art, Design &amp; Technology</dt><dd>B.Des in Human Centered Design (Product Design) · 2022–2026</dd></div>
        </dl>
      </section>
      <section aria-labelledby="practice-heading">
        <h2 id="practice-heading">How I work</h2>
        <dl>{capabilities.map(({title, text}) => (
          <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
        ))}</dl>
      </section>
      <section aria-labelledby="tools-heading">
        <h2 id="tools-heading">Tools</h2>
        <ToolStrip tools={tools} />
      </section>
    </main>
  );
}

type Piece = { title: string; category: string; src: string; alt: string; href?: string; summary?: string };
const visuals = ['Speaker', 'Sword in stone', 'Tea break', 'Octopus', 'Sword detail', 'Footwear'];
const identities = ['Porcupine', 'Cook My Site', 'Logo motion 01', 'Logo sketches', 'Sutronet', 'Logo motion 02', 'BAT Apparel'];
const groups: Piece[][] = [
  visualDesignImages.map((item, i) => ({ ...item, category: 'Visual design', title: visuals[i] })),
  photos.map(item => ({ ...item, category: 'Photography' })),
  logoIdentityMedia.map((item, i) => ({ ...item, category: 'Identity', title: identities[i] })),
  motionStudies.map((src, i) => ({ src, category: 'Motion', title: 'Motion study 0' + (i + 1), alt: 'Motion study ' + (i + 1) })),
  articles.map(item => ({ ...item, category: 'Writing', src: item.thumbnail, alt: '' })),
];
const pieces = Array.from({ length: Math.max(...groups.map(group => group.length)) },
  (_, i) => groups.flatMap(group => group[i] ?? [])).flat();
const filters = ['Everything', ...groups.map(group => group[0].category)];
const selectPieces = (filter: string) => filter === 'Everything' ? pieces : pieces.filter(item => item.category === filter);

function Play() {
  const [params, setParams] = useSearchParams();
  const filter = filters.find(key => key === params.get('show')) ?? 'Everything';
  const [order, setOrder] = useState(pieces);
  const visible = selectPieces(filter);
  const ordered = order.filter(piece => visible.includes(piece));
  return (
    <main id="main-content" className="lab-play">
      <form id="shuffle-gallery" onSubmit={event => {
        event.preventDefault();
        const next = [...order];
        for (let i = next.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [next[i], next[j]] = [next[j], next[i]];
        }
        setOrder(next);
        window.scrollTo(0, 0);
      }} />
      <h1 className="sr-only">My other side</h1>
      <div className="lab-filters" role="group" aria-label="Filter Play">
        {filters.map(key => <button key={key} aria-pressed={key === filter} onClick={() => {
          setParams(key === 'Everything' ? {} : { show: key });
          setOrder(pieces);
        }}>{key}<sup>({selectPieces(key).length})</sup></button>)}
      </div>
      <span className="sr-only" role="status">{visible.length} pieces in {filter}</span>
      <div className="lab-wall" key={filter + ordered[0].src}>
        {[0, 1].map(column => <div key={column}>
          {ordered.filter((_, i) => i % 2 === column).map(item => (
            <figure key={item.src}>
              {item.src.endsWith('.mp4')
                ? <NearViewportVideo src={item.src} ariaLabel={item.alt} />
                : <img src={item.src} loading="lazy" alt={item.alt} />}
              <figcaption>{item.href ? <a href={item.href}>{item.title} ↗</a> : item.title}
                <small>{item.summary ?? item.category}</small>
              </figcaption>
            </figure>
          ))}
        </div>)}
      </div>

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
        <span>{title}</span>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor"
          strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"><path d={projectArrows.right} /></svg>
      </Link>
      {project && <Thumbnail className="lab-next-art" project={project} decorative />}
    </nav>
  );
}

const renderNextProjectPreview = (props: ProjectFooterPreviewProps) => <NextProjectPreview {...props} />;

function Footer() {
  return <footer className="lab-footer" onClick={event => {
    const link = (event.target as Element).closest('a');
    if (link?.href === window.location.href) window.scrollTo(0, 0);
  }}>
    <nav aria-label="Footer">
      <div><a href={resumeUrl}>Résumé ↗</a><a href="#main-content" onClick={() => window.scrollTo(0, 0)}>Top ↑</a></div>
      <div><Link to="/">Home</Link><Link to={playPath}>Play</Link></div>
      <div><Link to="/about">About</Link><a href={contact.linkedin}>LinkedIn ↗</a></div>
      <div><a href="https://medium.com/@hardikmonga311">Medium ↗</a><a href="https://unsplash.com/@hardikmonga">Unsplash ↗</a></div>
      <div><a href="https://www.instagram.com/holy.pix/">Instagram ↗</a><a href={`mailto:${contact.email}`}>Email ↗</a></div>
    </nav>
    <FooterDesk playPath={playPath} />
    <p className="lab-footer-note">Built with intention 🌱 · © 2026 Hardik Monga</p>
  </footer>;
}

function Layout() {
  const { pathname, search } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [search]);
  const route = pathname.replace(/\/$/, '');
  const play = route === playPath;
  return (
    <div className={play ? 'lab-layout playing' : 'lab-layout'}>
      <ScrollToTop />
      <a className="lab-skip" href="#main-content">Skip to content</a>
      <Masthead play={play} />
      <ProjectFooterPreviewContext.Provider value={renderNextProjectPreview}>
        <Routes>
          <Route path="/" element={<WorkIndex />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects/airport-amr" element={<div className="lab-case"><AirportProject /></div>} />
          <Route path="/projects/zomato-delivery" element={<div className="lab-case"><ZomatoProject /></div>} />
          <Route path="/projects/vedapath" element={<div className="lab-case"><VedapathProject /></div>} />
          <Route path="/projects/rentomojo" element={<div className="lab-case"><RentomojoProject /></div>} />
          <Route path={playPath} element={<Play />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ProjectFooterPreviewContext.Provider>
      <Footer />
    </div>
  );
}

export function WorkIndexApp() {
  return <BrowserRouter><Layout /></BrowserRouter>;
}
