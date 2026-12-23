import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../../styles/tokens.css';
import '../../styles/global.css';
import './LivingCanvasHub.css';
import LivingCanvasHub from './LivingCanvasHub';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LivingCanvasHub />
  </StrictMode>
);
