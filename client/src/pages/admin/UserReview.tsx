import { getTrades } from '@/api';
import RecentActivities from '@/components/admin/RecentActivities';
import TradeListItem from '@/components/trade/TradeListItem';
import { useAuth } from '@/hooks/useAuth';
import { useEffect, useState } from 'react';

const UserReview = () => {
  const { user } = useAuth();
  const [trades, setTrades] = useState([]);

  useEffect(() => {
    const fetchTrades = async () => {
      try {
        const response = await getTrades();
        setTrades(response.data.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchTrades();
  }, []);

  return (
    <div className="flex flex-row gap-4 pt-4">
      <div className="flex-1 border-r-2 pr-2">
        <h2 className="font-semibold">User Reviews</h2>

        <section className="mt-12">
          <header className="grid place-items-center">
            <img className="w-32 rounded-full" src={user?.profilePicture} />
            <div className="grid place-items-center">
              <h3 className="text-lg font-semibold text-primary-foreground">
                {user?.firstName} {user?.lastName}
              </h3>
              <p>{user?.email}</p>
              <p>4.4(7,302 Reviews)</p>
            </div>
          </header>

          <section className="mt-4 flex flex-col gap-2">
            {trades.length > 0 && trades.map((trade) => <TradeListItem trade={trade} />)}
            {/* <TradeListItem trade={trades[1]} /> */}
          </section>
        </section>
      </div>
      <div className="w-1/4">
        <RecentActivities activities={[]} />
      </div>
    </div>
  );
};

export default UserReview;
