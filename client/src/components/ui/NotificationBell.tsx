import { BellIcon } from '@/assets/svg';
import { useNotification } from '@/hooks/useNotification';
import { useEffect, useState } from 'react';
import { Notification } from '@/types';
import NotificationModal from './NotificationsModal';

export default function NotificationBell() {
  const { notifications } = useNotification();
  const [showNotifications, setShowNotifications] = useState<boolean>(false);
  const [unreadNotifications, setUnreadNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    setUnreadNotifications(() => {
      return notifications.filter((notification) => !notification.isRead);
    });
  }, [notifications]);

  return (
    <>
      <div
        className={`relative h-12 cursor-pointer duration-300`}
        onClick={() => setShowNotifications((showNotifications) => !showNotifications)}
      >
        <BellIcon className="h-full w-full rounded-full bg-white p-2 text-primary" />
        {unreadNotifications.length > 0 && (
          <span className="absolute right-2 top-1 inline-block rounded-full bg-red-600 px-2 py-1">
            <p className="text-xs text-white">
              {unreadNotifications.length > 9 ? '9+' : unreadNotifications.length}
            </p>
          </span>
        )}
      </div>
      <NotificationModal
        setShowNotifications={setShowNotifications}
        showNotifications={showNotifications}
      />
    </>
  );
}
