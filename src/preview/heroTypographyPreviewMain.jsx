import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import '../styles/tokens.css';
import '../styles/global.css';
import './HeroTypographyPreview.css';
import HeroTypographyPreview from './HeroTypographyPreview';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MemoryRouter initialEntries={['/']}>
      <HeroTypographyPreview />
    </MemoryRouter>
  </StrictMode>
);
