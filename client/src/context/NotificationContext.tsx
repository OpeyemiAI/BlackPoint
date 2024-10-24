import { createContext, useState, useEffect, ReactNode } from 'react';
import { useSocket } from '@/context/useSocket';
import { api } from '@/api/axiosApi';

interface Notification {
  _id: string;
  type: string;
  message: string;
  read: boolean;
  createdAt: string;
}

interface NotificationContextProps {
  notifications: Notification[];
  addNotification: (notification: Notification) => void;
  markAsRead: (notificationId: string) => void;
}

export const NotificationContext = createContext<NotificationContextProps | undefined>(
  undefined
);

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const socket = useSocket();

  useEffect(() => {
    const fetchNotifications = async () => {
      const response = await api.get('/api/notifications');
      setNotifications(response.data);
    };
    fetchNotifications();
  }, []);

  const addNotification = (notification: Notification) => {
    setNotifications((prev) => [...prev, notification]);
  };

  const markAsRead = async (notificationId: string) => {
    await api.post(`/api/notifications/${notificationId}/mark-as-read`);
    setNotifications((prev) =>
      prev.map((notif) =>
        notif._id === notificationId ? { ...notif, read: true } : notif
      )
    );
  };

  useEffect(() => {
    if (socket) {
      socket.on('notification', (notification: Notification) => {
        addNotification(notification);
      });

      return () => {
        socket.off('notification');
      };
    }
  }, [socket]);

  return (
    <NotificationContext.Provider value={{ notifications, addNotification, markAsRead }}>
      {children}
    </NotificationContext.Provider>
  );
};
