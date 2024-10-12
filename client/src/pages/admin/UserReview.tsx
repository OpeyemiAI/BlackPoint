import RecentActivities from '@/components/admin/RecentActivities';
import TradeListItem from '@/components/trade/TradeListItem';
import { trades, user } from '@/data';

const UserReview = () => {
  return (
    <div className="flex flex-row gap-4 px-2 pt-4">
      <div className="flex-1 border-r-2 px-4">
        <h2 className="font-semibold">Reports</h2>

        <section className="mt-12">
          <header className="grid place-items-center">
            <img className="w-32 rounded-full" src={user.profilePicture} />
            <div className="grid place-items-center">
              <h3 className="text-lg font-semibold text-primary-foreground">
                Adewale Ayuba
              </h3>
              <p>Ayubafemolajbshbsje20@gmail.com</p>
              <p>4.4(7,302 Reviews)</p>
            </div>
          </header>

          <section className="mt-4 flex flex-col gap-2">
            <TradeListItem trade={trades[0]} />
            <TradeListItem trade={trades[1]} />
          </section>
        </section>
      </div>
      <div className="w-1/4">
        <RecentActivities />
      </div>
    </div>
  );
};

export default UserReview;
