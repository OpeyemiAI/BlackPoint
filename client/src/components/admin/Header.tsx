import { useAuth } from '@/hooks/useAuth';
import NotificationBell from '../ui/NotificationBell';

const Header = () => {
  const { user } = useAuth();

  return (
    <header className="flex w-full flex-row items-center justify-between border-b bg-white px-3 py-4">
      <div className="flex flex-row items-center gap-2">
        <img
          src={user?.profilePicture}
          className="h-14 w-14 rounded-full border border-gray-800 object-cover object-center"
          alt={`${user?.firstName}'s profile picture`}
        />
        <div>
          <h3 className="">
            {user?.firstName} {user?.lastName}
          </h3>
          <p className="text-xs text-accent-foreground">{user?.email}</p>
        </div>
      </div>
      <NotificationBell />
    </header>
  );
};

export default Header;
