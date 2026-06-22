import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3500,
          style: {
            background: '#13132e',
            color: '#f0ece4',
            border: '1px solid rgba(212, 168, 83, 0.3)',
            borderRadius: '12px',
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.88rem',
          },
          success: {
            iconTheme: { primary: '#d4a853', secondary: '#070714' },
          },
          error: {
            iconTheme: { primary: '#eb5757', secondary: '#fff' },
          },
        }}
      />
    </BrowserRouter>
  </React.StrictMode>
);
