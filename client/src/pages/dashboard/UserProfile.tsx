import { getUser } from '@/api/user';
import { StarIcon } from '@/assets/svg';
import MarketplaceListing from '@/components/trade/MarketplaceListing';
import { Trade, User } from '@/types';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Loader from '../Loader';

interface IUser extends User {
  trades: Trade[];
  reviewCount: number;
  tradesCount: number;
}

const UserProfile = () => {
  const { userId } = useParams();
  const [user, setUser] = useState<null | IUser>(null);
  const [loading, setLoading] = useState(true);
  const Navigate = useNavigate();
  const [error, setError] = useState<null | boolean>(null);

  useEffect(() => {
    const fetchUser = async () => {
      const { user, reviewCount, tradesCount, trades } = await getUser(
        userId as string,
        'includeTrades=true'
      );
      if (!user && !loading) {
        return setError(true);
      }

      setUser({ ...user, trades, reviewCount, tradesCount });
      setLoading(false);
    };

    fetchUser();
  }, []);

  if (loading) return <Loader />;

  if (error)
    Navigate('/404', {
      replace: true,
    });

  return (
    <>
      {user && (
        <div>
          <section className="my-12 grid place-items-center">
            <img
              src={user.profilePicture}
              draggable={false}
              className="h-36 w-36 rounded-full object-cover"
              alt="User's profile picture"
            />
            <h4 className="font-medium text-primary-foreground">{`${user.firstName} ${user.lastName}`}</h4>
            <h5 className="text-xs font-medium text-accent">{user.email}</h5>
            <div>
              <StarIcon className="mr-1 inline size-4 fill-current text-[#daa520]" />
              <h6 className="inline text-xs font-semibold text-accent">
                {user.rating} ({user.reviewCount} Reviews)
              </h6>
            </div>
          </section>
          <div className="px-2 md:px-4">
            <MarketplaceListing trades={user.trades} />
          </div>
        </div>
      )}
    </>
  );
};

export default UserProfile;
