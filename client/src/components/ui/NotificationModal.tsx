import { BellIcon } from '@/assets/svg';

export default function NotificationModal() {
  return (
    <div className="relative h-12">
      <BellIcon className="h-full w-full rounded-full bg-white p-2 text-primary" />
      <span className="absolute right-3 top-3 z-10 inline-block h-2 w-2 rounded-full bg-red-600"></span>
    </div>
  );
}
