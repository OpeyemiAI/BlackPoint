import Footer from '@/components/main/Main/Footer';
import Navigation from '@/components/main/Main/Navigation';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="mt-6">
      <Navigation />
      <Outlet />
      <Footer />
    </div>
  );
};

export default Layout;
