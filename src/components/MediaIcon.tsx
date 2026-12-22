export function MediaIcon({ icon }: { icon: 'play' | 'pause' | 'volume' | 'muted' | 'close' }) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    {icon === 'play' && <path d="m8 5 12 7-12 7Z" fill="currentColor" stroke="none" />}
    {icon === 'pause' && <path d="M9 5v14m6-14v14" strokeWidth="2.7" />}
    {(icon === 'volume' || icon === 'muted') && <path d="M3 9v6h4l5 4V5L7 9Z" />}
    {icon === 'volume' && <path d="M16 9a4 4 0 0 1 0 6m2.7-8.7a8 8 0 0 1 0 11.4" />}
    {icon === 'muted' && <path d="m16 10 5 5m0-5-5 5" />}
    {icon === 'close' && <path d="m6 6 12 12M18 6 6 18" />}
  </svg>;
}
