import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../../styles/tokens.css';
import '../../styles/global.css';
import './LivingCanvasA.css';
import LivingCanvasA from './LivingCanvasA';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LivingCanvasA />
  </StrictMode>
);
