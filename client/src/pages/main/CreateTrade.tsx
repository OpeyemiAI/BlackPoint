import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Label from '@/components/ui/Label';
import { SelectModal } from '@/components/ui/SelectModal';
import React, { useState } from 'react';

const CreateTrade = () => {
  const [isSelectModalOpen, setIsSelectModalOpen] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('');
  const [rate, setRate] = useState('');
  const [paymentMode, setPaymentMode] = useState('');
  const [caption, setCaption] = useState('');

  const handleSelect = (option: string) => {
    console.log('Selected option:', option);
    setSelectedCurrency(option);
    setIsSelectModalOpen(false);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form submitted', { selectedCurrency, rate, paymentMode, caption });
  };

  return (
    <div className="inner-container overflow-y-auto">
      <form onSubmit={handleSubmit} className="lg:mt-8">
        <div className="flex flex-col space-y-4">
          <Label id="currency" text="Currency" htmlFor="currency">
            <div
              onClick={() => setIsSelectModalOpen(true)}
              className={`${selectedCurrency ? '' : 'text-muted-foreground'} cursor-pointer rounded-md border px-4 py-2`}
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
              type="text"
              placeholder="NGN 1600/$"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              className="w-full"
            />
          </Label>

          <Label id="paymentMode" text="Payment Mode" htmlFor="paymentMode">
            <Input
              type="number"
              placeholder="Bank Transfer"
              value={paymentMode}
              onChange={(e) => setPaymentMode(e.target.value)}
              className="w-full"
            />
          </Label>
          <Label id="caption" text="Caption" htmlFor="caption">
            <textarea
              rows={6}
              placeholder="Add caption"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="w-full rounded-md border bg-inherit px-4 py-2 focus:outline-primary focus:ring-primary"
            />
          </Label>
          <Button type="submit" className="rounded-[4px]">
            Create Trade
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CreateTrade;
