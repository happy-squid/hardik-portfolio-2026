import { projectArrows } from './projectArrows';

export function LinkArrow({ up = false }: { up?: boolean }) {
  return <svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 16 16" fill="none"
    stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
    <path d={up ? 'M8 14V2m-4 4 4-4 4 4' : projectArrows.diagonal} />
  </svg>;
}
