import RecentActivities from '@/components/admin/RecentActivities';
import MarketplaceListing from '@/components/trade/MarketplaceListing';
import { trades } from '@/data';

const Trades = () => {
  return (
    <div className="flex h-screen flex-row gap-4 px-2">
      <div className="mt-6 flex-1 border-r-2 px-2">
        <h3 className="mb-4 w-2/4 border-b-2 border-primary text-start text-lg font-bold text-primary sm:text-xl">
          Marketplace
        </h3>
        <MarketplaceListing trades={trades} />
      </div>
      <div className="mt-6 w-1/4">
        <RecentActivities />
      </div>
    </div>
  );
};

export default Trades;
