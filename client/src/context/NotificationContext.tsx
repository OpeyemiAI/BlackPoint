import { createContext, useState, useEffect, ReactNode } from 'react';
import { api } from '@/api/axiosApi';
import { Notification } from '@/types';
import { useSocket } from '@/hooks/useSocket';

interface NotificationContextProps {
  notifications: Notification[];
  addNotification: (notification: Notification) => void;
  markAsRead: (notificationId: string) => void;
  unreadNotificationsCount: number;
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
    setNotifications((prev) => [notification, ...prev]);
  };

  const unreadNotificationsCount = notifications.filter((notif) => !notif.isRead).length;

  const markAsRead = async (notificationId: string) => {
    const response = await api.patch(`/user/notifications/${notificationId}`);
    // console.log({ response });
    return response.data;
    setNotifications((prev) =>
      prev.map((notif) =>
        notif._id === notificationId ? { ...notif, read: true } : notif
      )
    );
  };

  useEffect(() => {
    // console.log('Running the notification useEffect');
    if (socket) {
      socket.on('new_notification', (notification: Notification) => {
        // console.log('Received new notification:', notification);
        addNotification(notification);
      });

      return () => {
        socket.off('new_notification');
      };
    }
  }, [socket]);

  return (
    <NotificationContext.Provider
      value={{ notifications, addNotification, markAsRead, unreadNotificationsCount }}
    >
      {children}
    </NotificationContext.Provider>
  );
};
