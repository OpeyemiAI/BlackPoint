import Footer from '@/components/main/Main/Footer';
import Navigation from '@/components/main/Main/Navigation';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <main className="flex min-h-[100dvh] flex-col">
      <Navigation />
      <Outlet />
      <Footer />
    </main>
  );
};

export default Layout;
