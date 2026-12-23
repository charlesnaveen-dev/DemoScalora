import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../../styles/tokens.css';
import '../../styles/global.css';
import './LivingCanvasC.css';
import LivingCanvasC from './LivingCanvasC';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LivingCanvasC />
  </StrictMode>
);
