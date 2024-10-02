import React from 'react';
import {
  AddIcon,
  ChatIcon,
  HomeIcon,
  ProfileIcon,
  TradeIcon,
  SearchIcon,
  CandleIcon,
  BellIcon,
} from '@/assets/svg';
import { useLocation } from 'react-router-dom';
import Button from '@/components/ui/Button';
import SearchInput from '@/components/ui/SearchInput';

interface NavItem {
  icon: React.ElementType;
  text: string;
  href: string;
}

const navItems: NavItem[] = [
  { icon: HomeIcon, text: 'Home', href: '/dashboard' },
  { icon: TradeIcon, text: 'My Trades', href: '/trades' },
  { icon: AddIcon, text: 'Post', href: '/post' },
  { icon: ChatIcon, text: 'Chats', href: '/chats' },
  { icon: ProfileIcon, text: 'Profile', href: '/profile' },
];

interface MainLayoutProps {
  children: React.ReactNode;
  showRightSidebar?: boolean;
}

interface NavProps {
  showText?: boolean;
  isMobile?: boolean;
  isCompact?: boolean;
}

const Navigation = ({
  showText = false,
  isMobile = false,
  isCompact = false,
}: NavProps) => {
  const location = useLocation();

  return (
    <nav
      className={`flex-1 bg-white ${isMobile ? 'fixed bottom-0 left-0 right-0' : 'py-4'}`}
    >
      <ul className={`flex ${isMobile ? 'justify-around' : 'flex-col'}`}>
        {navItems.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <li key={item.href}>
              <a
                href={item.href}
                className={`flex items-center md:py-3 ${isCompact ? 'justify-center' : 'md:px-4'} ${isMobile ? 'flex-col p-2' : ''} ${isActive ? 'text-secondary-foreground' : 'text-primary-foreground'}`}
              >
                <item.icon className="h-6 w-6 sm:h-9 sm:w-9 lg:mr-3 lg:h-12 lg:w-12" />
                {showText && (
                  <span className={`${isMobile ? 'mt-0.5 text-[10px] sm:text-sm' : ''}`}>
                    {item.text}
                  </span>
                )}
              </a>
            </li>
          );
        })}
      </ul>

      {!isMobile && (
        <div className="mt-5 flex w-full items-center gap-2 pl-2 lg:pl-4">
          <img
            src="https://via.placeholder.com/150"
            alt="Profile Image"
            className="h-12 w-12 rounded-full"
          />
          <div className="flex flex-col *:leading-none max-lg:hidden">
            <span className="text-sm text-[#8B8B8B]">Welcome back</span>
            <span className="font-medium">Omitoyin David</span>
          </div>
        </div>
      )}
    </nav>
  );
};

const RightSidebar = () => {
  return (
    <aside className="max-w-sm p-3">
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <SearchInput
            leftIcon={SearchIcon}
            placeholder="Search currencies"
            rightIcon={CandleIcon}
          />
          <div className="relative h-12">
            <BellIcon className="h-full w-full rounded-full bg-white p-2 text-primary" />
            <span className="absolute right-3 top-3 z-10 inline-block h-2 w-2 rounded-full bg-red-600"></span>
          </div>
        </div>
        <div className="rounded-lg border p-3">
          <h3 className="font-medium text-[#2F2F2F]">Subscribe to premium</h3>
          <p className="text-sm leading-tight text-[#8D8D8D] text-muted-foreground">
            Dolor sed rhoncus risus odio leo quis lobortis lacus. Nulla neque aliquam
            facilisis et eget mauris. Nunc egestas sagittis quis lobortis lacus.
          </p>
          <Button className="my-3 w-full">Subscribe</Button>
        </div>
      </div>
    </aside>
  );
};

export default function MainLayout({
  children,
  showRightSidebar = true,
}: MainLayoutProps) {
  return (
    <div className="flex h-screen">
      {/* Sidebar for large screens */}
      <aside className="hidden w-64 flex-col border-r bg-white lg:flex">
        <Navigation showText />
      </aside>

      {/* Sidebar for medium screens (icons only) */}
      <aside className="hidden w-16 flex-col border-r bg-white md:flex lg:hidden">
        <Navigation isCompact />
      </aside>

      {/* Main content */}
      {/* <main className="flex-1 overflow-hidden p-4 md:p-6 lg:p-8">{children}</main> */}
      <main className="flex-1 overflow-hidden p-2">{children}</main>

      {/* Right sidebar for medium and large screens */}
      {showRightSidebar && (
        <div className="hidden h-screen border-l md:block">
          <RightSidebar />
        </div>
      )}

      {/* Bottom navigation for mobile screens */}
      <div className="md:hidden">
        <Navigation isMobile showText />
      </div>
    </div>
  );
}
