import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import '../styles/tokens.css';
import '../styles/global.css';
import '../pages/ServiceDetail/ServiceDetailPage.css';
import './SpatialConceptsPreview.css';
import SpatialConceptsPreview from './SpatialConceptsPreview';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MemoryRouter>
      <SpatialConceptsPreview />
    </MemoryRouter>
  </StrictMode>
);
