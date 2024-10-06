import { EditIcon } from '@/assets/svg';
import { EditProfileModal } from '@/components/main/profile/EditProfileModal';
import ProfileWrapper from '@/components/main/profile/ProfileWrapper';
import { useAuth } from '@/context/AuthContext';
import { User } from '@/types';

import React, { useState } from 'react';

type FieldType = 'name' | 'phone' | 'email';

interface ProfileDetailsProps {
  onBack: () => void;
}

const ProfileDetails: React.FC<ProfileDetailsProps> = ({ onBack }) => {
  const { user } = useAuth();

  const [editField, setEditField] = useState<FieldType | null>(null);
  const [editValue, setEditValue] = useState('');
  const [userData, setUserData] = useState<User>(user!);

  const openEditModal = (field: FieldType) => {
    setEditField(field);
    setEditValue(userData[field]);
  };

  const closeEditModal = () => {
    setEditField(null);
    setEditValue('');
  };

  const handleSave = () => {
    if (editField) {
      setUserData((prevData) => ({ ...prevData, [editField]: editValue }));
    }
    closeEditModal();
  };

  return (
    <ProfileWrapper title="Profile Details" onBack={onBack}>
      <div className="flex-between text-[#5D5D5D rounded-lg bg-white px-4 py-3 text-sm leading-tight drop-shadow">
        <div className="flex flex-col">
          <span className="font-medium">Account Name</span>
          <span className="">{userData.name}</span>
        </div>
        <button onClick={() => openEditModal('name')}>
          <EditIcon className="h-5 w-5" />
        </button>
      </div>
      <div className="flex-between text-[#5D5D5D rounded-lg bg-white px-4 py-3 text-sm leading-tight drop-shadow">
        <div className="flex flex-col">
          <span className="font-medium">Phone Number</span>
          <span className="">{userData.phone}</span>
        </div>
        <button onClick={() => openEditModal('phone')}>
          <EditIcon className="h-5 w-5" />
        </button>
      </div>
      <div className="flex-between text-[#5D5D5D rounded-lg bg-white px-4 py-3 text-sm leading-tight drop-shadow">
        <div className="flex flex-col">
          <span className="font-medium">Email address</span>
          <span className="">{userData.email}</span>
        </div>
        <button onClick={() => openEditModal('email')}>
          <EditIcon className="h-5 w-5" />
        </button>
      </div>
      {editField && (
        <EditProfileModal
          isOpen={!!editField}
          onClose={closeEditModal}
          onSave={handleSave}
          editValue={editValue}
          setEditValue={setEditValue}
          field={editField}
        />
      )}
    </ProfileWrapper>
  );
};

export default ProfileDetails;
