import { BellIcon, CandleIcon, SearchIcon } from '@/assets/svg';
import MarketplaceListing from '@/components/trade/MarketplaceListing';
import SearchInput from '@/components/ui/SearchInput';
import { trades, user } from '@/data';

const tabs = [
  {
    label: 'Marketplace',
    content: <MarketplaceListing trades={trades} />,
  },
  {
    label: 'Verified',
    content: <div>This is the content for Tab 2</div>,
  },
];

export default function Home() {
  return (
    <div className="inner-container">
      <div className="block md:hidden">
        <div className="flex-between">
          <div className="mt-5 flex w-full items-center gap-2 pl-2 lg:pl-4">
            <img
              src={user.profilePicture}
              alt="Profile Image"
              className="h-12 w-12 rounded-full"
            />
            <div className="flex flex-col *:leading-none">
              <span className="text-[12px] text-[#8B8B8B]">Welcome back</span>
              <span className="font-medium">{user.name}</span>
            </div>
          </div>

          <div className="relative">
            <BellIcon className="size-8 rounded-full bg-white p-1 text-primary" />
            <span className="absolute right-2 top-1 inline-block h-2 w-2 rounded-full bg-red-600"></span>
          </div>
        </div>
        <SearchInput
          leftIcon={SearchIcon}
          placeholder="Search currencies"
          rightIcon={CandleIcon}
          className="my-5 w-full"
        />
      </div>
      <h3 className="border-b-2 border-primary text-start text-primary max-sm:text-sm">
        Marketplace
      </h3>
      <MarketplaceListing trades={trades} />
    </div>
  );
}
