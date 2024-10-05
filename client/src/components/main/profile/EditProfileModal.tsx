import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';

interface EditProfileModalProps {
  title?: string;
  isOpen: boolean;
  editValue: string;
  setEditValue: (value: string) => void;
  field: string;
  onClose: () => void;
  onSave: () => void;
  type?: 'text' | 'email' | 'password';
}

export const EditProfileModal: React.FC<EditProfileModalProps> = ({
  title = '',
  isOpen,
  editValue,
  field,
  setEditValue,
  onClose,
  onSave,
  type = 'text',
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} titleCenter>
      <div className="relative my-8">
        <Input
          id={field}
          type={type}
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          className="peer -ml-4 w-full rounded-md bg-inherit p-2 pt-4 focus:outline-none"
        />
        <label
          className={`absolute left-3 top-1 transform text-xs uppercase text-accent`}
          htmlFor={field}
        >
          {field}
        </label>
      </div>
      <div className="flex-between mt-5 gap-[10%]">
        <Button variant="secondary" onClick={onClose} className="w-full">
          Cancel
        </Button>
        <Button onClick={onSave} className="w-full">
          Save
        </Button>
      </div>
    </Modal>
  );
};
