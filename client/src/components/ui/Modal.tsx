import React, { useState, useEffect, useCallback, useRef } from 'react';
import { XIcon } from '@/assets/svg';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  titleCenter?: boolean;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  titleCenter = false,
  children,
  footer,
  className,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const modalContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      document.body.style.overflow = 'hidden';
      // console.log({ focus: modalContentRef });
      if (modalContentRef.current) {
        // console.log({ focus: modalContentRef.current.focus() });
        modalContentRef.current.focus();
      }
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
      className={`fixed inset-0 z-50 flex items-end justify-center bg-black bg-opacity-50 transition-opacity duration-300 sm:items-center ${
        isOpen ? 'opacity-100' : 'opacity-0'
      }`}
      onClick={handleBackdropClick}
      onTransitionEnd={handleTransitionEnd}
      aria-modal="true"
      role="dialog"
    >
      <div
        ref={modalContentRef}
        tabIndex={-1}
        className={`relative w-full transform rounded-t-xl bg-secondary p-6 shadow-xl transition-all duration-300 max-sm:min-h-[40vh] sm:max-w-md sm:rounded-xl ${
          isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        } ${className}`}
      >
        <h2 className={`mb-5 ${titleCenter ? 'text-center' : 'text-left'} font-medium`}>
          {title}
        </h2>
        <button
          onClick={onClose}
          className="absolute right-3 top-3 rounded-full p-1 hover:bg-gray-100 hover:text-red-600"
          aria-label="Close modal"
        >
          <XIcon className="h-6 w-6 rounded-full bg-white" />
        </button>
        <div className="mb-6 sm:p-1">{children}</div>
        {footer && <div className="mt-6">{footer}</div>}
      </div>
    </div>
  );
};
