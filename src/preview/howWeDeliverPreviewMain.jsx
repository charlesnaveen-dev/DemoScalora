import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/tokens.css';
import '../styles/global.css';
import HowWeDeliverPreview from './HowWeDeliverPreview';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HowWeDeliverPreview />
  </StrictMode>
);
