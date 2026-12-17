const toolLogos: Record<string, string> = {
  Figma: 'figma.svg',
  FigJam: 'figma.svg',
  Illustrator: 'illustrator.svg',
  Photoshop: 'photoshop.svg',
  'After Effects': 'after-effects.svg',
  ChatGPT: 'chatgpt.svg',
  Miro: 'miro.png',
  'Figma Weave': 'weave.svg',
  Higgsfield: 'higgsfield.svg',
  'Gemini Omni': 'gemini.svg',
  Codex: 'codex.svg',
};

export function ToolStrip({ label, tools }: { label?: string; tools: string[] }) {
  return (
    <div className="space-y-5">
      {label && <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">{label}</p>}
      <ul className="grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
        {tools.map(tool => (
          <li key={tool} className="flex min-h-11 items-center gap-3 text-sm text-neutral-700">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-neutral-50">
              <img src={`/tool-logos/${toolLogos[tool]}`} alt="" aria-hidden="true" width={28} height={28} loading="lazy" decoding="async" className="h-7 w-7 object-contain" />
            </span>
            <span>{tool}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
