import { getTrades } from '@/api/trade';
import MarketplaceListing from '@/components/trade/MarketplaceListing';
import Footer from '@/components/ui/Footer';
import Navbar from '@/components/ui/Navbar';
import { Trade } from '@/types';
import { useEffect, useState } from 'react';
import Loader from './Loader';
// import { trades } from '@/data';

export default function Marketplace() {
  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Fetch trades from the server on component mount
    const fetchTrades = async () => {
      try {
        const { trades } = await getTrades('');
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
    <div className="flex h-[100dvh] flex-col bg-white">
      <Navbar />

      <div className="inner-container mx-auto max-w-7xl flex-1">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <MarketplaceListing trades={trades} />
        </div>
      </div>

      <Footer />
    </div>
  );
}
