import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../../styles/tokens.css';
import '../../styles/global.css';
import './LivingCanvasB.css';
import LivingCanvasB from './LivingCanvasB';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LivingCanvasB />
  </StrictMode>
);
