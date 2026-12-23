import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import '../styles/tokens.css';
import '../styles/global.css';
import '../components/Navbar/Navbar.css';
import './ServiceSectionsPreview.css';
import ServiceSectionsPreview from './ServiceSectionsPreview';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MemoryRouter initialEntries={['/services/web-development']}>
      <ServiceSectionsPreview />
    </MemoryRouter>
  </StrictMode>
);
