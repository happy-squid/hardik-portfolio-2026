import { ProjectFooterNav } from '../components/ProjectFooterNav';
import { AppShell } from '../components/AppShell';
import { Container } from '../components/Layout';
import { ZoomableImage } from '../components/ZoomableImage';
import { vedapathTags } from '../data/projectTags';
import blocks from '../data/vedapath.json';

export function VedapathProject() {
  return <AppShell><Container>
    <article className="py-10 sm:py-14 lg:py-16" aria-label="Vedapath redesign case study">
      {blocks.map((block, index) => {
        if (block.type === 'image') return <div key={index} className="my-8"><ZoomableImage src={block.src!} alt={block.alt!} caption={block.caption || undefined} objectFit="contain" priority={index === 1} /></div>;
        // Only text, line breaks, emphasis and HTTPS links from the supplied export are retained.
        if (block.type === 'h1') return <header key={index} className="mb-8 max-w-[680px]"><h1 className="text-3xl font-semibold tracking-normal text-[#111] sm:text-4xl lg:text-[2.75rem]" dangerouslySetInnerHTML={{ __html: block.html! }} /><ul aria-label="Case study highlights" className="mt-6 flex flex-wrap gap-2">{vedapathTags.map(tag => <li key={tag} className="rounded-full border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-600">{tag}</li>)}</ul></header>;
        if (block.type === 'h2') return <h2 key={index} className="mb-6 mt-12 max-w-[680px] text-xl font-semibold text-[#111] sm:mt-16 sm:text-2xl" dangerouslySetInnerHTML={{ __html: block.html! }} />;
        return <p key={index} className="mb-5 max-w-[680px] text-base leading-relaxed text-neutral-600 [&_a]:underline [&_a]:underline-offset-4" dangerouslySetInnerHTML={{ __html: block.html! }} />;
      })}
      <iframe
        title="Vedapath interactive Figma prototype"
        className="mt-8 h-[80svh] min-h-[600px] w-full rounded-xl border border-neutral-200"
        src="https://embed.figma.com/proto/7qhFoVX1U5Z1U2hOxxa8Hh/Vedapath?node-id=2023-7&scaling=contain&content-scaling=fixed&starting-point-node-id=2023%3A7&page-id=1%3A2&embed-host=share"
        loading="lazy"
        allowFullScreen
      />
      <div className="mt-20 sm:mt-28 lg:mt-32"><ProjectFooterNav
        email="hardikmonga311@gmail.com"
        otherProjectHref="/projects/airport-amr"
        otherProjectTitle="Passenger interaction layers for autonomous airport mobility"
        otherProjectDescription="GenUI cards, kiosks, and AMR screens across airport mobility touchpoints."
      /></div>
    </article>
  </Container></AppShell>;
}
