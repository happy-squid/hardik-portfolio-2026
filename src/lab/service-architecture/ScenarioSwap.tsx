import { useEffect, useState, type ReactNode } from 'react';

/**
 * Wraps scenario-dependent content in a single short opacity transition on
 * mount (~200ms). Mount it with a scenario-keyed `key` so switching scenarios
 * remounts it. The global prefers-reduced-motion rule in index.css collapses
 * the transition to instant.
 */
export function ScenarioSwap({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      className={[
        'transition-opacity duration-200',
        visible ? 'opacity-100' : 'opacity-0',
        className ?? '',
      ].join(' ')}
    >
      {children}
    </div>
  );
}
