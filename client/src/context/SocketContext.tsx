import { createContext, useEffect, useState, ReactNode } from 'react';
import { io, Socket } from 'socket.io-client';

// Create the context with a default value of null
export const SocketContext = createContext<Socket | null>(null);

// Define the props for the SocketProvider component
interface SocketProviderProps {
  children: ReactNode;
}

export const SocketProvider: React.FC<SocketProviderProps> = ({ children }) => {
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      const newSocket = io(import.meta.env.VITE_API_URL as string, {
        auth: { token },
        reconnection: true,
        reconnectionAttempts: 10,
        reconnectionDelay: 1000,
      });

      // Log socket events for debugging
      newSocket.on('connect', () => console.log('Socket connected:', newSocket.id));
      newSocket.on('disconnect', () => console.log('Socket disconnected'));

      setSocket(newSocket);

      // Cleanup on unmount
      return () => {
        newSocket.close();
      };
    } else {
      console.error('No auth token found');
    }
  }, []);

  return <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>;
};
