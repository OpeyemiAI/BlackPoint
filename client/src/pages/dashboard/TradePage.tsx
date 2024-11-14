import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '@/components/ui/Button';
import Tabs from '@/components/ui/Tabs';
import Trades from '@/components/trade/Trades';
import { useAuth } from '@/hooks/useAuth';
import { getUserDrafts, getUserTrades } from '@/api/trade';
import Loader from '../Loader';

export default function TradePage() {
  const { user, isSubscribed } = useAuth();
  const [draftTrades, setDraftTrades] = useState([]);
  const [publishedTrades, setPublishedTrades] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrades = async () => {
      try {
        // Fetch both draft and published trades
        const fetchedDrafts = await getUserDrafts();
        const fetchedPublished = await getUserTrades();

        setDraftTrades(fetchedDrafts.trades);
        setPublishedTrades(fetchedPublished.trades);
        setLoading(false);
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (err) {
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

  return (
    <div className="inner-container flex flex-1 flex-col overflow-y-auto">
      <div className="mx-auto flex min-h-40 w-full rounded-xl bg-primary p-4">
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
            {isSubscribed ? (
              <>{user?.subscription.type}&nbsp;Plan</>
            ) : (
              <Link to="/subscription">Subscribe</Link>
            )}
          </Button>
        </div>
      </div>
      {loading ? <Loader /> : <Tabs tabs={tabs} initialActiveTab={0} />}
    </div>
  );
}
