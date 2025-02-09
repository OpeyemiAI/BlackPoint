import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import HelpCenter from '@/components/main/profile/HelpCenter';
import { LogoutModal } from '@/components/main/profile/LogoutModal';
import Profile from '@/components/main/profile/Profile';
// import PrivacyPolicy from '@/components/main/profile/PrivacyPolicy';
import PasswordChange from '@/components/main/profile/PasswordChange';
import ProfileDetails from '@/components/main/profile/ProfileDetails';
import UploadPicture from '@/components/main/profile/UploadPicture';

const ProfilePage = () => {
  const { user, setUser } = useAuth();
  const [currentView, setCurrentView] = useState('profile'); // Initialize with default view
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  const handleViewChange = (view: string) => {
    setCurrentView(view);
  };

  const handleProfilePictureUpdate = (newProfilePictureUrl: string) => {
    if (user) {
      setUser({
        ...user,
        profilePicture: newProfilePictureUrl, // Update user state with new picture URL
      });
    }
  };

  return (
    <>
      {isLogoutModalOpen && (
        <LogoutModal
          isOpen={isLogoutModalOpen}
          onClose={() => setIsLogoutModalOpen(false)}
        />
      )}

      {currentView === 'profile' && (
        <Profile user={user!} onViewChange={handleViewChange} />
      )}

      {currentView === 'upload-picture' && (
        <UploadPicture
          onBack={() => handleViewChange('profile')}
          onProfilePictureUpdate={handleProfilePictureUpdate}
        />
      )}

      {currentView === 'profile-details' && (
        <ProfileDetails onBack={() => handleViewChange('profile')} />
      )}

      {currentView === 'password-change' && (
        <PasswordChange onBack={() => handleViewChange('profile')} />
      )}

      {currentView === 'help' && (
        <HelpCenter onBack={() => handleViewChange('profile')} />
      )}

      {/* {currentView === 'legal' && (
        <PrivacyPolicy onBack={() => handleViewChange('profile')} />
      )} */}
    </>
  );
};

export default ProfilePage;
