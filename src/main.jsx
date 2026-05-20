import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { LanguageProvider } from './hooks/useLanguage.jsx';
import { RouteProvider } from './hooks/useRoute.jsx';
import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouteProvider>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </RouteProvider>
  </React.StrictMode>,
);
