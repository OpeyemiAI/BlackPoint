import Button from '@/components/ui/Button';
import ChatIcon from '@/assets/svg/chat-icons/chat.svg';
import TodoIcon from '@/assets/svg/chat-icons/todolist.svg';
import InsightIcon from '@/assets/svg/chat-icons/insight.svg';
import StarChatIcon from '@/assets/svg/chat-icons/star.svg';
import StarIcon from '@/assets/svg/star.svg';
import LocationIcon from '@/assets/svg/location.svg';
import UserIcon from '@/assets/svg/user.svg';
import EyeIcon from '@/assets/svg/eye-opened.svg';
import { Dialog } from 'primereact/dialog';
import { useState } from 'react';
import { Rating } from 'primereact/rating';
import UploadIcon from '@/assets/svg/upload.svg';
import ArrowIcon from '@/assets/svg/arrow-horizontal-big.svg';

import 'primereact/resources/themes/lara-light-indigo/theme.css'; // or any other theme you prefer
import 'primereact/resources/primereact.min.css';
import { User } from '@/types';

const Review = () => {
  const [value, setValue] = useState<number>(0);

  return (
    <div className="w-full">
      {/* <div className="flex flex-col items-center">
        <div className="h-1 w-16 rounded-full bg-accent-foreground md:hidden"></div>
        <h2 className="w-full text-center font-semibold">Post Review</h2>
      </div> */}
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

const Report = () => {
  return (
    <div className="mb-16 h-full">
      <div>
        <h3 className="font-medium">Enter Report</h3>
        <textarea
          className="w-full rounded-md border-2 border-accent-foreground px-2 py-3 text-sm outline-none placeholder:font-medium"
          rows={8}
          placeholder="Add note"
        ></textarea>
      </div>

      <div className="mt-3 grid w-full place-items-center rounded-md border-2 border-accent-foreground py-8 text-accent">
        <img src={UploadIcon} className="h-6 w-6" />
        <p className="font-medium">Upload proof here</p>
      </div>

      <Button className="mt-6 w-full">Send Report</Button>
    </div>
  );
};

const UserInfo = ({ closeView, userData }: UserInfoProps) => {
  const [dialog, setDialog] = useState<DialogProps>({ visible: false, mode: undefined });

  return (
    <aside className="h-screen flex-1 overflow-y-auto border-l px-4 pb-24">
      <header className="flex flex-row gap-1 py-4 md:hidden">
        <img src={ArrowIcon} onClick={closeView} alt="Go back" />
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
        <article>
          <img className="mr-1 inline" src={StarIcon} />
          <h6 className="inline text-xs font-semibold text-accent">4.4(7,302 Reviews)</h6>
        </article>
      </section>

      <section className="my-8 flex flex-row justify-between sm:px-8">
        <div className="flex flex-col items-center gap-6">
          <img className="h-12 w-12" src={TodoIcon} />
          <div className="grid place-items-center">
            <p className="text-xs font-semibold">743+</p>
            <p className="text-xs font-medium text-accent">Ads</p>
          </div>
        </div>
        <div className="flex flex-col items-center gap-6">
          <img className="h-12 w-12" src={InsightIcon} />
          <div className="grid place-items-center">
            <p className="text-xs font-semibold">13+</p>
            <p className="text-xs font-medium text-accent">Member since</p>
          </div>
        </div>
        <div className="flex flex-col items-center gap-6">
          <img className="h-12 w-12" src={StarChatIcon} />
          <div className="grid place-items-center">
            <p className="text-xs font-medium">4.5</p>
            <p className="text-xs font-medium text-accent">Ratings</p>
          </div>
        </div>
        <div className="flex flex-col items-center gap-6">
          <img className="h-12 w-12" src={ChatIcon} />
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
            <p className="text-sm font-medium text-accent">Feb 2022</p>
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
        // content={() => {
        //   return (
        //     <div>
        //       <div className="relative h-screen w-screen md:hidden">
        //         <div className="fixed -bottom-10 h-[400px] w-screen overflow-y-scroll rounded-t-xl bg-white p-4">
        //           {dialog.mode === 'REVIEW' && <Review />}
        //           {dialog.mode === 'REPORT' && <Report />}
        //         </div>
        //       </div>
        //       <div className="hidden h-80 place-content-center bg-transparent md:grid">
        //         <div className="w-[25vw] overflow-y-scroll rounded-md bg-white p-4">
        //           {dialog.mode === 'REVIEW' && <Review />}
        //           {dialog.mode === 'REPORT' && <Report />}
        //         </div>
        //       </div>
        //     </div>
        //   );
        // }}
        onHide={() => {
          if (!dialog.visible) return;
          setDialog((prev) => ({ ...prev, visible: false }));
        }}
      >
        {dialog.mode === 'REVIEW' && <Review />}
        {dialog.mode === 'REPORT' && <Report />}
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
