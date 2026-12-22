export function PublicationMarks() {
  return (
    <div
      className="mt-3 flex flex-wrap items-center gap-4 text-white"
      role="img"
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
      <span aria-hidden="true" className="text-2xl opacity-70">+</span>
    </div>
  );
}
