import { Trade } from '@/types';
import React from 'react';
import Button from '../ui/Button';

interface TradeProps {
  trades: Trade[];
  editable?: boolean;
}

const Trades: React.FC<TradeProps> = ({ trades, editable = false }) => {
  return (
    <>
      {trades.length > 0 ? (
        <div>
          {trades.map((trade) => (
            <div
              key={trade.id}
              className="border-border flex w-full flex-1 items-center justify-between border-b pb-1 pt-4"
            >
              <div className="flex w-full flex-col items-start">
                <div className="flex w-full items-start justify-between">
                  <div className="mb-1 flex">
                    <span className="bg-primary inline-flex h-6 w-6 rounded-full text-white">
                      $
                    </span>
                    <div className="ml-1 flex flex-col *:leading-none">
                      <span className="text-xs font-semibold uppercase">
                        {trade.title}
                      </span>
                      <span className="text-accent text-[10px] font-light lowercase">
                        {trade.posted_at}
                      </span>
                    </div>
                  </div>
                  <p className="text-accent items-start text-xs">{trade.views} views</p>
                </div>
                <span className="text-sm font-semibold leading-none">{trade.rate}</span>
                <div className="flex w-full items-end justify-between">
                  <p className="border-primary border-l-2 pl-1 text-xs">
                    {trade.payment_mode}
                  </p>
                  {editable && (
                    <Button
                      className="rounded-xs w-20 items-end py-1 text-xs"
                      onClick={() => {}}
                    >
                      Edit
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center">
          <img src="./assets/no-trade.svg" alt="No trade" className="h-40 w-40" />
          <p className="mt-4 text-sm">No trades yet</p>
        </div>
      )}
      <Button className="mt-20 w-full rounded-sm lg:py-3" onClick={() => {}}>
        Create Trade
      </Button>
    </>
  );
};

export default Trades;
