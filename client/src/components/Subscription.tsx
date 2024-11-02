import { useState } from 'react';
import PaystackPop from '@paystack/inline-js';
import { payForSubscription, verifySubscription } from '@/api/subscription';
import { CheckIcon } from '@/assets/svg';
import Button from '@/components/ui/Button';
import { toast } from 'react-toastify';
import { useAuth } from '@/hooks/useAuth';
import { SUBSCRIPTION_STATUS, SUBSCRIPTION_TYPE } from '@/types';
import { useNavigate } from 'react-router-dom';

const Subscription = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [reference, setReference] = useState('');
  const [isTransactionComplete, setIsTransactionComplete] = useState(false);
  const navigate = useNavigate();

  const handleSubscription = async () => {
    setLoading(true);
    try {
      if (!isTransactionComplete) {
        const { access_code, reference } = await payForSubscription({ plan: 'Basic' });
        setReference(reference);

        const popup = new PaystackPop();
        popup.resumeTransaction(access_code);
        setIsTransactionComplete(true);
      } else {
        const { message } = await verifySubscription(reference);
        toast.success(message);
        // Redirects the user after a successful subscription.
        setTimeout(() => {
          navigate('/dashboard', {
            replace: true,
          });
        }, 1000);
      }
      // setReference('');
    } catch (error) {
      console.error('Subscription error:', error);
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
          {user?.subscription.type === SUBSCRIPTION_TYPE.PAID &&
          user.subscription.status === SUBSCRIPTION_STATUS.ACTIVE ? (
            // Display when user is already subscribed
            <div className="text-center">
              <p className="text-sm font-semibold text-green-600">
                You are currently subscribed to the Monthly Plan.
              </p>
              <Button className="w-full text-sm text-white" disabled>
                Subscribed
              </Button>
            </div>
          ) : (
            // Display subscription button when user is not subscribed
            <Button
              className="w-full text-sm text-white"
              onClick={handleSubscription}
              loading={loading}
            >
              {isTransactionComplete ? 'Verify Payment' : 'Get Started With Monthly Plan'}
            </Button>
          )}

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
