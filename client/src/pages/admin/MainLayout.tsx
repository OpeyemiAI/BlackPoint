import Navigation from '@/components/admin/Navigation';
import RightSidebar from '@/components/main/RightSideBar';
import { Outlet } from 'react-router-dom';

const MainLayout = () => {
  return (
    <div className="flex h-[100dvh]">
      {/* Sidebar for large screens */}
      <aside className="hidden w-64 flex-col border-r bg-white lg:flex">
        <Navigation />
      </aside>

      {/* Sidebar for medium screens (icons only) */}
      {/* <aside className="hidden w-16 flex-col border-r bg-white md:flex lg:hidden">
        <Navigation isCompact />
      </aside> */}

      {/* Main content */}
      <main className="mx-auto flex max-h-[100dvh] flex-1 flex-col overflow-y-auto py-2 pb-10 max-md:pb-20">
        {/* p-4 md:p-6 lg:p-8 */}
        <Outlet />
      </main>

      {/* Right sidebar for medium and large screens */}
      <div className="right-sidebar hidden h-screen border-l">
        <RightSidebar />
      </div>

      {/* Bottom navigation for mobile screens */}
      {/* <div className="md:hidden">
        <Navigation isMobile showText />
      </div> */}
    </div>
  );
};

export default MainLayout;
