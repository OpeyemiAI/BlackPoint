import { BellIcon, CandleIcon, SearchIcon } from '@/assets/svg';
import Button from '../ui/Button';
import SearchInput from '../ui/SearchInput';
import { useNavigate } from 'react-router-dom';
import Notifications from '../Notifications';
import { useState } from 'react';
import { useAuth } from '@/context/useAuth';
import { SUBSCRIPTION_TYPE } from '@/types';

const RightSidebar = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [showNotifications, setShowNotifications] = useState<boolean>(false);

  return (
    <aside className="max-w-sm p-3">
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <SearchInput
            leftIcon={SearchIcon}
            placeholder="Search currencies"
            rightIcon={CandleIcon}
          />
          <div
            className={`relative h-12 cursor-pointer duration-300 ${showNotifications ? 'hidden' : 'block'}`}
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
        </div>
        {user?.subscription.type !== SUBSCRIPTION_TYPE.PAID ? (
          <div className="rounded-lg border p-3">
            <h3 className="font-medium text-[#2F2F2F]">Subscribe to premium</h3>
            <p className="text-sm leading-tight text-[#8D8D8D] text-muted-foreground">
              Dolor sed rhoncus risus odio leo quis lobortis lacus. Nulla neque aliquam
              facilisis et eget mauris. Nunc egestas sagittis quis lobortis lacus.
            </p>
            <Button onClick={() => navigate('/subscription')} className="my-3 w-full">
              Subscribe
            </Button>
          </div>
        ) : (
          <div className="rounded-lg border p-3">
            <h3 className="font-medium text-[#2F2F2F]">Subscribed to premium</h3>
            <p className="text-sm leading-tight text-[#8D8D8D] text-muted-foreground">
              Dolor sed rhoncus risus odio leo quis lobortis lacus. Nulla neque aliquam
              facilisis et eget mauris. Nunc egestas sagittis quis lobortis lacus.
            </p>
            {/* <Button onClick={() => navigate('/subscription')} className="my-3 w-full">
              Subscribed
            </Button> */}
          </div>
        )}
      </div>
    </aside>
  );
};

export default RightSidebar;
