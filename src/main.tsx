import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import SoccerCoverageApp from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SoccerCoverageApp />
  </StrictMode>
);
