import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { CollegeProvider } from './context/CollegeContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <CollegeProvider>
      <App />
    </CollegeProvider>
  </React.StrictMode>
);
