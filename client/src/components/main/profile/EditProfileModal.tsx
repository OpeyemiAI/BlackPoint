import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';

interface EditProfileModalProps {
  title?: string;
  isOpen: boolean;
  editValue: { [key: string]: string };
  setEditValue: React.Dispatch<React.SetStateAction<{ [key: string]: string }>>;
  fields: string[];
  onClose: () => void;
  onSave: () => void;
  loading?: boolean;
  types?: { [key: string]: 'text' | 'email' | 'password' };
}

export const EditProfileModal: React.FC<EditProfileModalProps> = ({
  title = '',
  isOpen,
  editValue,
  fields,
  setEditValue,
  onClose,
  loading,
  onSave,
  types = {},
}) => {
  const handleInputChange = (field: string, value: string) => {
    setEditValue((prev: { [key: string]: string }) => ({ ...prev, [field]: value }));
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} titleCenter>
      <div className="my-8 space-y-3">
        {fields.map((field) => (
          <div key={field} className="relative">
            <Input
              id={field}
              type={types[field] || 'text'}
              value={editValue[field]}
              onChange={(e) => handleInputChange(field, e.target.value)}
              className="peer w-full rounded-md bg-inherit pt-2 focus:outline-none"
            />
            <label
              className={`absolute left-4 top-1 transform text-xs uppercase text-accent`}
              htmlFor={field}
            >
              {field}
            </label>
          </div>
        ))}
      </div>
      <div className="flex-between mt-5 gap-[10%]">
        <Button
          variant="secondary"
          onClick={onClose}
          loading={loading}
          className="w-full"
        >
          Cancel
        </Button>
        <Button onClick={onSave} className="w-full" loading={loading}>
          Save
        </Button>
      </div>
    </Modal>
  );
};
