import {
  HelpIcon,
  LockIcon,
  LegalIcon,
  ProfileIcon,
  SignOutIcon,
  AddIcon,
} from '@/assets/svg';
import ProfileItem from '@/components/main/profile/ProfileItem';
import { user } from '@/data';

const ProfilePage = () => {
  return (
    <div className="overflow-y-auto">
      <div className="flex w-full flex-1 flex-col items-center">
        <div className="relative">
          <img
            src={user.profilePicture}
            alt="profile image"
            className="h-48 w-48 rounded-full border object-cover lg:h-64 lg:w-64"
          />
          <button
            className="absolute bottom-5 right-5 rounded-md bg-primary p-1 text-white shadow-lg transition-colors duration-200"
            aria-label="Edit profile picture"
          >
            <AddIcon className="h-5 w-5" />
          </button>
        </div>
        <h5 className="mt-4 text-xl font-semibold md:text-2xl">{user.name}</h5>
        <span className="text-sm md:text-base">{user.email}</span>
      </div>
      <div className="w-full">
        <h2 className="mt-4 pl-4 text-lg font-medium md:pl-8">Personal</h2>
        <ProfileItem icon={ProfileIcon} text="Profile Details" onClick={() => {}} />
        <ProfileItem icon={LockIcon} text="Password" onClick={() => {}} />
      </div>
      <div className="">
        <h5 className="mt-4 pl-4 text-lg font-medium md:pl-8">Help and Support</h5>
        <ProfileItem icon={HelpIcon} text="Help Center" onClick={() => {}} />
        <ProfileItem icon={LegalIcon} text="Legal" onClick={() => {}} />
      </div>
      <div className="w-full">
        <h5 className="mt-4 pl-4 text-lg font-medium md:pl-8">Account</h5>
        <ProfileItem icon={SignOutIcon} text="Sign Out" onClick={() => {}} />
      </div>
    </div>
  );
};

export default ProfilePage;
