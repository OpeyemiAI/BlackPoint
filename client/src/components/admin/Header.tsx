import { BellIcon } from '@/assets/svg';
import { user } from '@/data';
import { useState } from 'react';
import Notifications from '../Notifications';

const Header = () => {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="flex w-full flex-row items-center justify-between border-b bg-white px-3 py-4">
      <div className="flex flex-row items-center gap-2">
        <img
          src={user.profilePicture}
          className="w-14 rounded-full border border-gray-800 object-cover object-center"
          alt="User's profile picture"
        />
        <div>
          <h3 className="">Omitoyin David</h3>
          <p className="text-xs text-accent-foreground">Omitoyinayomide20@gmail.com</p>
        </div>
      </div>
      <div
        className={`relative h-12 w-12 cursor-pointer duration-300 ${showNotifications ? 'hidden' : 'block'}`}
        onClick={() => setShowNotifications(true)}
      >
        <BellIcon className="h-full w-full rounded-full bg-white p-2 text-primary" />
        <span className="absolute right-3 top-3 inline-block h-2 w-2 rounded-full bg-red-600"></span>
      </div>
      {showNotifications && (
        <div className="relative w-full bg-red-300">
          <Notifications
            setShowNotifications={setShowNotifications}
            showNotifications={showNotifications}
          />
        </div>
      )}
    </header>
  );
};

export default Header;
