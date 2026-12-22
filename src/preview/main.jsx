import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { initLenis } from '../utils/motion';
import '../styles/tokens.css';
import '../styles/global.css';
import '../pages/Home/sections/WhyChooseUsSection.css';
import '../pages/Home/sections/WhatWeDoSection.css';
import './TransitionPreview.css';
import TransitionPreview from './TransitionPreview';

function PreviewRoot() {
  useEffect(() => {
    const destroyLenis = initLenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    return () => {
      destroyLenis?.();
    };
  }, []);

  return <TransitionPreview />;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PreviewRoot />
  </StrictMode>
);
