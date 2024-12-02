import { Modal } from './Modal';
import { User } from '@/types';
import { ChatIcon, InsightIcon, StarChatIcon, StarIcon, TodoIcon } from '@/assets/svg';
import { useEffect, useState } from 'react';
import { getUser } from '@/api/user';
import { yearsSince } from '@/utils/util';
import { useNavigate } from 'react-router-dom';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  userData: User;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  userData,
}) => {
  const [fetchedData, setFetchedData] = useState<{
    user?: User;
    reviewCount: number;
    tradesCount: number;
  }>({
    user: undefined,
    reviewCount: 0,
    tradesCount: 0,
  });
  const Navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const data = await getUser(userData._id);
        setFetchedData(data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchUserData();
  }, [userData._id]);

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="flex-center flex-col">
        <>
          <section className="grid place-items-center">
            <img
              src={userData.profilePicture}
              draggable={false}
              className="h-36 w-36 rounded-full object-cover"
              alt="User's profile picture"
            />
            <h4 className="font-medium text-primary-foreground">{`${userData.firstName} ${userData.lastName}`}</h4>
            <h5 className="text-xs font-medium text-accent">{userData.email}</h5>
            <div>
              <StarIcon className="mr-1 inline size-4 fill-current text-[#daa520]" />
              <h6 className="inline text-xs font-semibold text-accent">
                {userData.rating.toFixed(1)} ({fetchedData.reviewCount} Reviews)
              </h6>
            </div>
          </section>

          <section className="flex-between my-4 w-full px-4 max-sm:max-w-sm">
            <div
              onClick={() => {
                if (fetchedData.user?._id) Navigate(`/profile/${fetchedData.user?._id}`);
              }}
              className="flex flex-1 cursor-pointer flex-col items-center gap-2"
            >
              <TodoIcon className="h-8 w-8 text-primary" />
              <div className="grid place-items-center">
                <p className="text-xs font-semibold">{fetchedData.tradesCount}+</p>
                <p className="text-xs font-medium text-accent">Ads</p>
              </div>
            </div>
            <div className="flex flex-1 flex-col items-center gap-2">
              <InsightIcon className="h-8 w-8 text-primary" />
              <div className="grid place-items-center">
                <p className="text-xs font-semibold">
                  {yearsSince(new Date(userData.createdAt)) === 0
                    ? `${new Date(userData.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                      })}`
                    : `${yearsSince(new Date(userData.createdAt))}+`}
                </p>
                <p className="whitespace-nowrap text-xs font-medium text-accent">
                  Member since
                </p>
              </div>
            </div>
            <div className="flex flex-1 flex-col items-center gap-2">
              <StarChatIcon className="h-8 w-8 text-primary" />
              <div className="grid place-items-center">
                <p className="text-xs font-medium">{userData.rating.toFixed(1)}</p>
                <p className="text-xs font-medium text-accent">Ratings</p>
              </div>
            </div>
            <div className="flex flex-1 flex-col items-center gap-2">
              <span className="rounded-full bg-[#E5DCFD] p-2">
                <ChatIcon className="h-5 w-5 text-primary" />
              </span>
              <div className="grid place-items-center">
                <p className="text-xs font-semibold">{fetchedData.reviewCount}</p>
                <p className="text-xs font-medium text-accent">Reviews</p>
              </div>
            </div>
          </section>

          <section className="rounded-md bg-white p-2 sm:mx-4 sm:p-4">
            <h4 className="text-xs font-medium text-primary-foreground sm:text-sm">
              Safety tips
            </h4>
            <ul className="list-inside list-disc text-[10px] sm:text-xs">
              <li className="text-accent marker:text-primary">
                Do not share personal or sensitive information with anyone
              </li>
              <li className="text-accent marker:text-primary">
                Be sure to negotiate the exchange rate very well
              </li>
              <li className="text-accent marker:text-primary">
                Always check for vendor ratings before dealing with them
              </li>
              <li className="text-accent marker:text-primary">
                Report any shady behavior immediately
              </li>
            </ul>
          </section>
        </>
      </div>
    </Modal>
  );
};
