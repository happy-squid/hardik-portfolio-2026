import type { TextSection } from '../data/airport';

const BREAKS = [
  {
    title: 'Signals are fragmented',
    text: 'Flight boards, signs, staff and apps each explain only part of the journey.',
  },
  {
    title: 'Needs are situational',
    text: 'A terminal change, access need, baggage issue, or mobility constraint changes the route.',
  },
  {
    title: 'Mobility adds a new decision',
    text: 'A vehicle is only useful when passengers understand what it can do and what happens next.',
  },
] as const;

export function AirportChallengeSection({ data }: { data: TextSection }) {
  return (
    <section id="challenge" aria-labelledby="challenge-heading" className="rounded-[28px] bg-[#111] px-5 py-8 text-white sm:px-8 sm:py-10 lg:px-10 lg:py-12">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-400">01 · Problem framing</p>
          <h2 id="challenge-heading" className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
            {data.heading}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-neutral-300 sm:text-lg">{data.body}</p>
        </div>

        <ol className="grid gap-px overflow-hidden rounded-2xl bg-neutral-700 sm:grid-cols-3">
          {BREAKS.map((item, index) => (
            <li key={item.title} className="bg-[#1a1a1a] p-5 sm:p-6">
              <span className="text-xs font-semibold tabular-nums text-[#f3c746]">0{index + 1}</span>
              <h3 className="mt-8 text-base font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
