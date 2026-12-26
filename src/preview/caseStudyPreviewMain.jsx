import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import '../styles/tokens.css';
import '../styles/global.css';
import './CaseStudyPreview.css';
import CaseStudyPreview from './CaseStudyPreview';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MemoryRouter initialEntries={['/work/hutomate']}>
      <CaseStudyPreview />
    </MemoryRouter>
  </StrictMode>
);
