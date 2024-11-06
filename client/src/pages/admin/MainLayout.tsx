import Header from '@/components/admin/Header';
import Navigation from '@/components/admin/Navigation';
import { Outlet } from 'react-router-dom';

const MainLayout = () => {
  return (
    <div className="flex h-[100dvh]">
      {/* Sidebar for large screens */}
      <aside className="hidden w-64 flex-col border-r bg-white lg:flex">
        <Navigation />
      </aside>

      {/* Main content */}
      <main className="mx-auto flex h-[100dvh] flex-1 flex-col overflow-y-auto bg-white pb-10 max-md:pb-20">
        <Header />
        <div className="px-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
