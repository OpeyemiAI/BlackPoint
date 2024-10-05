import { ArrowRight } from '@/assets/svg';
import React from 'react';

interface ProfileItemProps {
  icon: React.ElementType;
  text: string;
  onClick?: () => void;
  href?: string;
}

const ProfileItem: React.FC<ProfileItemProps> = ({ icon: Icon, text, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="flex-between w-full border-b bg-white px-4 py-3 transition-colors duration-200 hover:bg-gray-200 md:px-6 md:py-4"
    >
      <div className="flex items-center space-x-3">
        <Icon className="h-6 w-6 md:w-7 lg:h-7" />
        <span className="text-sm lg:text-base">{text}</span>
      </div>
      <ArrowRight className="h-5 w-5 text-gray-400" />
    </button>
  );
};

export default ProfileItem;
