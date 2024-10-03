import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import 'primereact/resources/primereact.min.css'; //core css
import { PrimeReactProvider } from 'primereact/api';
import PrimeReactConfig from './config.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PrimeReactProvider value={{ unstyled: true, pt: PrimeReactConfig }}>
      <App />
    </PrimeReactProvider>
  </StrictMode>
);
