import Button from '@/components/ui/Button';
import LocationIcon from '@/assets/svg/location.svg';
import UserIcon from '@/assets/svg/user.svg';
import EyeIcon from '@/assets/svg/eye-opened.svg';
import { Dialog } from 'primereact/dialog';
import { Dispatch, RefObject, SetStateAction, useRef, useState } from 'react';
import { Rating } from 'primereact/rating';

import 'primereact/resources/themes/lara-light-indigo/theme.css'; // or any other theme you prefer
import 'primereact/resources/primereact.min.css';
import { User } from '@/types';
import {
  ArrowLeft,
  ChatIcon,
  InsightIcon,
  StarChatIcon,
  StarIcon,
  TodoIcon,
} from '@/assets/svg';
import Loader from '@/pages/Loader';
import { createReport } from '@/api/report';
import { Toast } from 'primereact/toast';
import FileUpload from './FileUpload';

const Review = () =>
  //   {
  //   setDialog,
  //   toast,
  // }: {
  //   setDialog: Dispatch<SetStateAction<DialogProps>>;
  //   toast: RefObject<Toast>;
  // }
  {
    const [value, setValue] = useState<number>(0);

    return (
      <div className="w-full">
        <div>
          <h3 className="font-medium">Rate this user</h3>
          <Rating
            value={value}
            cancel={false}
            onChange={(e) => setValue(Number(e.value))}
          />
        </div>
        <div className="mt-2">
          <h3 className="font-medium">Enter Review</h3>
          <textarea
            className="w-full rounded-md border-2 border-accent-foreground px-2 py-3 text-sm outline-none placeholder:font-medium"
            rows={8}
            placeholder="Add review"
          ></textarea>
        </div>

        <Button className="mt-6 w-full">Post Review</Button>
      </div>
    );
  };

const Report = ({
  setDialog,
  toast,
}: {
  setDialog: Dispatch<SetStateAction<DialogProps>>;
  toast: RefObject<Toast>;
}) => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  const submitReport = async () => {
    setLoading(true); // Start loading

    try {
      if (!description) throw new Error('Description must be provided.');
      if (!selectedImage) throw new Error('Please select an image to upload.');

      toast.current?.show({
        severity: 'info',
        summary: 'Loading...',
        detail: 'Reporting user...',
      });

      const formData = new FormData();
      formData.append('proof', selectedImage);
      formData.append('description', description);

      await createReport(formData);
      setTimeout(() => {
        setDialog({
          visible: false,
          mode: undefined,
        });
      }, 500);

      return toast.current?.show({
        severity: 'success',
        summary: 'Success',
        detail: 'Successfully reported user.',
      });
    } catch (error) {
      setError(String(error));
      toast.current?.show({
        severity: 'error',
        summary: 'Error',
        detail: (error as Error).message,
      });
      console.error('Error submitting report:', error);
    } finally {
      setLoading(false); // End loading
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
    }
  };
  return (
    <div className="mb-16 h-full">
      <div>
        <h3 className="font-medium">Enter Report</h3>
        <textarea
          className="w-full rounded-md border-2 border-accent-foreground px-2 py-3 text-sm outline-none placeholder:font-medium"
          rows={8}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add note"
        ></textarea>
      </div>

      <FileUpload handleImageChange={handleImageChange} />
      {/* <div className="mt-3 grid w-full place-items-center rounded-md border-2 border-accent-foreground py-8 text-accent">
        <img src={UploadIcon} className="h-6 w-6" />
        <p className="font-medium">Upload proof here</p>
        <input
          id="image-upload"
          type="file"
          accept="image/*"
          className="w-full"
          onChange={handleImageChange}
        />
      </div> */}

      <Button disabled={loading} onClick={submitReport} className="mt-6 w-full">
        Send Report
      </Button>
    </div>
  );
};

const UserInfo = ({ closeView, userData }: UserInfoProps) => {
  const [dialog, setDialog] = useState<DialogProps>({ visible: false, mode: undefined });
  const toast = useRef<Toast>(null);

  const startDate = new Date(userData.createdAt);
  const currentDate = new Date();

  const yearsDifference = currentDate.getFullYear() - startDate.getFullYear();
  const monthsDifference = currentDate.getMonth() - startDate.getMonth();

  // Total months = (years * 12) + months
  const totalMonths = yearsDifference * 12 + monthsDifference;

  return (
    <aside className="h-screen flex-1 overflow-y-auto border-l px-4 pb-24">
      <Toast ref={toast} />

      <header className="flex flex-row gap-1 py-4">
        <ArrowLeft className="h-6 cursor-pointer" onClick={closeView} />
        <span className="font-semibold">Chats</span>
      </header>
      <section className="mt-12 grid place-items-center">
        <img
          src={userData.profilePicture}
          draggable={false}
          className="h-36 w-36 rounded-full object-cover"
          alt="User's profile picture"
        />
        <h4 className="font-medium text-primary-foreground">{`${userData.firstName} ${userData.lastName}`}</h4>
        <h5 className="text-xs font-medium text-accent">{userData.email}</h5>
        <div>
          <StarIcon className="mr-1 inline size-4" />
          {/* <img className="mr-1 inline" src={StarIcon} /> */}
          <h6 className="inline text-xs font-semibold text-accent">
            {userData.rating}(7,302 Reviews)
          </h6>
        </div>
      </section>

      <section className="my-8 flex flex-row justify-between sm:px-8">
        <div className="flex flex-col items-center gap-6">
          <TodoIcon className="h-12 w-12 text-primary" />
          <div className="grid place-items-center">
            <p className="text-xs font-semibold">743+</p>
            <p className="text-xs font-medium text-accent">Ads</p>
          </div>
        </div>
        <div className="flex flex-col items-center gap-6">
          <InsightIcon className="h-12 w-12 text-primary" />
          <div className="grid place-items-center">
            <p className="text-xs font-semibold">{totalMonths}+</p>
            <p className="text-xs font-medium text-accent">Member since</p>
          </div>
        </div>
        <div className="flex flex-col items-center gap-6">
          <StarChatIcon className="h-12 w-12 text-primary" />
          <div className="grid place-items-center">
            <p className="text-xs font-medium">{userData.rating}</p>
            <p className="text-xs font-medium text-accent">Ratings</p>
          </div>
        </div>
        <div className="flex flex-col items-center gap-6">
          <span className="rounded-full bg-[#E5DCFD] p-3">
            <ChatIcon className="h-6 w-6 text-primary" />
          </span>
          <div className="grid place-items-center">
            <p className="text-xs font-semibold">5302</p>
            <p className="text-xs font-medium text-accent">Reviews</p>
          </div>
        </div>
      </section>

      <section className="mb-8 flex flex-col gap-6 px-8">
        <div className="flex flex-row items-center gap-1">
          <img className="h-6 w-6" src={LocationIcon} alt="" />
          <div>
            <h6 className="text-xs text-accent-foreground">From</h6>
            <p className="text-sm font-medium text-accent">Nigeria (07:54PM)</p>
          </div>
        </div>

        <div className="flex flex-row items-center gap-1">
          <img className="h-6 w-6" src={UserIcon} alt="" />
          <div>
            <h6 className="text-xs text-accent-foreground">Member since</h6>
            <p className="text-sm font-medium text-accent">
              {new Date(userData.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
              })}
            </p>
          </div>
        </div>

        <div className="flex flex-row items-center gap-1">
          <img className="h-6 w-6" src={EyeIcon} alt="" />
          <div>
            <h6 className="text-xs text-accent-foreground">Last seen</h6>
            <p className="text-sm font-medium text-accent">Online</p>
          </div>
        </div>
      </section>

      <section className="mx-4 rounded-md bg-white p-4">
        <h4 className="mb-3 text-sm font-medium text-primary-foreground">Safety tips</h4>
        <ul className="list-inside list-disc">
          <li className="text-xs text-accent marker:text-primary">
            Do not share personal or sensitive information with anyone
          </li>
          <li className="text-xs text-accent marker:text-primary">
            Be sure to negotiate the exchange rate very well
          </li>
          <li className="text-xs text-accent marker:text-primary">
            Always check for vendor ratings before dealing with them
          </li>
          <li className="text-xs text-accent marker:text-primary">
            Report any shady behavior immediately
          </li>
        </ul>
      </section>

      <section className="mt-8 flex flex-row justify-center gap-8 px-4">
        <Button
          variant="secondary"
          onClick={() => {
            setDialog({
              visible: true,
              mode: 'REPORT',
            });
          }}
          className="w-full border-2 text-primary"
        >
          Report
        </Button>
        <Button
          className="w-full"
          onClick={() => {
            setDialog({
              visible: true,
              mode: 'REVIEW',
            });
          }}
          variant="primary"
        >
          Review
        </Button>
      </section>

      <Dialog
        header={dialog.mode === 'REVIEW' ? 'Post Review' : 'Report'}
        visible={dialog.visible}
        style={{ width: '50vw' }}
        dismissableMask
        draggable={false}
        resizable={false}
        onHide={() => {
          if (!dialog.visible) return;
          setDialog((prev) => ({ ...prev, visible: false }));
        }}
      >
        {dialog.mode === 'REVIEW' && <Review />}
        {dialog.mode === 'REPORT' && <Report toast={toast} setDialog={setDialog} />}
      </Dialog>
    </aside>
  );
};

export default UserInfo;

interface DialogProps {
  visible: boolean;
  mode?: 'REPORT' | 'REVIEW';
}

interface UserInfoProps {
  closeView: () => void;
  userData: User;
}
