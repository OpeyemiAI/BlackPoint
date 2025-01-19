import { Trade } from '@/types';
import React, { useEffect, useState } from 'react';
import Button from '../ui/Button';
import { useNavigate } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
// import { DeleteIcon } from '@/assets/svg';
import { DeleteTradeById } from '@/api/trade';
import { toast } from 'react-toastify';
import { ConfirmModal } from '../ui/ConfirmModal';
import { RestrictionModal } from '../ui/RestrictionModal';
import { useAuth } from '@/hooks/useAuth';

interface TradeProps {
  trades: Trade[];
  editable?: boolean;
}

const Trades: React.FC<TradeProps> = ({ trades, editable = false }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [tradeList, setTradeList] = useState<Trade[]>(trades);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [isRestrictionModalOpen, setIsRestrictionModalOpen] = useState(false);

  const isUserRestricted = user?.status === 'restricted';

  const handleEditTrade = (id: string) => {
    if (isUserRestricted) {
      setIsRestrictionModalOpen(true);
      return;
    }
    navigate(`/trades/${id}`);
  };

  const handleCreateTrade = () => {
    if (isUserRestricted) {
      setIsRestrictionModalOpen(true);
      return;
    }
    navigate('/trades');
  };

  const handleDeleteTrade = async (id: string) => {
    if (isUserRestricted) {
      setIsRestrictionModalOpen(true);
      return;
    }
    try {
      await DeleteTradeById(id);
      toast.success('Trade deleted successfully');
      setTradeList(tradeList.filter((trade) => trade._id !== id));
      setConfirmModalOpen(false);
    } catch (error) {
      console.log(error);
      toast.error('Failed to delete trade');
    }
  };

  useEffect(() => {
    setTradeList(trades);
  }, [trades]);

  return (
    <>
      {tradeList.length > 0 ? (
        <div className="flex flex-1 flex-col">
          {tradeList.map((trade) => (
            <div
              key={trade._id}
              className="flex w-full items-center justify-between border-b border-border pb-1 pt-4"
            >
              <div className="flex w-full flex-col items-start">
                <div className="flex w-full items-start justify-between">
                  <div className="mb-1 flex">
                    <span className="inline-flex h-6 w-6 rounded-full bg-primary text-white">
                      $
                    </span>
                    <div className="ml-1 flex flex-col *:leading-none">
                      <span className="text-xs font-semibold uppercase">
                        {trade.title}
                      </span>
                      <span className="text-[10px] font-light lowercase text-accent">
                        {formatDistanceToNow(new Date(trade.posted_at), {
                          addSuffix: true,
                        })}
                      </span>
                    </div>
                  </div>
                  <p className="items-start text-xs text-accent">{trade.views} views</p>
                </div>
                <span className="text-sm font-semibold leading-none">
                  {trade.minRate} - {trade.maxRate}
                </span>
                <div className="flex w-full items-end justify-between">
                  <p className="truncate border-l-2 border-primary pl-1 text-xs">
                    {Array.isArray(trade.paymentMode)
                      ? trade.paymentMode?.join(', ')
                      : trade.paymentMode}
                  </p>

                  {/* <Button
                    className="rounded-xs flex-center 1 ml-auto gap-1 border-transparent bg-red-500 py-[7px] text-xs leading-none hover:bg-red-500/80"
                    onClick={() => setConfirmModalOpen(true)}
                  >
                    <DeleteIcon className="text-white" /> Delete
                  </Button> */}
                  {editable && (
                    <Button
                      className="rounded-xs ml-2 w-16 py-[7px] text-xs leading-none"
                      onClick={() => handleEditTrade(trade._id)}
                    >
                      Edit
                    </Button>
                  )}
                </div>
                {/* <div className='flex'>
                </div> */}
              </div>
              {confirmModalOpen && (
                <ConfirmModal
                  title="Are you sure you want to delete this trade?"
                  isOpen={confirmModalOpen}
                  onClose={() => setConfirmModalOpen(false)}
                  onConfirm={() => handleDeleteTrade(trade._id)}
                />
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="flex h-full flex-1 flex-col items-center justify-center">
          <img src="./assets/no-trade.svg" alt="No trade" className="mt-16 h-40 w-40" />
          <p className="mt-4 text-sm">No trades yet</p>
        </div>
      )}
      <Button className="mt-auto w-full rounded-sm lg:py-3" onClick={handleCreateTrade}>
        Create Trade
      </Button>
      {isRestrictionModalOpen && (
        <RestrictionModal
          isOpen={isRestrictionModalOpen}
          onClose={() => setIsRestrictionModalOpen(false)}
        />
      )}
    </>
  );
};

export default Trades;
