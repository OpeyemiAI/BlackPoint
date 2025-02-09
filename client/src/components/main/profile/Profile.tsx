import React, { useState } from 'react';
import ProfileItem from './ProfileItem';
import {
  AddIcon,
  HelpIcon,
  // LegalIcon,
  LockIcon,
  ProfileIcon,
  SignOutIcon,
} from '@/assets/svg';
import { LogoutModal } from './LogoutModal';
import { User } from '@/types';

interface ProfileProps {
  user: User;
  onViewChange: (view: string) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onViewChange }) => {
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  return (
    <>
      <div className="mt-4 flex flex-1 flex-col items-center">
        <div className="relative">
          <img
            src={user?.profilePicture}
            alt="profile image"
            className="h-44 w-44 rounded-full border object-cover lg:h-60 lg:w-60"
          />
          <button
            className="absolute bottom-2 right-5 rounded-md bg-primary p-1 text-white shadow-lg transition-colors duration-200 lg:right-9"
            onClick={() => onViewChange('upload-picture')}
            aria-label="Edit profile picture"
          >
            <AddIcon className="h-5 w-5" />
          </button>
        </div>
        <h5 className="mt-4 text-xl font-semibold md:text-2xl">
          {user?.firstName + ' ' + user?.lastName}
        </h5>
        <span className="text-sm md:text-base">{user?.email}</span>
      </div>
      <>
        <h2 className="mt-2 pl-4 text-lg font-medium md:pl-8">Personal</h2>
        <ProfileItem
          icon={ProfileIcon}
          text="Profile Details"
          onClick={() => onViewChange('profile-details')}
        />
        <ProfileItem
          icon={LockIcon}
          text="Password"
          onClick={() => onViewChange('password-change')}
        />
      </>
      <>
        <h2 className="mt-3 pl-4 text-lg font-medium md:pl-8">Help and Support</h2>
        <ProfileItem
          icon={HelpIcon}
          text="Help Center"
          onClick={() => onViewChange('help')}
        />
        {/* <ProfileItem
          icon={LegalIcon}
          text="Legal"
          onClick={() => onViewChange('legal')}
        /> */}
      </>
      <>
        <h2 className="mt-3 pl-4 text-lg font-medium md:pl-8">Account</h2>
        <ProfileItem
          icon={SignOutIcon}
          text="Sign Out"
          onClick={() => {
            setIsLogoutModalOpen(true);
          }}
        />
      </>
      {isLogoutModalOpen && (
        <LogoutModal
          isOpen={isLogoutModalOpen}
          onClose={() => setIsLogoutModalOpen(false)}
        />
      )}
    </>
  );
};

export default Profile;
