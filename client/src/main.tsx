import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ToastContainer } from 'react-toastify';
import App from './App.tsx';
import 'react-toastify/dist/ReactToastify.css';
import './index.css';
import 'primereact/resources/primereact.min.css'; //core css
import { PrimeReactProvider } from 'primereact/api';
import PrimeReactConfig from './config.tsx';
import { AuthProvider } from './context/AuthContext.tsx';
import { ChatProvider } from './context/ChatContext.tsx';
// import Tailwind from 'primereact/passthrough/tailwind';
import 'primereact/resources/themes/mdc-light-deeppurple/theme.css';
import { NotificationProvider } from './context/NotificationContext.tsx';
import { SocketProvider } from './context/SocketContext.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <SocketProvider>
        <NotificationProvider>
          <ChatProvider>
            <PrimeReactProvider value={{ unstyled: true, pt: PrimeReactConfig }}>
              <App />
              <ToastContainer autoClose={3000} pauseOnFocusLoss={false} />
            </PrimeReactProvider>
          </ChatProvider>
        </NotificationProvider>
      </SocketProvider>
    </AuthProvider>
  </StrictMode>
);
