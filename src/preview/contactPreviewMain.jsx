import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/tokens.css';
import '../styles/global.css';
import './ContactPreview.css';
import ContactPreview from './ContactPreview';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ContactPreview />
  </StrictMode>
);
