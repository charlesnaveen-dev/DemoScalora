import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { initLenis } from '../utils/motion';
import '../styles/tokens.css';
import '../styles/global.css';
import '../pages/Home/sections/SelectedWorkSection.css';
import './WhatWeBuildPreview.css';
import WhatWeBuildPreview from './WhatWeBuildPreview';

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

  return <WhatWeBuildPreview />;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PreviewRoot />
  </StrictMode>
);
