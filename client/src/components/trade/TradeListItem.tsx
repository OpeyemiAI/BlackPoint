import React, { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import DiamondIcon from '@/assets/svg/diamond.svg';
import { StarIcon } from '@/assets/svg';
import { SUBSCRIPTION_STATUS, SUBSCRIPTION_TYPE, Trade } from '@/types';
import { useAuth } from '@/hooks/useAuth';
import { useChat } from '@/hooks/useChat';
import { getConversationWithUser } from '@/api/messages';
import { ProfileModal } from '../ui/ProfileModal';
import { logInteraction } from '@/api/trade';
import { RestrictionModal } from '../ui/RestrictionModal';

interface TradeListItemProps {
  trade: Trade;
}

const TradeListItem: React.FC<TradeListItemProps> = ({ trade }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { openChat } = useChat();
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isRestrictionModalOpen, setIsRestrictionModalOpen] = useState(false);
  // const [isLiked, setIsLiked] = useState(false);
  const isUserRestricted = user?.status === 'restricted';

  const handleChatClick = async () => {
    if (isUserRestricted) {
      setIsRestrictionModalOpen(true);
      return;
    }
    if (user && trade.postedBy?._id) {
      const response = await getConversationWithUser(trade.postedBy._id);
      openChat(trade.postedBy, response);
      navigate('/chats');
    } else {
      toast('Sign in to continue');
      navigate('/login');
    }
  };

  const adminPage = location.pathname.includes('/admin');
  // const handleTradeEdit = (id: string) => {
  //   navigate(`/trades/${id}`);
  // };

  // const toggleLike = () => {
  //   setIsLiked(!isLiked);
  //   // TODO: Implement like functionality
  // };

  const handleView = (tradeId: string) => {
    if (!adminPage) {
      logInteraction(user!._id, tradeId, 'view');
    }
  };

  const isPremium =
    trade.postedBy.subscription.type === SUBSCRIPTION_TYPE.PAID &&
    trade.postedBy.subscription?.status === SUBSCRIPTION_STATUS.ACTIVE;

  return (
    <div
      className="my-2 flex flex-col overflow-hidden rounded-lg bg-black text-white p-4 shadow-md transition-all duration-300 hover:shadow-lg"
      onClick={() => {
        // console.log(`Trade ${trade._id} clicked`);
        handleView(trade._id);
      }}
    >
      <div className="mb-4 flex w-full items-start justify-between">
        <div className="flex-center">
          <img
            src={trade.postedBy?.profilePicture}
            alt={`${trade.postedBy?.firstName}'s profile picture`}
            className="mr-3 h-10 w-10 cursor-pointer rounded-full object-cover"
            onClick={() => setIsProfileModalOpen(true)}
          />
          <div className="*:leading-none">
            <h3 className="text-s font-medium">
              {trade.postedBy?.firstName + ' ' + trade.postedBy?.lastName}
            </h3>
            <p className="text-xs font-light lowercase text-accent">
              {formatDistanceToNow(new Date(trade.posted_at), { addSuffix: true })}
            </p>
          </div>
        </div>
        {/* <button
          onClick={toggleLike}
          className={`rounded-full p-2 transition-colors duration-300 ${
            isLiked ? 'bg-red-100 text-red-500' : 'text-gray-500'
          }`}
          aria-label={isLiked ? 'Unlike' : 'Like'}
        >
          <HeartIcon
            className={`h-5 w-5 cursor-pointer hover:text-red-500 ${isLiked ? 'fill-current' : ''}`}
          />
        </button> */}
      </div>
      <div className="flex flex-col">
        <div className=' flex-row  flex gap-2'>
          <span className=" text-red-400">Sell ({trade.currencysell})</span>
          <span>VS</span>
        <span className=" text-green-400">Buy ({trade.currencybuy})</span></div>
        {/* {' - '} */}
        <span className="font-medium ">
          Limit: <span className=' text-purple-500'> {trade.trade_currency} {trade.minRate} - {trade.trade_currency}{' '}
          {trade.maxRate}</span>
        </span>

        <span className="font-medium">Rate: <span className=' text-purple-500'>{trade.title}</span></span>

        <span> Bank: ({trade.paymentMode}) Vs ({trade.paymentFrom})</span>

      </div>
      <p className="my-2 line-clamp-5 break-words text-gray-500 max-md:text-sm">
        {trade.description}
      </p>
      <div className="flex-between mt-auto w-full">
        <div className="flex-center mt-auto gap-1 text-xs md:text-sm">
          {isPremium ? (
            <span className="inline-flex items-center">
              {/* <DiamondIcon className="h-6 w-6" /> */}
              <img src={DiamondIcon} alt="premium" className="h-6 w-6 object-contain" />
              Premium User
            </span>
          ) : (
            'Free Account'
          )}
          <span>
            {[...Array(5)].map((_, index) => (
              <StarIcon
                key={index}
                className={`inline-flex h-4 w-4 ${
                  index < Math.round(trade.postedBy.rating)
                    ? 'fill-current text-[#daa520]'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </span>
        </div>
        {!adminPage && trade.postedBy._id !== user?._id && (
          <button
            className="rounded-md bg-primary px-4 py-1 text-white"
            onClick={handleChatClick}
          >
            Chat
          </button>
        )}
      </div>
      {isProfileModalOpen && (
        <ProfileModal
          isOpen={isProfileModalOpen}
          onClose={() => setIsProfileModalOpen(false)}
          userData={trade.postedBy}
        />
      )}
      {isRestrictionModalOpen && (
        <RestrictionModal
          isOpen={isRestrictionModalOpen}
          onClose={() => setIsRestrictionModalOpen(false)}
        />
      )}
    </div>
  );
};

export default TradeListItem;
