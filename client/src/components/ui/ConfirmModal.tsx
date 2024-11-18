import Button from '@/components/ui/Button';
import React, { useState, useEffect, useCallback } from 'react';

interface ConfirmModalProps {
  title: string;
  isOpen: boolean;
  onClose: () => void;
  onConfirm?: () => void;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  title,
  isOpen,
  onClose,
  onConfirm,
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleTransitionEnd = useCallback(() => {
    if (!isOpen) {
      setIsVisible(false);
    }
  }, [isOpen]);

  const handleBackdropClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget) {
        onClose();
      }
    },
    [onClose]
  );

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 transition-opacity duration-300 ${
        isOpen ? 'opacity-100' : 'opacity-0'
      }`}
      onClick={handleBackdropClick}
      onTransitionEnd={handleTransitionEnd}
      aria-modal="true"
      role="dialog"
    >
      <div
        className={`relative w-full max-w-md transform rounded-lg bg-secondary p-4 shadow-xl transition-all duration-300 max-sm:w-10/12 sm:p-6 ${
          isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
      >
        <h2 className="my-5 text-center font-medium max-sm:text-sm">{title}</h2>
        <div className="flex-between mb-5 gap-[10%]">
          <Button onClick={onConfirm} className="w-full max-sm:p-2 sm:mt-5">
            Yes
          </Button>
          <Button
            variant="secondary"
            onClick={onClose}
            className="w-full max-sm:p-1.5 sm:mt-5"
          >
            No
          </Button>
        </div>
      </div>
    </div>
  );
};
