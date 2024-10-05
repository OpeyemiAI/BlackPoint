import Button from '@/components/ui/Button';
import { useState } from 'react';
import ProfileWrapper from './ProfileWrapper';

interface UploadPictureProps {
  onCancelClick?: () => void;
  onBack: () => void;
}

const UploadPicture: React.FC<UploadPictureProps> = ({ onCancelClick, onBack }) => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
    }
  };

  const handleUpload = async () => {
    if (selectedImage) {
      try {
        // API call to upload and update the user's profile picture
        // setSelectedImage(null);
      } catch (error) {
        console.error('Error uploading profile picture:', error);
      }
    }
  };

  return (
    <ProfileWrapper onBack={onBack} title="">
      <div className="inner-container flex-center flex-col space-y-3">
        <div className="relative">
          {selectedImage ? (
            <img
              src={URL.createObjectURL(selectedImage)}
              alt="Preview"
              className="h-44 w-44 rounded-full border object-cover lg:h-60 lg:w-60"
            />
          ) : (
            <div className="flex h-44 w-44 items-center justify-center rounded-full bg-gray-300 lg:h-60 lg:w-60">
              <span>No Image</span>
            </div>
          )}
        </div>

        <Button className="w-full text-sm text-white">
          <label htmlFor="image-upload" className="cursor-pointer border border-red-600">
            <input
              id="image-upload"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />
            Select from device
          </label>
        </Button>
        <Button className="w-full text-sm text-white">Take a photo</Button>
      </div>
    </ProfileWrapper>
  );
};

export default UploadPicture;
