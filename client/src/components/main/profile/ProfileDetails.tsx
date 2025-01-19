import React, { useRef, useState } from 'react';
import { EditIcon } from '@/assets/svg';
import { EditProfileModal } from '@/components/main/profile/EditProfileModal';
import ProfileWrapper from '@/components/main/profile/ProfileWrapper';
import { useAuth } from '@/hooks/useAuth';
import { deleteUser, updateUserInfo } from '@/api/user';
import Button from '@/components/ui/Button';
import { confirmPopup, ConfirmPopup } from 'primereact/confirmpopup';
import { useNavigate } from 'react-router-dom';
import { Toast } from 'primereact/toast';

type FieldType = 'name' | 'phoneNumber' | 'email';

interface ProfileDetailsProps {
  onBack: () => void;
}

const ProfileDetails: React.FC<ProfileDetailsProps> = ({ onBack }) => {
  const { user, setUser } = useAuth();
  const toast = useRef<Toast>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [editField, setEditField] = useState<FieldType | null>(null);
  const [editValue, setEditValue] = useState<{ [key: string]: string }>({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
  });
  const navigate = useNavigate();

  const onSubmitClick = async () => {
    setLoading(true);
    try {
      await deleteUser(user?._id as string);
      setUser(null);
      navigate('/login', {
        replace: true,
      });
    } catch (err) {
      return toast.current?.show({
        severity: 'error',
        summary: 'An error occurred',
        detail: (err as Error).message || 'Something went wrong',
      });
    } finally {
      setLoading(false);
    }
  };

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

      // Display success toast message using PrimeReact Toast
      toast.current?.show({
        severity: 'success',
        summary: 'Profile Updated',
        detail: 'Your profile was updated successfully.',
      });
    } catch (error) {
      // Display error toast message using PrimeReact Toast
      toast.current?.show({
        severity: 'error',
        summary: 'Error',
        detail: (error as Error).message || 'Failed to update profile',
      });
    } finally {
      setLoading(false);
      closeEditModal();
    }
  };
  return (
    <ProfileWrapper title="Profile Details" onBack={onBack}>
      <Toast ref={toast} />
      <ConfirmPopup />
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

      <div>
        <Button
          variant="primary"
          className="w-full border-red-900 bg-red-600 transition-all duration-300 hover:bg-red-800"
          onClick={(e) =>
            confirmPopup({
              target: e.currentTarget,
              message: `Are you sure you want to delete your account?`,
              icon: 'pi pi-info-circle',
              defaultFocus: 'reject',
              acceptClassName: 'bg-red-500 text-white',
              accept: async () => await onSubmitClick(),
            })
          }
        >
          Delete Account
        </Button>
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
