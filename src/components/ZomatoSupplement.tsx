import { useState } from 'react';
import { CaseStudySection } from './CaseStudySection';
import { ZoomableImage } from './ZoomableImage';
import { literatureGroups, sourceMedia, systemArtifacts, zomatoSourceUrl, zomatoTakeaways } from '../data/zomatoSupplement';

const buttonClass = 'inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-neutral-300 px-4 text-sm font-semibold text-neutral-800 hover:bg-neutral-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black disabled:opacity-35';

function LiteratureGroup({ group }: { group: (typeof literatureGroups)[number] }) {
  const [index, setIndex] = useState(0);
  const [file, label] = group.items[index];
  return (
    <details className="group border-b border-neutral-200 last:border-b-0">
      <summary className="flex min-h-20 cursor-pointer list-none items-center justify-between gap-5 py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black [&::-webkit-details-marker]:hidden">
        <h3 className="text-lg font-semibold">{group.title}</h3>
        <span aria-hidden="true" className="shrink-0 text-2xl leading-none group-open:rotate-45">+</span>
      </summary>
      <div className="space-y-5 pb-7">
        <p className="max-w-[720px] text-base leading-relaxed text-neutral-600">{group.summary}</p>
        <div role="group" aria-label={`${group.title} clippings`} className="rounded-2xl border border-neutral-200 p-4 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <p className="max-w-[600px] text-sm font-medium" aria-live="polite">{label}</p>
            <div className="flex items-center gap-3">
              <span className="text-xs tabular-nums text-neutral-600">{index + 1} / {group.items.length}</span>
              <button className={buttonClass} disabled={index === 0} onClick={() => setIndex(index - 1)} aria-label={`Previous clipping: ${group.title}`}>←</button>
              <button className={buttonClass} disabled={index === group.items.length - 1} onClick={() => setIndex(index + 1)} aria-label={`Next clipping: ${group.title}`}>→</button>
            </div>
          </div>
          <ZoomableImage src={`/projects/zomato/findings/${file}`} alt={`Historical article clipping: ${label}`} maxHeightClass="max-h-[520px]" />
        </div>
      </div>
    </details>
  );
}

export function ZomatoResearchContext() {
  return (
    <CaseStudySection id="literature-review" eyebrow="Research context" heading="The delivery gap sits inside a demanding shift" lead="The original case study looked beyond the doorstep to working conditions, income uncertainty and access to support. These themes informed the wider service-design exploration.">
      <div className="grid items-center gap-6 lg:grid-cols-[1.2fr_1fr]">
        <ZoomableImage src="/projects/zomato/drivers-ill.jpg" alt="Illustration of delivery workers, used in the original case study to introduce the rider context." maxHeightClass="max-h-[420px]" />
        <div className="space-y-5 text-base leading-relaxed text-neutral-600">
          <p><strong className="font-semibold text-neutral-900">Working conditions.</strong> Long shifts, weather exposure and access to places to rest form part of the service context.</p>
          <p><strong className="font-semibold text-neutral-900">Income uncertainty.</strong> Order volumes, incentives and running costs shape the economics of a shift.</p>
          <p><strong className="font-semibold text-neutral-900">Support.</strong> The review also considered safety, facilities and institutional support for delivery workers.</p>
        </div>
      </div>
      <div className="border-t border-neutral-200">{literatureGroups.map(group => <LiteratureGroup key={group.title} group={group} />)}</div>
      <p className="max-w-[720px] text-sm leading-relaxed text-neutral-500">Historical clippings from the <a className="underline underline-offset-4" href={`${zomatoSourceUrl}#findings`} target="_blank" rel="noreferrer">original literature review</a>. They document the project’s research context; they are separate from the 32-response survey and do not establish current platform policies or measured product outcomes.</p>
    </CaseStudySection>
  );
}

export function ZomatoSystemExploration() {
  return (
    <CaseStudySection id="system-exploration" eyebrow="Problem analysis" heading="From a broad system to one focused intervention" lead="These original maps show how the wider delivery system informed the narrower focus on finding the correct entrance.">
      <div className="space-y-4">
        {systemArtifacts.map((artifact, index) => (
          <details key={artifact.src} open={index === 0} className="group rounded-2xl border border-neutral-200 p-5 sm:p-7">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"><span aria-hidden="true" className="shrink-0 text-2xl font-normal"><span className="group-open:hidden">+</span><span className="hidden group-open:inline">−</span></span><span>{String(index + 1).padStart(2, '0')} · {artifact.title}</span></summary>
            <p className="my-5 max-w-[720px] text-base leading-relaxed text-neutral-600">{artifact.body}</p>
            <ZoomableImage src={artifact.src} alt={artifact.alt} maxHeightClass="max-h-[600px]" />
          </details>
        ))}
      </div>
      <div className="max-w-[760px] border-l-2 border-neutral-900 pl-5">
        <h3 className="text-lg font-semibold">The idea began with a shared walkthrough</h3>
        <p className="mt-3 text-base leading-relaxed text-neutral-600">A friend recorded a short video of his building and shared it on WhatsApp when delivery partners could not find his door. In the original case study, this workaround inspired reusable visual references for the last stretch of a delivery.</p>
      </div>
    </CaseStudySection>
  );
}

export function ZomatoSourceMedia() {
  const media = sourceMedia.video;
  return (
    <CaseStudySection id="original-video" heading={media.title} lead={media.body}>
      <div className="overflow-hidden rounded-2xl bg-neutral-50">
        <iframe title={media.title} src={media.embed} loading="lazy" className="aspect-video w-full border-0" allow="fullscreen; picture-in-picture" allowFullScreen />
      </div>
      <a href={media.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Open video on YouTube ↗</a>
    </CaseStudySection>
  );
}

export function ZomatoTakeaways() {
  return <CaseStudySection id="key-takeaways" heading="What this project clarified"><div className="grid gap-7 sm:grid-cols-3">{zomatoTakeaways.map(([title, body], index) => <article key={title} className="pt-5"><p className="text-xs text-neutral-500">0{index + 1}</p><h3 className="mt-3 text-lg font-semibold">{title}</h3><p className="mt-3 text-base leading-relaxed text-neutral-600">{body}</p></article>)}</div></CaseStudySection>;
}
