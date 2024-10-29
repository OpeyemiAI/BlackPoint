import { getTrades } from '@/api/trade';
import { BellIcon, CandleIcon, SearchIcon } from '@/assets/svg';
import MarketplaceListing from '@/components/trade/MarketplaceListing';
import SearchInput from '@/components/ui/SearchInput';
import { useAuth } from '@/hooks/useAuth';
import { useEffect, useState } from 'react';
import Loader from '../Loader';
import Notifications from '@/components/Notifications';
import { useNotification } from '@/hooks/useNotification';

export default function Home() {
  const { user } = useAuth();
  const [trades, setTrades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showNotifications, setShowNotifications] = useState<boolean>(false);
  const { notifications } = useNotification();

  useEffect(() => {
    // Fetch the trades from the server on component mount
    const fetchTrades = async () => {
      try {
        // Fetch trades
        const fetchedTrades = await getTrades('');
        setTrades(fetchedTrades.trades);
        setLoading(false);
      } catch (err) {
        setError(`Failed to load trades ${err}`);
        setLoading(false);
      }
    };

    fetchTrades();
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return;
  }

  return (
    <div className="inner-container">
      <div className="md:hidden">
        <div className="flex-between">
          <div className="flex w-full items-center gap-2 pl-2 lg:pl-4">
            <img
              src={user?.profilePicture}
              alt="Profile Image"
              className="h-12 w-12 rounded-full object-cover"
            />
            <div className="flex flex-col *:leading-none">
              <span className="text-[12px] text-[#8B8B8B]">Welcome back</span>
              <span className="font-medium">
                {user?.firstName} {user?.lastName}
              </span>
            </div>
          </div>

          <div
            className="relative"
            onClick={() =>
              setShowNotifications((showNotifications) => !showNotifications)
            }
          >
            <BellIcon className="size-8 rounded-full bg-white p-1 text-primary" />
            {notifications.length > 0 && (
              <span className="absolute right-2 top-1 inline-block h-2 w-2 rounded-full bg-red-600"></span>
            )}
          </div>
          <Notifications
            setShowNotifications={setShowNotifications}
            showNotifications={showNotifications}
          />
        </div>
        <SearchInput
          leftIcon={SearchIcon}
          placeholder="Search currencies"
          rightIcon={CandleIcon}
          className="my-5 w-full"
        />
      </div>
      <h3 className="border-b-2 border-primary text-start text-lg font-bold text-primary sm:text-xl">
        Marketplace
      </h3>
      <MarketplaceListing trades={trades} />
    </div>
  );
}
