import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Container } from './Layout';
import { ScrollAwareHeader } from './ScrollAwareHeader';

interface AppShellProps {
  children: ReactNode;
  theme?: 'light' | 'dark';
}

/**
 * AppShell wraps every page with the global header and a centered container.
 * Max content width: 1120px. Side padding scales from 16px (mobile) to 48px (desktop).
 */
export function AppShell({ children, theme = 'light' }: AppShellProps) {
  const isDark = theme === 'dark';

  return (
    <div className={`min-h-screen ${isDark ? 'bg-neutral-950 text-white' : 'bg-white text-[#111]'}`}>
      <ScrollAwareHeader className={`${isDark ? 'bg-neutral-950/95' : 'border-b border-neutral-200 bg-white/95'} py-4 backdrop-blur-sm`}>
        <Container>
          <Link to="/" aria-label="Go to homepage" className="inline-flex min-h-11 items-center">
            <img src="/logo.png" alt="Hardik Monga" decoding="async" className={`h-5 w-auto ${isDark ? 'invert' : ''}`} />
          </Link>
        </Container>
      </ScrollAwareHeader>

      <main id="main-content">
        {children}
      </main>
    </div>
  );
}
