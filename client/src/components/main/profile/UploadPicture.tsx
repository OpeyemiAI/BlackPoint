import Button from '@/components/ui/Button';
import { useEffect, useRef, useState } from 'react';
import ProfileWrapper from './ProfileWrapper';
import { uploadProfilePicture } from '@/api/user';
import { toast } from 'react-toastify';

interface UploadPictureProps {
  onCancelClick?: () => void;
  onBack: () => void;
  onProfilePictureUpdate: (newProfilePictureUrl: string) => void;
}

const UploadPicture: React.FC<UploadPictureProps> = ({
  onBack,
  onProfilePictureUpdate,
}) => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [cameraMode, setCameraMode] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Cleanup: Stop the video stream if the user navigates away or after the photo is taken
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
    }
  };

  const handleUpload = async () => {
    setLoading(true);
    if (selectedImage) {
      try {
        const updatedUser = await uploadProfilePicture(selectedImage);
        toast.success('Profile picture uploaded successfully');
        setSelectedImage(null);

        if (updatedUser.profilePicture) {
          onProfilePictureUpdate(updatedUser.profilePicture);
        }

        // Return to the profile page
        onBack();
      } catch {
        // toast.error(`${error}` || 'Error uploading profile picture');
        toast.error('Picture size is not supported, please try another picture.');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleTakePhoto = async () => {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      setCameraMode(true);
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play();
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
      }
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        track.stop();
      });
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.src = '';
      videoRef.current.srcObject = null;
    }
  };

  const handleCapturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');

      if (context) {
        canvas.width = videoRef.current.videoWidth;
        canvas.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        canvas.toBlob((blob: any) => {
          if (blob) {
            const file = new File([blob], 'captured-photo.jpg', { type: 'image/jpeg' });
            setSelectedImage(file);
            stopCamera();
            setCameraMode(false);

            if (streamRef.current) {
              streamRef.current.getTracks().forEach((track) => track.stop());
              streamRef.current = null;
            }
          }
        }, 'image/jpeg');
      }
    }
  };

  return (
    <ProfileWrapper onBack={onBack} title="">
      <div className="inner-container flex-center flex-col space-y-3">
        {cameraMode ? (
          <>
            <video ref={videoRef} className="h-44 w-full bg-gray-300" />
            <Button onClick={handleCapturePhoto} className="w-full text-white">
              Capture Photo
            </Button>
          </>
        ) : (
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
        )}

        <Button variant="secondary" className="w-full max-sm:text-sm">
          <label
            htmlFor="image-upload"
            className="flex h-full w-full cursor-pointer items-center justify-center"
          >
            <input
              id="image-upload"
              type="file"
              accept=".jpg, .jpeg, .png"
              className="hidden"
              onChange={handleImageChange}
            />
            Select from device
          </label>
        </Button>
        <Button
          variant="secondary"
          className="w-full max-sm:text-sm"
          onClick={handleTakePhoto}
        >
          Take a photo
        </Button>
      </div>
      {selectedImage && (
        <div className="flex-center inner-container space-x-3">
          <Button className="w-full" onClick={handleUpload} loading={loading}>
            Upload
          </Button>
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => setSelectedImage(null)}
            disabled={loading}
          >
            Cancel
          </Button>
        </div>
      )}
      {cameraMode && <canvas ref={canvasRef} className="hidden" />}
    </ProfileWrapper>
  );
};

export default UploadPicture;
