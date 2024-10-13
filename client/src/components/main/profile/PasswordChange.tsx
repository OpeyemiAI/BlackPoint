import React, { useState } from 'react';
import { EditProfileModal } from '@/components/main/profile/EditProfileModal';
import ProfileWrapper from '@/components/main/profile/ProfileWrapper';

interface PasswordChangeProps {
  onBack: () => void;
}

const PasswordChange: React.FC<PasswordChangeProps> = ({ onBack }) => {
  const [passwords, setPasswords] = useState<{ [key: string]: string }>({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // const handleInputChange = (field: keyof PasswordFields, value: string) => {
  //   setPasswords((prev) => ({ ...prev, [field]: value }));
  // };

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setPasswords({
      oldPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
    setError(null);
  };

  const handleSave = () => {
    // Basic validation
    if (passwords.newPassword !== passwords.confirmPassword) {
      setError('New password and confirm password do not match.');
      return;
    }

    console.log('Saving password change:', passwords);

    // Call your API or service to handle password change
    // For example:
    // await changePassword(passwords.oldPassword, passwords.newPassword);

    // Reset state after saving
    closeModal();
  };

  return (
    <ProfileWrapper title="Change Password" onBack={onBack}>
      <div className="flex-between rounded-lg bg-white px-4 py-3 text-sm leading-tight text-[#5D5D5D] drop-shadow">
        <div className="flex flex-col">
          <span className="font-medium">Change Password</span>
        </div>
        <button onClick={openModal}>
          <span className="h-5 w-5 text-blue-500">Edit</span>
        </button>
      </div>

      {isModalOpen && (
        <EditProfileModal
          isOpen={isModalOpen}
          onClose={closeModal}
          onSave={handleSave}
          editValue={passwords}
          setEditValue={setPasswords}
          fields={['oldPassword', 'newPassword', 'confirmPassword']}
          types={{
            oldPassword: 'password',
            newPassword: 'password',
            confirmPassword: 'password',
          }}
        />
      )}
      {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
    </ProfileWrapper>
  );
};

export default PasswordChange;
