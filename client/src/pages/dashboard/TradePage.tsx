import Button from '@/components/ui/Button';
import Tabs from '@/components/ui/Tabs';
import Trades from '@/components/trade/Trades';
import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useEffect, useState } from 'react';
import Loader from '../Loader';
import { getUserDrafts, getUserTrades } from '@/api/trade';
import { SUBSCRIPTION_TYPE } from '@/types';

export default function TradePage() {
  const { user } = useAuth();
  const [draftTrades, setDraftTrades] = useState([]);
  const [publishedTrades, setPublishedTrades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTrades = async () => {
      try {
        // Fetch both draft and published trades
        const fetchedDrafts = await getUserDrafts();
        const fetchedPublished = await getUserTrades();

        setDraftTrades(fetchedDrafts.trades);
        setPublishedTrades(fetchedPublished.trades);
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
      content: <Trades trades={publishedTrades} editable />,
    },
  ];

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return;
  }

  return (
    <div className="inner-container flex h-full flex-col overflow-y-auto">
      <div className="mx-auto flex h-40 w-full rounded-xl bg-primary p-4">
        <div className="flex-center flex-1 border-r border-white">
          <div className="flex flex-col text-center text-white">
            <span className="text-sm font-light leading-none">Total Trade Campaigns</span>
            <span className="leading-none">
              {draftTrades.length + publishedTrades.length}
            </span>
          </div>
        </div>
        <div className="relative flex-1">
          <Button className="absolute right-0 top-0 rounded-sm border-white text-xs capitalize">
            {user?.subscription.type === SUBSCRIPTION_TYPE.PAID ? (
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
