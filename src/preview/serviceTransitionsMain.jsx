import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import '../styles/tokens.css';
import '../styles/global.css';
import '../pages/ServiceDetail/ServiceHero.css';
import '../pages/ServiceDetail/ServiceOfferings.css';
import '../pages/ServiceDetail/ServiceDetailPage.css';
import '../components/Footer/Footer.css';
import './ServiceTransitionsPreview.css';
import ServiceTransitionsPreview from './ServiceTransitionsPreview';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MemoryRouter>
      <ServiceTransitionsPreview />
    </MemoryRouter>
  </StrictMode>
);
