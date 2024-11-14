import Footer from '@/components/main/Main/Footer';
import Navigation from '@/components/main/Main/Navigation';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <>
      <Navigation />
      <Outlet />
      <Footer />
    </>
  );
};

export default Layout;
