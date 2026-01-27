import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
  <div className="bg-white text-black dark:bg-gray-900 dark:text-white min-h-screen">
  {/* Your Routes or sections */}
    <App />
</div>
  </React.StrictMode>
);
