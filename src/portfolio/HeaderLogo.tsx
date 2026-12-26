import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './header-logo.css';

export function HeaderLogo() {
  const { pathname } = useLocation();
  const logoRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const link = logoRef.current;
    if (!link) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const clearHover = () => { delete link.dataset.hover; };
    const showHover = (event: PointerEvent) => {
      if (event.pointerType !== 'touch' && !reducedMotion.matches) link.dataset.hover = '';
    };

    link.addEventListener('pointerenter', showHover);
    link.addEventListener('pointerleave', clearHover);
    link.addEventListener('pointercancel', clearHover);
    reducedMotion.addEventListener('change', clearHover);

    return () => {
      link.removeEventListener('pointerenter', showHover);
      link.removeEventListener('pointerleave', clearHover);
      link.removeEventListener('pointercancel', clearHover);
      reducedMotion.removeEventListener('change', clearHover);
      clearHover();
    };
  }, []);

  return (
    <Link ref={logoRef} to="/" onClick={event => {
      if (pathname !== '/' || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      window.location.reload();
    }} className="lab-identity lh-06" aria-label="Home">
      <span className="lh-art" aria-hidden="true">
        <img className="lh-base" src="/logo.png" width="24" height="24" alt="" />
        <img className="lh-layer lh-a" src="/logo.png" width="24" height="24" alt="" />
        <img className="lh-layer lh-b" src="/logo.png" width="24" height="24" alt="" />
      </span>
    </Link>
  );
}
