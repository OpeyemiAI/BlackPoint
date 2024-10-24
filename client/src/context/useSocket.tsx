import { useContext } from 'react';
import { Socket } from 'socket.io-client';
import { SocketContext } from './SocketContext';

export function useSocket(): Socket | null {
  const context = useContext(SocketContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
