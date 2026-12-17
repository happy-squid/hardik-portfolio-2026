import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './portfolio/fonts/heading-fonts.css';
import './portfolio/work-index.css';
import { App } from './App';

createRoot(document.getElementById('work-index-root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
