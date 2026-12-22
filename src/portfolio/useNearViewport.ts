import { useEffect, useRef, useState } from 'react';

export function useNearViewport(rootMargin: string) {
  const ref = useRef<HTMLDivElement>(null);
  const [reached, setReached] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || reached) return;
    if (typeof IntersectionObserver === 'undefined') {
      const frame = window.requestAnimationFrame(() => setReached(true));
      return () => window.cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setReached(true);
    }, { rootMargin });
    observer.observe(element);
    return () => observer.disconnect();
  }, [reached, rootMargin]);

  return { ref, reached };
}
