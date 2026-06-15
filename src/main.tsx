import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './App.css';

// Render the App component inside the HTML element with id "root"
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
