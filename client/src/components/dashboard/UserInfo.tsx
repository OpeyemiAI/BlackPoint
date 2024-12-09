/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from 'react';
import { useEffect } from 'react';
import { Rating } from 'primereact/rating';

import Button from '@/components/ui/Button';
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
  UploadIcon,
  LocationIcon,
  UserIcon,
  EyeOpenIcon,
} from '@/assets/svg';
import { Modal } from '../ui/Modal';
import { toast } from 'react-toastify';
import { reportUser, reviewUser } from '@/api/user';
import { formatDistanceToNow } from 'date-fns';
import { useSocket } from '@/hooks/useSocket';
import { getUser } from '@/api/user';
import { yearsSince } from '@/utils/util';
import { useNavigate } from 'react-router-dom';

interface UserModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  onSave: () => void;
  setValues: React.Dispatch<React.SetStateAction<{ [key: string]: any }>>;
  loading: boolean;
}

interface UserInfoProps {
  closeView: () => void;
  userData: User;
}

const ReviewModal: React.FC<UserModalProps> = ({
  isOpen,
  onClose,
  loading,
  onSave,
  setValues,
}) => {
  const [value, setValue] = useState<number>(0);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={'Post Review'} titleCenter>
      <div>
        <h3 className="font-medium">Rate this user</h3>
        <Rating
          value={value}
          cancel={false}
          onChange={(e) => {
            const rating = Number(e.value);
            setValue(rating);
            setValues((prev) => ({ ...prev, rating }));
          }}
        />
      </div>
      <div className="mt-2">
        <h3 className="font-medium">Enter Review</h3>
        <textarea
          className="w-full rounded-md border border-accent-foreground px-2 py-3 text-sm outline-none"
          rows={8}
          placeholder="Add review"
          onChange={(e) =>
            setValues((prev) => ({ ...prev, description: e.target.value }))
          }
        ></textarea>
      </div>

      <Button className="mt-6 w-full" loading={loading} onClick={onSave}>
        Post Review
      </Button>
    </Modal>
  );
};

const ReportModal: React.FC<UserModalProps> = ({
  isOpen,
  onClose,
  loading,
  onSave,
  setValues,
}) => {
  const [imagePreview, setImagePreview] = useState<string[] | null>(null);
  const [description, setDescription] = useState<string>('');
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;

    if (!files) return;

    const images = Array.from(files);
    const imagePreviews = images.map((image) => URL.createObjectURL(image));

    setValues((prev) => ({
      ...prev,
      images: images,
    }));

    setImagePreview(imagePreviews);
  };
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={'Report'} titleCenter>
      <div>
        <h3 className="font-medium">Enter Report</h3>
        <textarea
          className="w-full rounded-md border border-accent-foreground bg-background p-3 text-sm outline-none"
          rows={8}
          value={description}
          // onChange={(e) => setDescription(e.target.value)}
          placeholder="Add note"
          onChange={(e) => {
            setDescription(e.target.value);
            setValues((prev) => ({ ...prev, description: e.target.value }));
          }}
        ></textarea>
      </div>

      <label className="cursor-pointer">
        <div className="mt-3 grid h-40 w-full place-items-center rounded-md border border-accent-foreground text-accent">
          {imagePreview ? (
            <div className="flex flex-row gap-2 overflow-y-hidden">
              {imagePreview.map((img) => {
                return (
                  <img
                    src={img}
                    alt="Selected preview"
                    className="h-full max-h-40 w-full rounded-md object-cover"
                  />
                );
              })}
            </div>
          ) : (
            <div>
              <UploadIcon className="mx-auto h-6 w-6" />
              <p>Upload proof here</p>
            </div>
          )}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            multiple
            onChange={handleImageChange}
          />
        </div>
      </label>

      <Button className="mt-6 w-full" loading={loading} onClick={onSave}>
        Send Report
      </Button>
    </Modal>
  );
};

const UserInfo = ({ closeView, userData }: UserInfoProps) => {
  const { onlineUsers } = useSocket();
  const [reviewFields, setReviewFields] = useState<{ [key: string]: any }>({
    rating: 0,
    description: '',
  });
  const [reportFields, setReportFields] = useState<{ [key: string]: any }>({
    description: '',
    images: [],
  });
  const [isReportModalOpen, setIsReportModalOpen] = useState<boolean>(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [fetchedData, setFetchedData] = useState<{
    user?: User;
    reviewCount: number;
    tradesCount: number;
  }>({
    user: undefined,
    reviewCount: 0,
    tradesCount: 0,
  });
  const Navigate = useNavigate();

  const closeModals = () => {
    setIsReportModalOpen(false);
    setIsReviewModalOpen(false);
  };

  const handleReport = async () => {
    if (!reportFields.description) {
      return toast.error('Please describe the issue');
    }
    if (reportFields.images.length === 0) {
      return toast.error('Please attach a screenshot');
    }

    setLoading(true);
    try {
      const { message } = await reportUser(
        userData._id,
        reportFields.description,
        reportFields.images
      );
      toast.success(message);
    } catch (error) {
      toast.error(`${error}` || 'Something went wrong');
    } finally {
      setLoading(false);
      closeModals();
    }
  };

  const handleReview = async () => {
    if (!reviewFields.description || !reviewFields.rating) {
      return toast.error('Please fill out all fields');
    }

    setLoading(true);
    try {
      const { message } = await reviewUser(
        userData._id,
        reviewFields.description,
        reviewFields.rating
      );
      toast.success(message);
    } catch (error) {
      toast.error(`${error}` || 'Something went wrong');
    } finally {
      setLoading(false);
      closeModals();
    }
  };

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const data = await getUser(userData._id);
        setFetchedData(data);
      } catch (err) {
        toast.error(`${err}` || 'Failed to fetch user data');
      }
    };

    fetchUserData();
  }, [userData._id]);

  return (
    <div className="h-screen flex-1 overflow-y-auto border-l px-4 pb-24">
      <div className="flex flex-row gap-1 py-4">
        <ArrowLeft className="h-6 cursor-pointer" onClick={closeView} />
        <span className="font-semibold">Chats</span>
      </div>
      <div className="mt-12 grid place-items-center">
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
          <h6 className="inline text-xs font-semibold text-accent">
            {userData.rating.toFixed(1)}({fetchedData.reviewCount} Reviews)
          </h6>
        </div>
      </div>

      <div className="my-8 flex flex-row justify-between sm:px-8">
        <div
          onClick={() => {
            if (fetchedData.user?._id) Navigate(`/profile/${fetchedData.user?._id}`);
          }}
          className="flex flex-col items-center gap-6"
        >
          <TodoIcon className="h-12 w-12 text-primary" />
          <div className="grid place-items-center">
            <p className="text-xs font-semibold">{fetchedData.tradesCount}+</p>
            <p className="text-xs font-medium text-accent">Ads</p>
          </div>
        </div>
        <div className="flex flex-col items-center gap-6">
          <InsightIcon className="h-12 w-12 text-primary" />
          <div className="grid place-items-center">
            <p className="text-xs font-semibold">
              {yearsSince(new Date(userData.createdAt)) === 0
                ? `${new Date(userData.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                  })}`
                : `${yearsSince(new Date(userData.createdAt))}+`}
            </p>
            <p className="text-xs font-medium text-accent">Member since</p>
          </div>
        </div>
        <div className="flex flex-col items-center gap-6">
          <StarChatIcon className="h-12 w-12 text-primary" />
          <div className="grid place-items-center">
            <p className="text-xs font-medium">{userData.rating.toFixed(1)}</p>
            <p className="text-xs font-medium text-accent">Ratings</p>
          </div>
        </div>
        <div className="flex flex-col items-center gap-6">
          <span className="rounded-full bg-[#E5DCFD] p-3">
            <ChatIcon className="h-6 w-6 text-primary" />
          </span>
          <div className="grid place-items-center">
            <p className="text-xs font-semibold">{fetchedData.reviewCount}</p>
            <p className="text-xs font-medium text-accent">Reviews</p>
          </div>
        </div>
      </div>

      <div className="mb-8 flex flex-col gap-6 px-8">
        <div className="flex flex-row items-center gap-1">
          <LocationIcon className="h-6 w-6 text-primary" />
          <div>
            <h6 className="text-xs text-accent-foreground">From</h6>
            <p className="text-sm font-medium text-accent">
              {userData?.country} ({new Date().toLocaleTimeString()})
            </p>
          </div>
        </div>

        <div className="flex flex-row items-center gap-1">
          <UserIcon className="h-6 w-6 text-primary" />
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
          <EyeOpenIcon className="h-6 w-6 text-accent" />
          <div>
            <h6 className="text-xs text-accent-foreground">Last seen</h6>
            <p className="text-sm font-medium text-accent">
              {onlineUsers[userData._id]
                ? 'Online'
                : formatDistanceToNow(new Date(userData?.lastSeen), { addSuffix: true })}
            </p>
          </div>
        </div>
      </div>

      <div className="mx-4 rounded-md bg-white p-4">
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
      </div>

      <div className="mt-8 flex flex-row justify-center gap-8 px-4">
        <Button
          variant="secondary"
          onClick={() => setIsReportModalOpen(true)}
          className="w-full border text-primary"
        >
          Report
        </Button>
        <Button
          className="w-full"
          onClick={() => setIsReviewModalOpen(true)}
          variant="primary"
        >
          Review
        </Button>
      </div>

      {isReviewModalOpen && (
        <ReviewModal
          isOpen={isReviewModalOpen}
          onClose={() => setIsReviewModalOpen(false)}
          loading={loading}
          onSave={handleReview}
          setValues={setReviewFields}
        />
      )}

      {isReportModalOpen && (
        <ReportModal
          isOpen={isReportModalOpen}
          onClose={() => setIsReportModalOpen(false)}
          loading={loading}
          onSave={handleReport}
          setValues={setReportFields}
        />
      )}
    </div>
  );
};

export default UserInfo;
