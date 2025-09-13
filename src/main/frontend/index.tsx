import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
// Supprimer l'import de index.css qui contient Tailwind
// import './index.css'; // ← SUPPRIMÉ car tu passes à Bootstrap

// Import Bootstrap une seule fois
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

createRoot(document.getElementById('outlet')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);