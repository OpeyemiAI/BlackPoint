import { useState } from 'react';
import PaystackPop from '@paystack/inline-js';
import { payForSubscription } from '@/api/subscription';
import { CheckIcon } from '@/assets/svg';
import Button from '@/components/ui/Button';

const Subscription = () => {
  const [loading, setLoading] = useState(false);

  const handleSubscription = async () => {
    setLoading(true);
    try {
      const { access_code } = await payForSubscription({ plan: 'Basic' });
      // console.log('The server response is ', response);

      const popup = new PaystackPop();
      popup.resumeTransaction(access_code);

      // Assuming the response contains a payment URL or confirmation
      // if (response.data.success) {
      //   // Handle redirection to payment or confirmation page
      //   window.location.href = response.data.paymentUrl;
      // } else {
      //   alert('Failed to subscribe, please try again.');
      // }
    } catch (error) {
      console.error('Subscription error:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-center flex-1">
      <div className="max-w-sm rounded-lg border-white bg-background p-3 drop-shadow-md">
        <div className="my-2 h-full w-full space-y-4 rounded-lg bg-white p-4 text-[#323232]">
          <div className="mb-4">
            <h4 className="text-sm font-semibold">Monthly plan</h4>
            <p className="text-lg font-bold">NGN 30,000</p>
          </div>
          <Button
            className="w-full text-sm text-white"
            onClick={handleSubscription}
            loading={loading}
          >
            Get Started With Monthly Plan
          </Button>
          <div className="flex-start gap-2 text-sm font-medium">
            <CheckIcon className="h-6 w-6" />
            <span className="font-sans">User Profile Management</span>
          </div>
          <div className="flex-start gap-2 text-sm font-medium">
            <CheckIcon className="h-6 w-6" />
            <span className="font-sans">Dashboard for tracking Views and engagment</span>
          </div>
          <div className="flex-start gap-2 text-sm font-medium">
            <CheckIcon className="h-6 w-6" />
            <span className="font-sans">Unlimited Ad posting</span>
          </div>
          <div className="flex-start gap-2 text-sm font-medium">
            <CheckIcon className="h-6 w-6" />
            <span className="font-sans">Verification Badge</span>
          </div>
          <div className="flex-start gap-2 text-sm font-medium">
            <CheckIcon className="h-6 w-6" />
            <span className="font-sans">Transaction history and records</span>
          </div>
          <div className="flex-start gap-2 text-sm font-medium">
            <CheckIcon className="h-6 w-6" />
            <span className="font-sans">Encryption for sensitive data</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subscription;
