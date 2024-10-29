import { createContext, useState, useEffect, ReactNode } from 'react';
import { api } from '@/api/axiosApi';
import { Notification } from '@/types';
import { useSocket } from '@/hooks/useSocket';

interface NotificationContextProps {
  notifications: Notification[];
  addNotification: (notification: Notification) => void;
  markAsRead: (notificationId: string) => void;
}

export const NotificationContext = createContext<NotificationContextProps | undefined>(
  undefined
);

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const { socket } = useSocket();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  useEffect(() => {
    const fetchNotifications = async () => {
      const response = await api.get('/user/notifications');
      setNotifications(response.data.data);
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
