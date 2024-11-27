import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
// import { MultiSelect } from 'primereact/multiselect';
import { toast } from 'react-toastify';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Label from '@/components/ui/Label';
import { SelectModal } from '@/components/ui/SelectModal';
import { RestrictionModal } from '@/components/ui/RestrictionModal';
import {
  getTradeById,
  publishDraftTrade,
  publishTrade,
  saveTrade,
  updateTrade,
} from '@/api/trade';
// import { getBanks } from '@/api/user';
import { Chips } from 'primereact/chips';

// interface Bank {
//   _id: string;
//   name: string;
//   code: string;
// }

interface Trade {
  title: string;
  currency: string;
  minRate: string;
  maxRate: string;
  paymentMode: string[];
  paymentFrom: string;
  description: string;
}

const CreateTrade = () => {
  // const [banks, setBanks] = useState<Bank[]>([]);
  const [isSelectModalOpen, setIsSelectModalOpen] = useState(false);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  const emptyTrade = {
    title: '',
    currency: '',
    minRate: '',
    maxRate: '',
    paymentMode: [],
    paymentFrom: '',
    description: '',
  };
  const Navigate = useNavigate();
  const [trade, setTrade] = useState<Trade>(emptyTrade);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { tradeId } = useParams();

  useEffect(() => {
    if (tradeId) {
      const fetchTrade = async () => {
        const fetchedTrade = await getTradeById(tradeId);
        if (fetchedTrade) {
          const {
            title,
            currency,
            minRate,
            maxRate,
            paymentMode,
            description,
            paymentFrom,
          } = fetchedTrade;
          setTrade({
            title,
            currency,
            minRate,
            maxRate,
            paymentFrom,
            paymentMode,
            description,
          });
        }
      };
      fetchTrade();
    }
  }, [tradeId]);

  // useEffect(() => {
  //   const fetchBanks = async () => {
  //     const data = await getBanks();
  //     setBanks(data);
  //   };
  //   fetchBanks();
  // }, []);

  const handleSelect = (option: string) => {
    setTrade((prev) => ({ ...prev, currency: option }));
    setIsSelectModalOpen(false);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setTrade((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (
      !trade.title ||
      !trade.currency ||
      !trade.minRate ||
      !trade.maxRate ||
      trade.paymentMode.length === 0 ||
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
          await updateTrade(tradeId, trade);
        } else {
          await saveTrade(trade);
        }
        toast.success('Trade saved as draft');
        resetForm();

        setTimeout(() => {
          Navigate('/dashboard');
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
          Navigate('/home');
        }, 1000);
      }
    } catch (error) {
      toast.error(`${error}` || 'Failed to create trade');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="inner-container overflow-y-auto">
      <h3 className="mb-2 text-lg font-semibold">{tradeId ? 'Edit' : 'Create'} Trade</h3>
      <form className="lg:mt-8">
        <div className="flex flex-col space-y-4">
          <Label id="title" text="Title" htmlFor="title">
            <Input
              id="title"
              name="title"
              type="text"
              placeholder="Cheap Naira/US Dollar Trade"
              value={trade.title}
              onChange={handleInputChange}
            />
          </Label>

          <Label id="currency" text="Currency">
            <div
              onClick={() => setIsSelectModalOpen(true)}
              className={`${trade.currency ? '' : 'text-accent'} cursor-pointer rounded-md border px-4 py-3`}
            >
              {trade.currency || 'Select Currency'}
            </div>
            <SelectModal
              isOpen={isSelectModalOpen}
              onClose={() => setIsSelectModalOpen(false)}
              onSelect={handleSelect}
              options={['USD/NGN', 'EUR/NGN', 'GBP/NGN', 'AUD/NGN']}
              title="Select Currency"
            />
          </Label>

          <Label id="rate" text="Rate (Min - Max)" htmlFor="rate"></Label>
          <div className="flex-center gap-[5%]">
            <Input
              id="minRate"
              name="minRate"
              min={0}
              type="number"
              placeholder="NGN 1500/$"
              value={trade.minRate}
              onChange={handleInputChange}
              className="w-full"
            />

            <Input
              id="maxRate"
              name="maxRate"
              type="number"
              placeholder="NGN 1600/$"
              value={trade.maxRate}
              onChange={handleInputChange}
            />
          </div>

          <div className="flex-center gap-[5%]">
            <div className="w-full">
              <Label id="paymentFrom" text="Payment From" htmlFor="paymentFrom">
                <Input
                  id="paymentFrom"
                  name="Payment From"
                  type="text"
                  placeholder="What bank will you be utilizing?"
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
              <Label id="paymentMode" text="Payment Mode" htmlFor="paymentMode">
                {/* <MultiSelect
              value={trade.paymentMode}
              onChange={(e) => setTrade((prev) => ({ ...prev, paymentMode: e.value }))}
              options={banks.map((bank) => bank.name)}
              // optionLabel="name"
              display="chip"
              filter
              placeholder="Select Banks"
              maxSelectedLabels={3}
              className="md:w-20rem w-full rounded-md border bg-inherit"
            /> */}

                <Chips
                  value={trade.paymentMode}
                  onChange={(e) =>
                    setTrade((prev) => ({ ...prev, paymentMode: e.value as string[] }))
                  }
                  separator=","
                />
                {/* <Input
                  id="paymentMode"
                  name="Payment To"
                  type="text"
                  placeholder="Banks that you can send to."
                  value={trade.paymentMode}
                  onChange={(e) =>
                    setTrade((prev) => ({
                      ...prev,
                      paymentMode: e.target.value as string,
                    }))
                  }
                /> */}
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
        <RestrictionModal
          isOpen={isSubscriptionModalOpen}
          onClose={() => setIsSubscriptionModalOpen(false)}
        />
      )}
    </div>
  );
};

export default CreateTrade;
