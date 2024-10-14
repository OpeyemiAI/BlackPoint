import { EditIcon } from '@/assets/svg';
import { EditProfileModal } from '@/components/main/profile/EditProfileModal';
import ProfileWrapper from '@/components/main/profile/ProfileWrapper';
import { useAuth } from '@/context/useAuth';
import { User } from '@/types';

import React, { useState } from 'react';

type FieldType = 'name' | 'phone' | 'email';

interface ProfileDetailsProps {
  onBack: () => void;
}

const ProfileDetails: React.FC<ProfileDetailsProps> = ({ onBack }) => {
  const { user } = useAuth();

  const [editField, setEditField] = useState<FieldType | null>(null);
  const [editValue, setEditValue] = useState<{ [key: string]: string }>({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
  });
  const [userData, setUserData] = useState<User>(user!);

  const openEditModal = (field: FieldType) => {
    if (field === 'name') {
      setEditField(field);
      setEditValue((prev) => ({
        ...prev,
        firstName: userData.firstName || '',
        lastName: userData.lastName || '',
      }));
    } else {
      setEditField(field);
      setEditValue((prev) => ({ ...prev, [field]: userData[field] || '' }));
    }
  };

  const closeEditModal = () => {
    setEditField(null);
    setEditValue({ firstName: '', lastName: '', phone: '', email: '' });
  };

  const handleSave = () => {
    if (editField === 'name') {
      setUserData((prevData) => ({
        ...prevData,
        firstName: editValue.firstName,
        lastName: editValue.lastName,
      }));
    } else if (editField) {
      setUserData((prevData) => ({
        ...prevData,
        [editField]: editValue[editField],
      }));
    }
    closeEditModal();
  };

  return (
    <ProfileWrapper title="Profile Details" onBack={onBack}>
      <div className="flex-between text-[#5D5D5D rounded-lg bg-white px-4 py-3 text-sm leading-tight drop-shadow">
        <div className="flex flex-col">
          <span className="font-medium">Account Name</span>
          <span className="">{userData?.firstName + ' ' + userData?.lastName}</span>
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
          fields={editField === 'name' ? ['firstName', 'lastName'] : [editField]}
          types={{
            ...(editField === 'email' && { email: 'email' }),
            ...(editField === 'phone' && { phone: 'text' }),
            ...(editField === 'name' && {
              firstName: 'text',
              lastName: 'text',
            }),
          }}
        />
      )}
    </ProfileWrapper>
  );
};

export default ProfileDetails;
