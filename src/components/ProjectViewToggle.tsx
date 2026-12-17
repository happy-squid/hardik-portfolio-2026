import { useSearchParams } from 'react-router-dom';

/** URL-backed view choice supports refresh and browser navigation. */
export function ProjectViewToggle() {
  const [params, setParams] = useSearchParams();
  const quick = params.get('view') === 'quick';
  return <div role="group" aria-label="Project view" className="flex w-fit rounded-lg border border-neutral-200 p-0.5">
    {(['Full case', 'Quick read'] as const).map((label, index) => <button key={label} type="button" aria-pressed={quick === Boolean(index)} aria-controls="zomato-case-content" onClick={() => {
      const next = new URLSearchParams(params);
      if (index) next.set('view', 'quick'); else next.delete('view');
      setParams(next, { preventScrollReset: true });
    }} className={`min-h-11 rounded-md px-4 py-1.5 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${quick === Boolean(index) ? 'bg-[#111] text-white' : 'text-neutral-600'}`}>{label}</button>)}
  </div>;
}
