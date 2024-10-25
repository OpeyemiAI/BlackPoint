import { Rating } from 'primereact/rating';
import React from 'react';
import { formatDistanceToNow } from 'date-fns';
import { HeartIcon } from '@/assets/svg';
import { SUBSCRIPTION_STATUS, SUBSCRIPTION_TYPE, Trade } from '@/types';
import PremiumIcon from '@/assets/svg/diamond.svg';
import { useAuth } from '@/context/useAuth';
import { useChat } from '@/context/useChat';
import { getConversationWithUser } from '@/api/messages';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

interface TradeListItemProps {
  trade: Trade;
}

const TradeListItem: React.FC<TradeListItemProps> = ({ trade }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { openChat } = useChat();

  const handleChatClick = async () => {
    if (user && trade.postedBy?._id) {
      const response = await getConversationWithUser(trade.postedBy._id);
      // Open the chat using ChatContext
      openChat(trade.postedBy, response);
      navigate('/chats');
    } else {
      toast('Sign in to continue');
      navigate('/login');
    }
  };

  const handleProfileClick = () => {
    if (user) {
      console.log('Opening profile for ', trade.postedBy);
      toast('Complete this profile modal, boy');
    } else {
      toast.error('Complete this profile modal');
    }
  };

  return (
    <div className="flex w-full flex-col items-start border-b-2 border-border bg-background px-2 pb-1 pt-4">
      <div className="flex w-full items-start justify-between">
        <div className="flex-center mb-1">
          <img
            src={trade.postedBy?.profilePicture}
            alt="profile"
            className="h-10 w-10 cursor-pointer rounded-full object-cover"
            onClick={handleProfileClick}
          />
          <div className="ml-1 flex flex-col *:leading-none">
            <span className="text-s font-medium">
              {trade.postedBy?.firstName + ' ' + trade.postedBy?.lastName}
            </span>
            <span className="text-xs font-light lowercase text-accent">
              {formatDistanceToNow(new Date(trade.posted_at), { addSuffix: true })}
            </span>
          </div>
        </div>
        <HeartIcon className="h-6 w-6 cursor-pointer hover:text-red-500" />
      </div>
      <span className="font-medium">{trade.currency}</span>
      <p className="my-2 text-sm text-gray-500">{trade.description}</p>
      <div className="flex-between w-full">
        <span className="flex-center mt-auto gap-1 text-sm text-gray-500">
          {trade.postedBy.subscription?.type === SUBSCRIPTION_TYPE.PAID &&
            trade.postedBy.subscription?.status === SUBSCRIPTION_STATUS.ACTIVE && (
              <>
                <img src={PremiumIcon} alt="premium" className="h-6 w-6" />
                Premium Account
              </>
            )}
          <Rating value={trade.postedBy.rating} cancel={false} readOnly />
        </span>
        {trade.postedBy._id !== user?._id && (
          <button
            className="rounded-md bg-primary px-6 py-1 text-white"
            onClick={handleChatClick}
          >
            Chat
          </button>
        )}
      </div>
    </div>
  );
};

export default TradeListItem;
