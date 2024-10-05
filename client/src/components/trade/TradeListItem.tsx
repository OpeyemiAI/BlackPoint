<<<<<<< HEAD
import { Rating } from 'primereact/rating';
import React from 'react';
import { HeartIcon } from '@/assets/svg';
import { Trade } from '@/types';
=======
import { HeartIcon } from '@/assets/svg';
import { user as userData } from '@/data';
import { Trade } from '@/types';
import React from 'react';
>>>>>>> 5d409fca35cdca872fec4e7e353a575eccd841e1

interface TradeListItemProps {
  trade: Trade;
}

const TradeListItem: React.FC<TradeListItemProps> = ({ trade }) => {
  return (
    <div className="flex w-full flex-col items-start border-b-2 border-border pb-1 pt-4">
      <div className="flex w-full items-start justify-between">
        <div className="flex-center mb-1">
          <img
            src={trade.postedBy?.profilePicture}
            alt="profile"
            className="h-10 w-10 rounded-full object-cover"
          />
          <div className="ml-1 flex flex-col *:leading-none">
            <span className="text-s font-medium">{trade.postedBy.name}</span>
            <span className="text-xs font-light lowercase text-accent">
              {trade.posted_at}
            </span>
          </div>
        </div>
        <HeartIcon className="h-6 w-6 cursor-pointer hover:text-red-500" />
      </div>
      <span className="font-medium">{trade.currency}</span>
      <p className="my-2 text-sm text-gray-500">{trade.description}</p>
      <span className="flex-center gap-1 text-sm text-gray-500">
        {trade.postedBy.subscription?.active && (
          <>
            <img src="./assets/diamond.svg" alt="premium" className="h-6 w-6" />
            Premium Account
          </>
        )}
        <Rating value={trade.postedBy.rating} cancel={false} readOnly />
      </span>
    </div>
  );
};

export default TradeListItem;
