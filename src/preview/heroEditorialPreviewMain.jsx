import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import '../styles/tokens.css';
import '../styles/global.css';
import './HeroEditorialPreview.css';
import HeroEditorialPreview from './HeroEditorialPreview';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MemoryRouter initialEntries={['/']}>
      <HeroEditorialPreview />
    </MemoryRouter>
  </StrictMode>
);
