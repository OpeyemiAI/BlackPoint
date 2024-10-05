import {
  HelpIcon,
  LockIcon,
  LegalIcon,
  ProfileIcon,
  SignOutIcon,
  AddIcon,
} from '@/assets/svg';
import { LogoutModal } from '@/components/main/profile/LogoutModal';
import ProfileItem from '@/components/main/profile/ProfileItem';
import { useAuth } from '@/context/AuthContext';
import { useState } from 'react';

const ProfilePage = () => {
  const { user } = useAuth();
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<File | null>(null); // File state
  const [previewImage, setPreviewImage] = useState<string | null>(null); // Image preview state

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      setPreviewImage(URL.createObjectURL(file)); // Set preview image
    }
  };

  const handleUpload = async () => {
    if (selectedImage) {
      try {
        // API call to upload and update the user's profile picture
        setSelectedImage(null);
        setPreviewImage(null);
      } catch (error) {
        console.error('Error uploading profile picture:', error);
      }
    }
  };

  return (
    <>
      <div className="mt-4 flex flex-1 flex-col items-center">
        <div className="relative">
          <img
            src={previewImage || user?.profilePicture}
            alt="profile image"
            className="h-44 w-44 rounded-full border object-cover lg:h-60 lg:w-60"
          />
          <button
            className="absolute bottom-5 right-5 rounded-md bg-primary p-1 text-white shadow-lg transition-colors duration-200"
            aria-label="Edit profile picture"
          >
            <label className="cursor-pointer">
              <input
                type="file"
                className="hidden"
                onChange={handleImageChange}
                accept="image/*" // Accept image files only
              />
              <AddIcon className="h-5 w-5" />
            </label>
          </button>
        </div>
        <h5 className="mt-4 text-xl font-semibold md:text-2xl">{user?.name}</h5>
        <span className="text-sm md:text-base">{user?.email}</span>
      </div>
      <>
        <h2 className="mt-2 pl-4 text-lg font-medium md:pl-8">Personal</h2>
        <ProfileItem icon={ProfileIcon} text="Profile Details" href="/profile-details" />
        <ProfileItem icon={LockIcon} text="Password" href="/profile" />
      </>
      <>
        <h2 className="mt-3 pl-4 text-lg font-medium md:pl-8">Help and Support</h2>
        <ProfileItem icon={HelpIcon} text="Help Center" href="/help" />
        <ProfileItem icon={LegalIcon} text="Legal" href="/privacy" />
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

export default ProfilePage;
