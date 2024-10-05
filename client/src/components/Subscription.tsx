import { CheckIcon } from '@/assets/svg';
import Button from '@/components/ui/Button';

const Subscription = () => {
  return (
    <div className="flex-center flex-1">
      <div className="max-w-sm rounded-lg border-white bg-background p-3 drop-shadow-md">
        <div className="my-2 h-full w-full space-y-4 rounded-lg bg-white p-4 text-[#323232]">
          <div className="mb-4">
            <h4 className="text-sm font-semibold">Monthly plan</h4>
            <p className="text-lg font-bold">NGN 30,000</p>
          </div>
          <Button className="w-full text-sm text-white">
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
            <span className="font-sans">transaction history and records</span>
          </div>
          <div className="flex-start gap-2 text-sm font-medium">
            <CheckIcon className="h-6 w-6" />
            <span className="font-sans">encryption for sensitive data</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subscription;
