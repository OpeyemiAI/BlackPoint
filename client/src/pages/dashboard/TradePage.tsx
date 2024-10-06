import Button from '@/components/ui/Button';
import Tabs from '@/components/ui/Tabs';
import Trades from '@/components/trade/Trades';
import { trades } from '@/data';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

const tabs = [
  {
    label: 'Drafts',
    content: <Trades trades={trades} editable />,
  },
  {
    label: 'Published',
    content: <Trades trades={[]} />,
  },
];

export default function TradePage() {
  const { user } = useAuth();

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
