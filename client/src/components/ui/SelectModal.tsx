import { SelectIcon } from '@/assets/svg';
import { Modal } from './Modal';
import { useState } from 'react';

interface SelectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (option: string) => void;
  title: string;
  options: string[];
}

export const SelectModal: React.FC<SelectModalProps> = ({
  isOpen,
  onClose,
  onSelect,
  title,
  options,
}) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleSelect = (e: React.MouseEvent<HTMLButtonElement>, option: string) => {
    e.preventDefault();
    setSelectedOption(option);
    onSelect(option);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      className="h-fit max-h-screen overflow-y-auto"
    >
      {options.map((option) => (
        <button
          key={option}
          onClick={(e) => handleSelect(e, option)}
          className="flex w-full items-center justify-between rounded-md border border-transparent p-2 text-sm hover:border-b hover:border-border hover:bg-gray-200"
        >
          {option}
          <SelectIcon
            className={`${selectedOption === option ? 'text-primary' : ''} h-4 w-4 font-bold`}
          />
        </button>
      ))}
    </Modal>
  );
};
