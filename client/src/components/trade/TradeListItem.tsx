import { Rating } from 'primereact/rating';
import React from 'react';
import { formatDistanceToNow } from 'date-fns';
import { HeartIcon } from '@/assets/svg';
import { Trade } from '@/types';
import PremiumIcon from '@/assets/svg/diamond.svg';

interface TradeListItemProps {
  trade: Trade;
}

const TradeListItem: React.FC<TradeListItemProps> = ({ trade }) => {
  return (
    <div className="flex w-full flex-col items-start border-b-2 border-border bg-background px-2 pb-1 pt-4">
      <div className="flex w-full items-start justify-between">
        <div className="flex-center mb-1">
          <img
            src={trade.postedBy?.profilePicture}
            alt="profile"
            className="h-10 w-10 rounded-full object-cover"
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
      <span className="flex-center mt-auto gap-1 text-sm text-gray-500">
        {trade.postedBy.subscription?.active && (
          <>
            <img src={PremiumIcon} alt="premium" className="h-6 w-6" />
            Premium Account
          </>
        )}
        <Rating value={trade.postedBy.rating} cancel={false} readOnly />
      </span>
    </div>
  );
};

export default TradeListItem;
