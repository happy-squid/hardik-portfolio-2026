import { useEffect, useRef, useState, type ReactNode } from 'react';

interface ScrollAwareHeaderProps {
  children: ReactNode;
  className?: string;
}

/**
 * Keeps global navigation available while preserving mobile reading space:
 * Headers hide on downward scroll and return as soon as the visitor scrolls up.
 */
export function ScrollAwareHeader({ children, className = '' }: ScrollAwareHeaderProps) {
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);
  const frame = useRef<number | null>(null);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      if (frame.current !== null) return;

      frame.current = window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        const delta = currentScrollY - lastScrollY.current;

        if (currentScrollY <= 24) {
          setIsHidden(false);
        } else if (delta > 6) {
          setIsHidden(true);
        } else if (delta < -6) {
          setIsHidden(false);
        }

        lastScrollY.current = currentScrollY;
        frame.current = null;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frame.current !== null) window.cancelAnimationFrame(frame.current);
    };
  }, []);

  return (
    <header
      className={[
        'sticky top-0 z-50 transition-transform duration-300 ease-out',
        isHidden ? '-translate-y-full' : 'translate-y-0',
        className,
      ].join(' ')}
    >
      {children}
    </header>
  );
}
