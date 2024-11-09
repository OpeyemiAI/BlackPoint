import { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { getTrades } from '@/api/trade';
import { ArrowLeft } from '@/assets/svg';
import MarketplaceListing from '@/components/trade/MarketplaceListing';
import SearchInput from '@/components/ui/SearchInput';
import { useAuth } from '@/hooks/useAuth';
import Loader from '../Loader';
import NotificationBell from '@/components/ui/NotificationBell';
import Button from '@/components/ui/Button';

export default function Home() {
  const location = useLocation();
  const { user } = useAuth();
  const [trades, setTrades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTrades = useCallback(async () => {
    setLoading(true);
    try {
      const searchParams = new URLSearchParams(location.search);

      const fetchedTrades = await getTrades(searchParams.toString());
      setTrades(fetchedTrades.trades);
    } catch (err) {
      setError(`Failed to load trades ${err}`);
    } finally {
      setLoading(false);
    }
  }, [location.search]);

  useEffect(() => {
    fetchTrades();
  }, [fetchTrades, location.search]);

  const resetSearch = () => {
    fetchTrades();
  };

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return;
  }

  return (
    <div className="inner-container flex-1">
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
        <SearchInput placeholder="Search currencies" className="my-5 w-full" />
      </div>
      <h3 className="border-b-2 border-primary text-start text-lg font-bold text-primary sm:text-xl">
        Marketplace
      </h3>
      {trades.length > 0 ? (
        <MarketplaceListing trades={trades} />
      ) : (
        <>
          <p className="mt-[10vh] text-center text-xl font-medium">
            No post match the search criteria
          </p>
          <Button onClick={resetSearch} className="flex-center mx-auto mt-4">
            <ArrowLeft className="mr-2" />
            Reset Search
          </Button>
        </>
      )}
    </div>
  );
}
