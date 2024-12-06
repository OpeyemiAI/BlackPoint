import Button from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';
import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

interface LogoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LogoutModal: React.FC<LogoutModalProps> = ({ isOpen, onClose }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();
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

  const handleLogout = () => {
    logout();
    setTimeout(() => {
      navigate('/login');
    }, 1000);
  };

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
        <h2 className="my-5 text-center font-medium max-sm:text-sm">
          Are you sure you want to log out
        </h2>
        <div className="flex-between mb-5 gap-[10%]">
          <Button
            variant="secondary"
            onClick={onClose}
            className="w-full max-sm:p-1.5 sm:mt-5"
          >
            No
          </Button>
          <Button onClick={handleLogout} className="w-full max-sm:p-2 sm:mt-5">
            Yes
          </Button>
        </div>
      </div>
    </div>
  );
};
