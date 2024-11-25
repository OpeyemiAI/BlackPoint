import { getTrades } from '@/api';
// import RecentActivities from '@/components/admin/RecentActivities';
import MarketplaceListing from '@/components/trade/MarketplaceListing';
import { Trade } from '@/types';
import { useEffect, useState } from 'react';
import Loader from '../Loader';

const Trades = () => {
  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Fetch trades from the server on component mount
    const fetchTrades = async () => {
      try {
        const { trades } = await getTrades();
        setTrades(trades);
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
    return <div>Error: {error}</div>;
  }

  return (
    <div className="flex h-screen flex-row gap-4">
      <div className="mt-6 flex-1 border-r-2 pr-2">
        <h3 className="mb-4 w-2/4 border-b-2 border-primary text-start text-lg font-bold text-primary sm:text-xl">
          Marketplace
        </h3>
        <MarketplaceListing trades={trades} />
      </div>
      {/* <div className="mt-6 w-1/4">
        <RecentActivities activities={[]} />
      </div> */}
    </div>
  );
};

export default Trades;
