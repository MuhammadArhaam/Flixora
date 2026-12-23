import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './styles/variables.css';
import './styles/reset.css';
import './styles/global.css';
import './styles/animations.css';
import './styles/bootstrap-overrides.css';
import App from './App.jsx';

// index.html loads this entry point, which mounts the app and its routes.
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);