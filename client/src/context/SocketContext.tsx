import { createContext, ReactNode, useEffect, useState } from 'react';
import { Socket } from 'socket.io-client';
import { socket } from '@/utils/socket';
import { useAuth } from '@/hooks/useAuth';
import { Message } from '@/types';

interface SocketContextProps {
  socket: Socket | null;
  isConnected: boolean;
  sendMessage: (chatId: string, message: Partial<Message>) => void;
  joinChat: (chatId: string) => void;
  leaveChat: (chatId: string) => void;
  onMessageReceived: (callback: (message: Message) => void) => void;
}

export const SocketContext = createContext<SocketContextProps | undefined>(undefined);

export const SocketProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [isConnected, setIsConnected] = useState(socket.connected);
  const [messageQueue, setMessageQueue] = useState<Record<string, Message[]>>({});

  console.log('The socket is ', socket);

  useEffect(() => {
    if (user) {
      if (!socket.connected) {
        socket.connect();
        console.log('Connection ran?', socket);
      }

      console.log('This ran?', socket);

      const handleConnect = () => {
        setIsConnected(true);
        console.log('Socket connection', socket.connected);

        // Send queued messages on reconnect
        Object.entries(messageQueue).forEach(([conversationId, queuedMessages]) => {
          queuedMessages.forEach((message) => {
            console.log('Sending from queue');
            socket.emit('send_message', { conversationId, message });
          });
        });

        // Clear the message queue
        setMessageQueue({});
      };
      const handleDisconnect = () => setIsConnected(false);

      socket.on('connect', handleConnect);
      socket.on('disconnect', handleDisconnect);

      return () => {
        socket.off('connect', handleConnect);
        socket.off('disconnect', handleDisconnect);
      };
    } else {
      if (socket.connected) {
        socket.disconnect();
        console.log('Socket disconnection', socket.connected);
      }
    }
  }, [user, messageQueue]);

  const sendMessage = (chatId: string, message: Partial<Message>) => {
    if (isConnected) {
      socket.emit('send_message', { chatId, ...message });
    } else {
      console.log('Saving to queue');
      // Queue the message if not connected
      setMessageQueue((prevQueue) => ({
        ...prevQueue,
        [chatId]: [...(prevQueue[chatId] || []), message as Message],
      }));
    }
  };

  const joinChat = (chatId: string) => {
    socket.emit('join_chat', chatId);
  };

  const leaveChat = (chatId: string) => {
    socket.emit('leave_chat', chatId);
  };

  const onMessageReceived = (callback: (message: Message) => void) => {
    socket.on('receive_message', callback);
  };

  return (
    <SocketContext.Provider
      value={{ socket, isConnected, sendMessage, joinChat, leaveChat, onMessageReceived }}
    >
      {children}
    </SocketContext.Provider>
  );
};
