import { HeartIcon } from '@/assets/svg';
import { user as userData } from '@/data';
import { Trade } from '@/types';
import React from 'react';

interface TradeListItemProps {
  trade: Trade;
}

const user = userData;

const TradeListItem: React.FC<TradeListItemProps> = ({ trade }) => {
  return (
    <div className="flex w-full flex-col items-start border-b-2 border-border pb-1 pt-4">
      <div className="flex w-full items-start justify-between">
        <div className="flex-center mb-1">
          <img
            src={user.profilePicture}
            alt="profile"
            className="h-10 w-10 rounded-full object-cover"
          />
          <div className="ml-1 flex flex-col *:leading-none">
            <span className="text-s font-medium">{user.name}</span>
            <span className="text-xs font-light lowercase text-accent">
              {trade.posted_at}
            </span>
          </div>
        </div>
        <HeartIcon className="h-6 w-6 cursor-pointer" />
      </div>
      <span className="font-medium">{trade.currency}</span>
      <p className="my-2 text-sm text-gray-500">{trade.description}</p>
      <div className="flex-center">
        <span className="flex-center gap-1 text-sm text-gray-500">
          <img src="./assets/diamond.svg" alt="premium" className="h-6 w-6" />
          Premium Account
        </span>
        {/*Create Star Component for rating that can be used on hover and click */}
      </div>
    </div>
  );
};

export default TradeListItem;
