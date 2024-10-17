import { useParams } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Label from '@/components/ui/Label';
import { SelectModal } from '@/components/ui/SelectModal';
import { RestrictionModal } from '@/components/ui/RestrictionModal';
import { getTradeById, publishDraftTrade, publishTrade, saveTrade } from '@/api/trade';
import { toast } from 'react-toastify';

const CreateTrade = () => {
  const [isSelectModalOpen, setIsSelectModalOpen] = useState(false);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  const [currency, setCurrency] = useState('');
  const [title, setTitle] = useState('');
  const [rate, setRate] = useState('');
  const [paymentMode, setPaymentMode] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { tradeId } = useParams();

  useEffect(() => {
    if (tradeId) {
      const fetchTrade = async () => {
        console.log('Fetching trade with id:', tradeId);
        const trade = await getTradeById(tradeId);
        console.log('The trade', trade);
        if (trade) {
          setTitle(trade.title);
          setCurrency(trade.currency);
          setRate(trade.rate);
          setPaymentMode(trade.paymentMode);
          setDescription(trade.description);
        }
      };
      fetchTrade();
    }
  }, [tradeId]);

  const handleSelect = (option: string) => {
    setCurrency(option);
    setIsSelectModalOpen(false);
  };

  const validateForm = () => {
    if (!title || !currency || !rate || !paymentMode || !description) {
      setError('Please fill in all fields');
      return false;
    }
    setError('');
    return true;
  };

  const resetForm = () => {
    setTitle('');
    setCurrency('');
    setRate('');
    setPaymentMode('');
    setDescription('');
    setError('');
  };

  const handleSave = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (validateForm()) {
        await saveTrade({
          title,
          currency,
          rate,
          paymentMode,
          description,
        });
        toast.success('Trade saved as draft');
        resetForm();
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
          console.log('Form submitted', {
            tradeId,
            title,
            currency,
            rate,
            paymentMode,
            description,
          });
          await publishDraftTrade(tradeId, {
            title,
            currency,
            rate,
            paymentMode,
            description,
          });
        } else {
          await publishTrade({
            title,
            currency,
            rate,
            paymentMode,
            description,
          });
        }
        toast.success('Trade created successfully');
        resetForm();
      }
    } catch (error) {
      toast.error(`${error}` || 'Failed to create trade');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="inner-container overflow-y-auto">
      <form className="lg:mt-8">
        <div className="flex flex-col space-y-4">
          <Label id="title" text="Title" htmlFor="title">
            <Input
              id="title"
              type="text"
              placeholder="Cheap Naira/US Dollar Trade"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </Label>

          <Label id="currency" text="Currency">
            <div
              onClick={() => setIsSelectModalOpen(true)}
              className={`${currency ? '' : 'text-accent'} cursor-pointer rounded-md border px-4 py-3`}
            >
              {currency || 'Select Currency'}
            </div>
            <SelectModal
              isOpen={isSelectModalOpen}
              onClose={() => setIsSelectModalOpen(false)}
              onSelect={handleSelect}
              options={['USD/NGN', 'EUR/NGN', 'GBP/NGN', 'AUD/NGN']}
              title="Select Currency"
            />
          </Label>

          <Label id="rate" text="Rate" htmlFor="rate">
            <Input
              id="rate"
              type="text"
              placeholder="NGN 1600/$"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
            />
          </Label>

          <Label id="paymentMode" text="Payment Mode" htmlFor="paymentMode">
            <Input
              id="paymentMode"
              type="text"
              placeholder="Bank Transfer"
              value={paymentMode}
              onChange={(e) => setPaymentMode(e.target.value)}
            />
          </Label>
          <Label id="description" text="Description" htmlFor="description">
            <textarea
              id="description"
              rows={6}
              placeholder="Add description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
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
              Create Trade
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
