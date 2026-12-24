import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import '../styles/tokens.css';
import '../styles/global.css';
import './HeroAmbientPreview.css';
import HeroAmbientPreview from './HeroAmbientPreview';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MemoryRouter initialEntries={['/']}>
      <HeroAmbientPreview />
    </MemoryRouter>
  </StrictMode>
);
