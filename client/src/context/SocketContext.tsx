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
  onNotificationReceived: (callback: (message: Message) => void) => void;
  onlineUsers: { [userId: string]: boolean };
}

export const SocketContext = createContext<SocketContextProps | undefined>(undefined);

export const SocketProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [isConnected, setIsConnected] = useState(socket.connected);
  const [onlineUsers, setOnlineUsers] = useState<{ [userId: string]: boolean }>({});
  const [messageQueue, setMessageQueue] = useState<Record<string, Message[]>>(() => {
    // Load message queue from localStorage on mount
    const savedQueue = localStorage.getItem('messageQueue');
    return savedQueue ? JSON.parse(savedQueue) : {};
  });

  // Save messageQueue to localStorage whenever it updates
  useEffect(() => {
    localStorage.setItem('messageQueue', JSON.stringify(messageQueue));
  }, [messageQueue]);

  // Listen for online status updates
  useEffect(() => {
    socket.on('current_online_users', (initialOnlineUsers) => {
      setOnlineUsers(initialOnlineUsers);
    });

    socket.on('online_status', ({ userId, status }) => {
      setOnlineUsers((prev) => ({
        ...prev,
        [userId]: status === 'online',
      }));
    });

    return () => {
      socket.off('current_online_users');
      socket.off('online_status');
    };
  }, []);

  useEffect(() => {
    if (user) {
      if (!socket.connected) {
        try {
          socket.connect();
        } catch (err) {
          console.log(err);
        }
      }

      const handleConnect = () => {
        setIsConnected(true);
        socket.emit('user_online', { userId: user._id });

        // Send queued messages on reconnect
        Object.entries(messageQueue).forEach(([conversationId, queuedMessages]) => {
          console.log({ conversationId, queuedMessages });
          queuedMessages.forEach((message) => {
            socket.emit('send_message', { conversationId, ...message });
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
      }
    }
  }, [user, messageQueue]);

  const sendMessage = (chatId: string, message: Partial<Message>) => {
    console.log(isConnected);

    if (isConnected) {
      socket.emit('send_message', { chatId, ...message });
    } else {
      // Queue the message if not connected
      setMessageQueue((prevQueue) => {
        const existingQueue = prevQueue[chatId] || [];
        return {
          ...prevQueue,
          [chatId]: [...existingQueue, message as Message],
        };
      });
    }
  };

  const joinChat = (chatId: string) => {
    socket.emit('join_chat', chatId);
  };

  const leaveChat = (chatId: string) => {
    socket.emit('leave_chat', chatId);
  };

  const onMessageReceived = (callback: (message: Message) => void) => {
    console.log('This happened - New message');
    socket.on('receive_message', callback);
  };

  const onNotificationReceived = (callback: (message: Message) => void) => {
    console.log('This happened - New notification');
    socket.on('new_notification', callback);
  };

  return (
    <SocketContext.Provider
      value={{
        socket,
        isConnected,
        onlineUsers,
        sendMessage,
        joinChat,
        leaveChat,
        onMessageReceived,
        onNotificationReceived,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};
