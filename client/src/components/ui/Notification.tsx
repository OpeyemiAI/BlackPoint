import { BellIcon } from '@/assets/svg';

export default function Notification() {
  return (
    <div className="relative h-12">
      <BellIcon className="text-primary h-full w-full rounded-full bg-white p-2" />
      <span className="absolute right-3 top-3 z-10 inline-block h-2 w-2 rounded-full bg-red-600"></span>
    </div>
  );
}
