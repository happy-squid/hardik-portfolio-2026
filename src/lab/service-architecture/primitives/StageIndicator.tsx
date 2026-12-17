interface StageIndicatorProps {
  number: number;
  name: string;
  /** Quiet echo of the active scenario, e.g. "Scenario 2". */
  scenarioEcho?: string;
}

/** Stage/layer number + name. Naming (loop/stack/mobile) is chosen by the caller from content. */
export function StageIndicator({ number, name, scenarioEcho }: StageIndicatorProps) {
  return (
    <div>
      {scenarioEcho && (
        <p className="text-[11px] text-neutral-500">{scenarioEcho}</p>
      )}
      <h3 className="text-sm font-semibold leading-snug text-[#111]">
        <span className="mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#111] text-xs tabular-nums text-white">{number}</span>
        <span>{name}</span>
      </h3>
    </div>
  );
}
