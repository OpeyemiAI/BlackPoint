import { useNavigate } from 'react-router-dom';
import Button from './Button';
import { Modal } from './Modal';

interface RestrictionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RestrictionModal: React.FC<RestrictionModalProps> = ({
  isOpen,
  onClose,
}) => {
  const navigate = useNavigate();

  const handleContactSupport = () => {
    navigate('/contact');
  };
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Account Restricted">
      <div className="flex-center flex-col">
        <img
          src="./assets/support.svg"
          alt="Account restricted"
          className="size-28 sm:size-44"
        />
        <h4 className="mt-3 text-center font-semibold">
          Your account has been restricted
        </h4>
        <p className="mb-4 text-center text-xs text-gray-500 sm:text-sm">
          Your account is restricted and currently undergoing investigation, contact the
          support for more information
        </p>
        <Button onClick={handleContactSupport} className="w-full sm:mt-5">
          Contact Support
        </Button>
      </div>
    </Modal>
  );
};
