import Button from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';

interface EditModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EditModal: React.FC<EditModalProps> = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="" titleCenter>
      <div className="flex-between gap-[10%]">
        <Button variant="secondary" onClick={onClose} className="w-full sm:mt-5">
          No
        </Button>
        <Button onClick={() => {}} className="w-full sm:mt-5">
          Yes
        </Button>
      </div>
    </Modal>
  );
};
