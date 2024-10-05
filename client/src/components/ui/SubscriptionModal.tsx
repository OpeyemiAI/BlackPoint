<<<<<<< HEAD
import { useNavigate } from 'react-router-dom';
=======
>>>>>>> 5d409fca35cdca872fec4e7e353a575eccd841e1
import Button from './Button';
import { Modal } from './Modal';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
}

export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({
  isOpen,
  onClose,
  title = 'Ad Declined',
}) => {
  const navigate = useNavigate();
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <div className="flex-center flex-col">
        <img
          src="./assets/payment.svg"
          alt="Subscription expired"
          className="size-28 sm:size-36"
        />
        <h4 className="mt-3 font-semibold">Your free trial has ended</h4>
        <p className="mb-4 text-center text-xs text-gray-500 sm:text-sm">
          Free plan is limited to 3 trade ad per account. Subscribe now to enjoy unlimited
          trade ad posting
        </p>
        <Button onClick={() => navigate('/subscription')} className="w-full sm:mt-5">
          Subscribe Now
        </Button>
      </div>
    </Modal>
  );
};
