import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// After a new version is uploaded, tabs still open on the old version ask for
// files that no longer exist. Reload once to pick up the new version.
window.addEventListener('vite:preloadError', (event) => {
  try {
    if (sessionStorage.getItem('ssn-reloaded')) return;
    sessionStorage.setItem('ssn-reloaded', '1');
    event.preventDefault();
    window.location.reload();
  } catch {
    /* storage blocked: the page shows its own error message instead */
  }
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
