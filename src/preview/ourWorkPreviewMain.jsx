import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import '../styles/tokens.css';
import '../styles/global.css';
import './OurWorkPreview.css';
import OurWorkPreview from './OurWorkPreview';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MemoryRouter initialEntries={['/']}>
      <OurWorkPreview />
    </MemoryRouter>
  </StrictMode>
);
