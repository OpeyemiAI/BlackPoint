import { Link, useLocation } from 'react-router-dom';
import { navItems } from '@/constants';
import { useAuth } from '@/hooks/useAuth';
import { useNotification } from '@/hooks/useNotification';
import { useEffect, useState } from 'react';
import { Notification } from '@/types';

interface NavProps {
  showText?: boolean;
  isMobile?: boolean;
  isCompact?: boolean;
}

const Navigation = ({
  showText = false,
  isMobile = false,
  isCompact = false,
}: NavProps) => {
  const location = useLocation();

  const { user } = useAuth();
  const { notifications } = useNotification();
  const [unreadNotifications, setUnreadNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    setUnreadNotifications(() => notifications.filter((notif) => !notif.isRead));
  }, [notifications]);

  return (
    <nav
      className={`flex-1 bg-white ${isMobile ? 'fixed bottom-0 left-0 right-0' : 'py-8'}`}
    >
      <ul className={`flex ${isMobile ? 'justify-around' : 'flex-col'}`}>
        {navItems.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <li key={item.href} className="relative">
              <Link
                to={item.href}
                className={`flex items-center hover:text-primary md:py-3 ${isCompact ? 'justify-center' : 'md:px-4'} ${isMobile ? 'flex-col p-2' : ''} ${isActive ? 'text-secondary-foreground' : 'text-primary-foreground'}`}
              >
                {item.icon && (
                  <item.icon className="size-6 md:size-9 lg:mr-3 lg:h-10 lg:w-10" />
                )}
                {showText && (
                  <span className={`${isMobile ? 'mt-0.5 text-[12px]' : ''}`}>
                    {item.text}
                  </span>
                )}
                {item.text.toLowerCase() === 'chats' &&
                  unreadNotifications.length !== 0 && (
                    <span className="absolute right-2 top-1 inline-block rounded-full bg-red-600 px-1 py-1 md:px-2">
                      <p className="text-xs text-white">
                        {unreadNotifications.length > 9
                          ? '9+'
                          : unreadNotifications.length}
                      </p>
                    </span>
                  )}
              </Link>
            </li>
          );
        })}
      </ul>

      {!isMobile && (
        <div className="mt-5 flex w-full items-center gap-2 pl-2 lg:pl-4">
          <img
            src={user?.profilePicture}
            alt="Profile Image"
            className="h-12 w-12 rounded-full object-cover"
          />
          <div className="flex flex-col *:leading-none max-lg:hidden">
            <span className="text-sm text-[#8B8B8B]">Welcome back</span>
            <span className="font-medium">{user?.firstName}</span>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
