import { BellIcon } from '@/assets/svg';
import { useNotification } from '@/hooks/useNotification';
import { useState } from 'react';
import NotificationModal from './NotificationsModal';

export default function NotificationBell() {
  const { notifications } = useNotification();
  const [showNotifications, setShowNotifications] = useState<boolean>(false);

  return (
    <>
      <div
        className={`relative h-12 cursor-pointer duration-300`}
        onClick={() => setShowNotifications((showNotifications) => !showNotifications)}
      >
        <BellIcon className="h-full w-full rounded-full bg-white p-2 text-primary" />
        {notifications.length > 0 && (
          <span className="absolute right-3 top-3 inline-block h-2 w-2 rounded-full bg-red-600"></span>
        )}
      </div>
      <NotificationModal
        setShowNotifications={setShowNotifications}
        showNotifications={showNotifications}
      />
    </>
  );
}
