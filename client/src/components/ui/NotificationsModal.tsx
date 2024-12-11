import { Dispatch, SetStateAction, useEffect, useRef } from 'react';
import Logo from '@/assets/logo-icon.png';
import { ArrowLeft, CloseIcon } from '@/assets/svg';
import { useNotification } from '@/hooks/useNotification';
import { format } from 'date-fns';

interface NotificationModalProps {
  showNotifications: boolean;
  setShowNotifications: Dispatch<SetStateAction<boolean>>;
}

const NotificationModal = ({
  showNotifications = true,
  setShowNotifications,
}: NotificationModalProps) => {
  const notificationRef = useRef<HTMLDivElement>(null);
  const { notifications, markAsRead } = useNotification();

  // Handle clicks outside the notification panel
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setShowNotifications(false);
      }
    };

    if (showNotifications) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showNotifications, setShowNotifications]);

  // const markAllAsRead = () => {
  //   setNotifications(
  //     notifications.map((notification) => ({ ...notification, read: true }))
  //   );
  // };

  return (
    <>
      {showNotifications && (
        <div
          className={`fixed inset-0 z-40 hidden bg-black opacity-50 sm:block`}
          onClick={() => setShowNotifications(false)}
        />
      )}
      <div
        ref={notificationRef}
        className={`fixed right-0 top-0 z-50 h-full w-full bg-background p-6 drop-shadow-md sm:right-12 sm:top-12 sm:h-fit sm:w-[420px] sm:rounded-xl ${!showNotifications && 'hidden'}`}
      >
        <div className="flex flex-row-reverse items-center justify-end gap-4 sm:flex-row sm:justify-between">
          <h3 className="font-semibold text-black">Notifications</h3>
          <span className="cursor-pointer rounded-full bg-white p-0.5">
            <ArrowLeft
              onClick={() => setShowNotifications(false)}
              className="h-6 w-6 sm:hidden"
            />
            <CloseIcon
              onClick={() => setShowNotifications(false)}
              className="hidden h-6 w-6 sm:block"
            />
          </span>
        </div>

        <div className="mt-4 max-h-[87dvh] space-y-2 overflow-y-auto rounded-lg md:max-h-96">
          {notifications.length > 0 ? (
            notifications.map((notification) => {
              return (
                <div className="rounded-lg bg-white p-3" key={notification._id}>
                  <div className="flex flex-row items-center gap-2">
                    <img src={Logo} className="h-5" />
                    <h6 className="font-medium">{notification.title}</h6>
                  </div>
                  <p className="mt-2 border-b pb-4 text-sm leading-tight">
                    {notification.message}
                  </p>
                  <div className="flex-between">
                    <span className="text-xs font-medium text-accent-foreground">
                      {format(new Date(notification.date), 'MMM dd, yyyy hh:mmaa')}
                    </span>
                    {!notification.isRead && (
                      <span
                        className="cursor-pointer text-xs text-primary"
                        onClick={() => markAsRead(notification._id)}
                      >
                        Mark as read
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <p className="py-4 text-center text-gray-500">No new notifications</p>
          )}
        </div>
      </div>
    </>
  );
};

export default NotificationModal;
