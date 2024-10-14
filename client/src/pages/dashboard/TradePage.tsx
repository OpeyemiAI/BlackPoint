import Button from '@/components/ui/Button';
import Tabs from '@/components/ui/Tabs';
import Trades from '@/components/trade/Trades';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/useAuth';
import { useEffect, useState } from 'react';
import Loader from '../Loader';
import { getUserDrafts, getUserTrades } from '@/api';

export default function TradePage() {
  const { user } = useAuth();
  const [draftTrades, setDraftTrades] = useState([]);
  const [publishedTrades, setPublishedTrades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Fetch the trades from the server on component mount
    const fetchTrades = async () => {
      try {
        // Fetch both draft and published trades
        const fetchedDrafts = await getUserDrafts();
        const fetchedPublished = await getUserTrades();

        setDraftTrades(fetchedDrafts.trades); // Assuming getTrades returns an object with 'trades'
        setPublishedTrades(fetchedPublished.trades);
        console.log('User draft trades are', fetchedDrafts);
        setLoading(false);
      } catch (err) {
        setError(`Failed to load trades ${err}`);
        setLoading(false);
      }
    };

    fetchTrades();
  }, []);

  const tabs = [
    {
      label: 'Drafts',
      content: <Trades trades={draftTrades} editable />,
    },
    {
      label: 'Published',
      content: <Trades trades={publishedTrades} />,
    },
  ];

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return;
  }

  return (
    <div className="inner-container overflow-y-auto">
      <div className="mx-auto flex h-40 w-full rounded-xl bg-primary p-4">
        <div className="flex-center flex-1 border-r border-white">
          <div className="flex flex-col text-center text-white">
            <span className="text-sm font-light leading-none">Total Trade Campaigns</span>
            <span className="leading-none">100</span>
          </div>
        </div>
        <div className="relative flex-1">
          <Button
            className="absolute right-0 top-0 rounded-sm border text-xs capitalize"
            onClick={() => {}}
          >
            {user?.subscription.active ? (
              <>{user.subscription.type}&nbsp;Plan</>
            ) : (
              <Link to="/subscription">Subscribe</Link>
            )}
          </Button>
        </div>
      </div>
      <Tabs tabs={tabs} initialActiveTab={0} />
    </div>
  );
}
