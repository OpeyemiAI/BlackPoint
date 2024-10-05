import { ArrowLeft } from '@/assets/svg';
import Button from '@/components/ui/Button';
import React from 'react';
import { useNavigate } from 'react-router-dom';

interface ProfileItemsProps {
  title: string;
  children: React.ReactNode;
  onBack?: () => void;
}

const ProfileWrapper: React.FC<ProfileItemsProps> = ({ title, children, onBack }) => {
  const navigate = useNavigate();
  return (
    <div className="inner-container space-y-3">
      <div className="flex items-center">
        <Button
          variant="secondary"
          className="group mr-2 border-none pl-0 hover:bg-transparent"
          onClick={
            onBack ||
            (() => {
              navigate(-1);
            })
          }
        >
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <h4 className="font-semibold">{title}</h4>
      </div>
      <>{children}</>
    </div>
  );
};

export default ProfileWrapper;
