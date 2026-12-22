import { createRoot, hydrateRoot } from 'react-dom/client';
import { WorkIndexApp } from './WorkIndexApp';
import { loadPortfolioPage } from './portfolioPages';
import '../../src/index.css';
import './fonts/heading-fonts.css';
import './work-index.css';

async function mountPortfolio() {
  const root = document.getElementById('work-index-root')!;
  const prerendered = root.hasChildNodes();
  const initialPage = prerendered ? await loadPortfolioPage(window.location.pathname) : undefined;
  const app = <WorkIndexApp initialPage={initialPage} />;

  // The generated page uses the canonical view. Filter and quick-read URLs
  // start directly in their requested client view.
  if (prerendered && !window.location.search) hydrateRoot(root, app);
  else createRoot(root).render(app);
}

void mountPortfolio();
