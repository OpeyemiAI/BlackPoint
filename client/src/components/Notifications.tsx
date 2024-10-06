import Logo from '@/assets/logo-icon.png';
import CloseIcon from '@/assets/svg/close.svg';
import ArrowIcon from '@/assets/svg/arrow-horizontal-big.svg';
import { Dispatch, SetStateAction } from 'react';

const Notifications = ({
  showNotifications,
  setShowNotifications,
}: NotificationProps) => {
  return (
    <div
      className={`absolute right-0 z-50 h-screen w-full rounded-md bg-background p-6 drop-shadow-md sm:h-fit sm:w-[450px] ${!showNotifications && 'hidden'}`}
    >
      <header className="flex flex-row-reverse items-center justify-end gap-4 sm:flex-row sm:justify-between">
        <h3 className="text-lg font-semibold">Notifications</h3>
        <img
          className="hidden cursor-pointer rounded-full bg-white p-1 sm:block"
          src={CloseIcon}
          onClick={() => setShowNotifications(false)}
        />
        <img
          className="cursor-pointer sm:hidden"
          src={ArrowIcon}
          onClick={() => setShowNotifications(false)}
        />
      </header>

      <div className="mt-4">
        <div className="rounded-lg bg-white p-4">
          <header className="flex flex-row items-center gap-2">
            <img src={Logo} className="h-6" />
            <h6 className="font-semibold">Restriction</h6>
          </header>
          <p className="mt-2 border-b-2 border-b-accent-foreground pb-4 text-sm font-medium">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tristique ex vel
            neque bibendum, id ultricies neque finibus.
          </p>
          <span className="text-xs font-medium text-accent-foreground">
            Sep 21, 2024 | 12:34
          </span>
        </div>
      </div>
    </div>
  );
};

export default Notifications;

interface NotificationProps {
  showNotifications: boolean;
  setShowNotifications: Dispatch<SetStateAction<boolean>>;
}
