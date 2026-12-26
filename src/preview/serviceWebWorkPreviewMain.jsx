import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import '../styles/tokens.css';
import '../styles/global.css';
import '../pages/ServiceDetail/ServiceDetailPage.css';
import './ServiceWebWorkPreview.css';
import ServiceWebWorkPreview from './ServiceWebWorkPreview';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MemoryRouter initialEntries={['/services/web-development']}>
      <ServiceWebWorkPreview />
    </MemoryRouter>
  </StrictMode>
);
