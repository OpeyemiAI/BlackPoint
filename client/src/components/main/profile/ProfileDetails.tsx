import React, { useState } from 'react';
import { EditIcon } from '@/assets/svg';
import { EditProfileModal } from '@/components/main/profile/EditProfileModal';
import ProfileWrapper from '@/components/main/profile/ProfileWrapper';
import { useAuth } from '@/context/useAuth';
import { toast } from 'react-toastify';
import { updateUserInfo } from '@/api/user';

type FieldType = 'name' | 'phoneNumber' | 'email';

interface ProfileDetailsProps {
  onBack: () => void;
}

const ProfileDetails: React.FC<ProfileDetailsProps> = ({ onBack }) => {
  const { user, setUser } = useAuth();
  const [loading, setLoading] = useState<boolean>(false);

  const [editField, setEditField] = useState<FieldType | null>(null);
  const [editValue, setEditValue] = useState<{ [key: string]: string }>({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
  });

  const openEditModal = (field: FieldType) => {
    if (field === 'name') {
      setEditField(field);
      setEditValue((prev) => ({
        ...prev,
        firstName: user?.firstName || '',
        lastName: user?.lastName || '',
      }));
    } else {
      setEditField(field);
      setEditValue((prev) => ({ ...prev, [field]: user![field] || '' }));
    }
  };

  const closeEditModal = () => {
    setEditField(null);
    setEditValue({ firstName: '', lastName: '', phoneNumber: '', email: '' });
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      let updatedData: { [key: string]: string } = {};
      if (editField === 'name') {
        updatedData = {
          firstName: editValue.firstName,
          lastName: editValue.lastName,
        };
      } else if (editField === 'email') {
        updatedData = { email: editValue.email };
      } else if (editField === 'phoneNumber') {
        updatedData = { phoneNumber: editValue.phoneNumber };
      }
      const updatedUser = await updateUserInfo(updatedData);

      setUser(updatedUser);
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error(`${error}` || 'Failed to update profile');
    } finally {
      setLoading(false);
      closeEditModal();
    }
  };

  return (
    <ProfileWrapper title="Profile Details" onBack={onBack}>
      <div className="flex-between text-[#5D5D5D rounded-lg bg-white px-4 py-3 text-sm leading-tight drop-shadow">
        <div className="flex flex-col">
          <span className="font-medium">Account Name</span>
          <span className="">{user?.firstName + ' ' + user?.lastName}</span>
        </div>
        <button onClick={() => openEditModal('name')}>
          <EditIcon className="h-5 w-5" />
        </button>
      </div>
      <div className="flex-between text-[#5D5D5D rounded-lg bg-white px-4 py-3 text-sm leading-tight drop-shadow">
        <div className="flex flex-col">
          <span className="font-medium">Phone Number</span>
          <span className="">{user?.phoneNumber}</span>
        </div>
        <button onClick={() => openEditModal('phoneNumber')}>
          <EditIcon className="h-5 w-5" />
        </button>
      </div>
      <div className="flex-between text-[#5D5D5D rounded-lg bg-white px-4 py-3 text-sm leading-tight drop-shadow">
        <div className="flex flex-col">
          <span className="font-medium">Email address</span>
          <span className="">{user?.email}</span>
        </div>
        <button onClick={() => openEditModal('email')}>
          <EditIcon className="h-5 w-5" />
        </button>
      </div>
      {editField && (
        <EditProfileModal
          isOpen={!!editField}
          loading={loading}
          onClose={closeEditModal}
          onSave={handleSave}
          editValue={editValue}
          setEditValue={setEditValue}
          fields={editField === 'name' ? ['firstName', 'lastName'] : [editField]}
          types={{
            ...(editField === 'email' && { email: 'email' }),
            ...(editField === 'phoneNumber' && { phoneNumber: 'text' }),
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
