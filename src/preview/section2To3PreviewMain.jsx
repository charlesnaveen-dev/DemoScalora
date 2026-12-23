import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/tokens.css';
import '../styles/global.css';
import '../pages/ServiceDetail/ServiceOfferings.css';
import '../pages/ServiceDetail/ServiceWhatYouGet.css';
import '../pages/ServiceDetail/ServiceDetailPage.css';
import Section2To3Preview from './Section2To3Preview';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Section2To3Preview />
  </StrictMode>
);
