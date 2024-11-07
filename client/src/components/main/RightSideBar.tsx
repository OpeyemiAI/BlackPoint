import { useNavigate } from 'react-router-dom';
import { CandleIcon, SearchIcon } from '@/assets/svg';
import Button from '../ui/Button';
import SearchInput from '../ui/SearchInput';
import { useAuth } from '@/hooks/useAuth';
// import { useNotification } from '@/hooks/useNotification';
// import { SUBSCRIPTION_TYPE } from '@/types';
import NotificationBell from '../ui/NotificationBell';

const RightSidebar = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <aside className="max-w-sm p-3">
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <SearchInput
            leftIcon={SearchIcon}
            placeholder="Search currencies"
            rightIcon={CandleIcon}
          />
          <NotificationBell />
        </div>
        {/* {user?.subscription.type !== 'paid' && ( */}
        <div className="rounded-lg border p-3">
          <h3 className="font-medium text-[#2F2F2F]">Subscribe to premium</h3>
          <p className="text-sm leading-tight text-[#8D8D8D] text-muted-foreground">
            Dolor sed rhoncus risus odio leo quis lobortis lacus. Nulla neque aliquam
            facilisis et eget mauris. Nunc egestas sagittis quis lobortis lacus.
          </p>
          {/* {user?.subscription.type === SUBSCRIPTION_TYPE.PAID && ( */}
          <Button onClick={() => navigate('/subscription')} className="my-3 w-full">
            Subscribe
          </Button>
          {/* // )} */}
        </div>
        {user?.subscription.type !== 'paid' && (
          <div className="rounded-lg border p-3">
            <h3 className="font-medium text-[#2F2F2F]">Subscribe to premium</h3>
            <p className="text-sm leading-tight text-[#8D8D8D] text-muted-foreground">
              Unlock the best of our platform with a Premium subscription! Enjoy priority
              support, exclusive features, and more. Subscribe now to elevate your
              experience and make the most of everything we offer!
            </p>
            {/* {user?.subscription.type === SUBSCRIPTION_TYPE.PAID && ( */}
            <Button onClick={() => navigate('/subscription')} className="my-3 w-full">
              Subscribe
            </Button>
            {/* // )} */}
          </div>
        )}
      </div>
    </aside>
  );
};

export default RightSidebar;
