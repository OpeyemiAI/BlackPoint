import { useEffect, useState } from 'react';
import { getTrades } from '@/api/trade';
import { CandleIcon, SearchIcon } from '@/assets/svg';
import MarketplaceListing from '@/components/trade/MarketplaceListing';
import SearchInput from '@/components/ui/SearchInput';
import { useAuth } from '@/hooks/useAuth';
import Loader from '../Loader';
import NotificationBell from '@/components/ui/NotificationBell';

export default function Home() {
  const { user } = useAuth();
  const [trades, setTrades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTrades = async (query: string = '') => {
    try {
      // Fetch trades
      const fetchedTrades = await getTrades(query);
      setTrades(fetchedTrades.trades);
      setLoading(false);
    } catch (err) {
      setError(`Failed to load trades ${err}`);
      setLoading(false);
    }
  };

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    // const query = searchParams.get('q') || '';
    const query: { [key: string]: string } = {};
    searchParams.forEach((value, key) => {
      query[key] = value;
    });

    fetchTrades(new URLSearchParams(query).toString());
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return;
  }

  return (
    <div className="inner-container">
      <div className="lg:hidden">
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

          <NotificationBell />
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
