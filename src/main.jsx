import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// Global styles
import './styles/reset.css';
import './styles/newspaper.css';
import './styles/terminal.css';
import './styles/games.css';
import './styles/tweaks.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
