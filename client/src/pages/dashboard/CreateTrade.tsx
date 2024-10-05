import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Label from '@/components/ui/Label';
import { SelectModal } from '@/components/ui/SelectModal';
import React, { useState } from 'react';
import { RestrictionModal } from '@/components/ui/RestrictionModal';

const CreateTrade = () => {
  const [isSelectModalOpen, setIsSelectModalOpen] = useState(false);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('');
  const [rate, setRate] = useState('');
  const [paymentMode, setPaymentMode] = useState('');
  const [caption, setCaption] = useState('');

  const handleSelect = (option: string) => {
    setSelectedCurrency(option);
    setIsSelectModalOpen(false);
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form saved', { selectedCurrency, rate, paymentMode, caption });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form submitted', { selectedCurrency, rate, paymentMode, caption });
  };

  return (
    <div className="inner-container overflow-y-auto">
      <form onSubmit={handleSubmit} className="lg:mt-8">
        <div className="flex flex-col space-y-4">
          <Label id="currency" text="Currency">
            <div
              onClick={() => setIsSelectModalOpen(true)}
              className={`${selectedCurrency ? '' : 'text-accent'} cursor-pointer rounded-md border border-accent px-4 py-3`}
            >
              {selectedCurrency || 'Select Currency'}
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
              type="number"
              placeholder="Bank Transfer"
              value={paymentMode}
              onChange={(e) => setPaymentMode(e.target.value)}
            />
          </Label>
          <Label id="caption" text="Caption" htmlFor="caption">
            <textarea
              id="caption"
              rows={6}
              placeholder="Add caption"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="w-full rounded-md border border-accent bg-inherit px-4 py-2 focus:outline-primary focus:ring-primary"
            />
          </Label>
          <div className="flex-center gap-[10%]">
            <Button
              className="w-full text-primary"
              variant="secondary"
              onClick={() => handleSave}
            >
              Save as draft
            </Button>
            <Button
              type="submit"
              className="w-full rounded-[4px]"
              onClick={() => handleSubmit}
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
