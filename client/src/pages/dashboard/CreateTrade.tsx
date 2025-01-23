import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
// import { MultiSelect } from 'primereact/multiselect';
import { toast } from 'react-toastify';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Label from '@/components/ui/Label';
import { SelectModal } from '@/components/ui/SelectModal';
import { SubscriptionModal } from '@/components/ui/SubscriptionModal';
import {
  getTradeById,
  publishDraftTrade,
  publishTrade,
  saveTrade,
  updateTrade,
} from '@/api/trade';
// import { getBanks } from '@/api/user';
// import { Chips } from 'primereact/chips';
import { getCurrencies } from '@/api/currency';
import { RestrictionModal } from '@/components/ui/RestrictionModal';
import { useAuth } from '@/hooks/useAuth';

// interface Bank {
//   _id: string;
//   name: string;
//   code: string;
// }

interface Trade {
  title: string;
  currencysell: string;
  currencybuy: string;
  minRate: string;
  maxRate: string;
  trade_currency: string;
  paymentMode: string;
  paymentFrom: string;
  description: string;
}

const CreateTrade = () => {
  const { user } = useAuth();
  // const [banks, setBanks] = useState<Bank[]>([]);
  const [isSellModalOpen, setIsSellModalOpen] = useState(false);
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  const [isRestrictionModalOpen, setIsRestrictionModalOpen] = useState(false);
  const emptyTrade = {
    title: '',
    currencysell: '',
    currencybuy: '',
    minRate: '',
    maxRate: '',
    paymentMode: '',
    paymentFrom: '',
    trade_currency: '',
    description: '',
  };
  const navigate = useNavigate();
  const [trade, setTrade] = useState<Trade>(emptyTrade);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [currencies, setCurrencies] = useState<{ active: boolean; name: string }[]>([]);

  const { tradeId } = useParams();

  const isUserRestricted = user?.status === 'restricted';

  useEffect(() => {
    if (tradeId) {
      const fetchTrade = async () => {
        const fetchedTrade = await getTradeById(tradeId);
        if (fetchedTrade) {
          const {
            title,
            currencysell,
            currencybuy,
            minRate,
            maxRate,
            paymentMode,
            trade_currency,
            description,
            paymentFrom,
          } = fetchedTrade;
          setTrade({
            title,
            currencysell,
            currencybuy,
            minRate,
            maxRate,
            paymentFrom,
            trade_currency,
            paymentMode,
            description,
          });
        }
      };
      fetchTrade();
    }

    const currencies = async () => {
      const response = await getCurrencies();
      setCurrencies(response.currencies);
    };

    currencies();
  }, [tradeId]);

  // useEffect(() => {
  //   const fetchBanks = async () => {
  //     const data = await getBanks();
  //     setBanks(data);
  //   };
  //   fetchBanks();
  // }, []);

  const handleSelect = (type: 'sell' | 'buy', option: string) => {
    setTrade((prev) => {
      if (type === 'sell' && option === prev.currencybuy) {
        toast.error('Currency to sell cannot be the same as currency to buy');
        return prev;
      }
      if (type === 'buy' && option === prev.currencysell) {
        toast.error('Currency to buy cannot be the same as currency to sell');
        return prev;
      }
      return { ...prev, [type === 'sell' ? 'currencysell' : 'currencybuy']: option };
    });
  
    if (type === 'sell') {
      setIsSellModalOpen(false);
    } else {
      setIsBuyModalOpen(false);
    }
  };
  
  

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setTrade((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (isUserRestricted) {
      setIsRestrictionModalOpen(true);
      return;
    }
    if (
      !trade.title ||
      !trade.currencysell ||
      !trade.currencybuy ||
      !trade.minRate ||
      !trade.maxRate ||
      !trade.paymentMode ||
      !trade.description
    ) {
      setError('Please fill in all fields');
      return false;
    }

    setError('');
    return true;
  };

  const resetForm = () => {
    setTrade(emptyTrade);
    setError('');
  };

  const handleSave = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (validateForm()) {
        if (tradeId) {
          await updateTrade(tradeId, { ...trade, status: 'draft' });
        } else {
          await saveTrade(trade);
        }
        toast.success('Trade saved as draft');
        resetForm();

        setTimeout(() => {
          navigate('/dashboard');
        }, 1000);
      }
    } catch (error) {
      toast.error(`${error}` || 'Failed to save trade');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (validateForm()) {
        if (tradeId) {
          await publishDraftTrade(tradeId, trade);
        } else {
          await publishTrade(trade);
        }
        toast.success('Trade created successfully');
        resetForm();

        setTimeout(() => {
          navigate('/home');
        }, 1000);
      }
    } catch (error) {
      toast.error(`${error}` || 'Failed to create trade');
    } finally {
      setLoading(false);
    }
  };

  console.log(trade);

  return (
    <div className="inner-container overflow-y-auto">
      <h3 className="mb-2 text-lg font-semibold">{tradeId ? 'Edit' : 'Create'} Trade</h3>
      <form className="lg:mt-8">
        <div className="flex flex-col space-y-4">
        

        <Label id="currencysell" text="Sell">
  <div
    onClick={() => setIsSellModalOpen(true)}
    className={`${trade.currencysell ? '' : 'text-accent'} cursor-pointer rounded-md border px-4 py-3`}
  >
    {trade.currencysell || 'Select Currency'}
  </div>
  <SelectModal
    isOpen={isSellModalOpen}
    onClose={() => setIsSellModalOpen(false)}
    onSelect={(option) => handleSelect('sell', option)}
    options={currencies
      .filter((currencysell) => currencysell.active)
      .map((currencysell) => currencysell.name)}
    title="Select Currency"
  />
</Label>

<Label id="currencybuy" text="Buy">
  <div
    onClick={() => setIsBuyModalOpen(true)}
    className={`${trade.currencybuy ? '' : 'text-accent'} cursor-pointer rounded-md border px-4 py-3`}
  >
    {trade.currencybuy || 'Select Currency'}
  </div>
  <SelectModal
    isOpen={isBuyModalOpen}
    onClose={() => setIsBuyModalOpen(false)}
    onSelect={(option) => handleSelect('buy', option)}
    options={currencies
      .filter((currencybuy) => currencybuy.active)
      .map((currencybuy) => currencybuy.name)}
    title="Select Currency"
  />
</Label>


          <Label id="trade_currency" text="Trade Mark" htmlFor="trade_currency">
            <Input
              id="trade_currency"
              name="trade_currency"
              type="text"
              placeholder="Enter the trade mark of the currency you are selling. eg AUD"
              maxLength={3}
              value={trade.trade_currency}
              onChange={handleInputChange}
            />
          </Label>

          <Label id="limit" text="Enter the Limit (Min - Max)" htmlFor="limit"></Label>
          <div className="flex-center gap-[5%]">
            <Input
              id="minRate"
              name="minRate"
              min={0}
              type="number"
              placeholder={`${trade.trade_currency.toUpperCase()} 1500/$`}
              value={trade.minRate}
              onChange={handleInputChange}
              className="w-full"
            />

            <Input
              id="maxRate"
              name="maxRate"
              type="number"
              placeholder={`${trade.trade_currency.toUpperCase()} 1600/$`}
              value={trade.maxRate}
              onChange={handleInputChange}
            />
          </div>

          <Label id="title" text="Rate" htmlFor="title">
            <Input
              id="title"
              name="title"
              type="text"
              placeholder="Enter what rate you are selling  eg 1usd = 1800 NGN"
              value={trade.title}
              onChange={handleInputChange}
            />
          </Label>

          <div className="flex-center gap-[5%]">
            <div className="w-full">
              <Label id="paymentFrom" text="Payment From" htmlFor="paymentFrom">
                <Input
                  id="paymentFrom"
                  name="Payment From"
                  type="text"
                  placeholder="Financial institute to receive payment"
                  value={trade.paymentFrom}
                  onChange={(e) =>
                    setTrade((prev) => ({
                      ...prev,
                      paymentFrom: e.target.value as string,
                    }))
                  }
                />
              </Label>
            </div>

            <div className="w-full">
              <Label id="paymentMode" text="Payment To" htmlFor="paymentMode">
                {' '}
                {/* <Chips
                  value={trade.paymentMode}
                  className="flex w-full flex-row items-center gap-6 overflow-hidden rounded-md border bg-inherit px-4 py-1 outline-primary focus-within:border-primary"
                  onChange={(e) =>
                    setTrade((prev) => ({ ...prev, paymentMode: e.value as string[] }))
                  }
                  placeholder="e.g FirstBank"
                  separator=","
                /> */}
                <Input
                  id="paymentMode"
                  name="Payment Mode"
                  type="text"
                  placeholder="Financial institute to send payment"
                  value={trade.paymentMode}
                  onChange={(e) =>
                    setTrade((prev) => ({
                      ...prev,
                      paymentMode: e.target.value,
                    }))
                  }
                />
              </Label>
            </div>
          </div>
          <Label id="description" text="Description" htmlFor="description">
            <textarea
              id="description"
              name="description"
              rows={6}
              placeholder="Add description"
              value={trade.description}
              onChange={handleInputChange}
              className="w-full rounded-md border bg-inherit px-4 py-2 focus:outline-primary focus:ring-primary"
            />
          </Label>

          {error && (
            <p className="text-sm text-red-500" role="alert">
              {error}
            </p>
          )}

          <div className="flex-center gap-[10%]">
            <Button
              type="button"
              className="w-full text-primary"
              variant="secondary"
              onClick={handleSave}
              loading={loading}
            >
              Save as draft
            </Button>
            <Button
              type="submit"
              className="w-full rounded-[4px]"
              onClick={handleSubmit}
              loading={loading}
            >
              Post Trade
            </Button>
          </div>
        </div>
      </form>

      {isSubscriptionModalOpen && (
        <SubscriptionModal
          title="Subscription"
          isOpen={isSubscriptionModalOpen}
          onClose={() => setIsSubscriptionModalOpen(false)}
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

export default CreateTrade;
