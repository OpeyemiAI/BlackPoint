import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import 'primereact/resources/themes/md-light-deeppurple/theme.css';
import 'primereact/resources/primereact.min.css'; //core css
import { PrimeReactProvider } from 'primereact/api';
import { classNames } from 'primereact/utils';

const Tailwind = {
  inputotp: {
    root: { className: 'flex items-center gap-2' },
    input: {
      root: {
        className: classNames(
          'box-border text-center w-16 h-16 p-3 text-slate-900 border-2 text-[#74787B] border-gray-300 rounded-lg font-medium transition-all duration-200',
          'hover:border-accent',
          'focus:border-primary outline-none'
        ),
      },
    },
  },
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PrimeReactProvider value={{ unstyled: true, pt: Tailwind }}>
      <App />
    </PrimeReactProvider>
  </StrictMode>
);
