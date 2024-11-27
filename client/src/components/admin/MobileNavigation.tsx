import Button from '../ui/Button';

import { Link, useLocation } from 'react-router-dom';
import { adminNavItems } from '@/constants';
import { Dialog } from 'primereact/dialog';
import Input from '../ui/Input';
import { useState } from 'react';
import { LogoutModal } from '../main/profile/LogoutModal';

const MobileNavigation = () => {
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white shadow-md">
      {/* <header className="flex flex-col items-center p-4">
        <img src={Logo} alt="Blackpoint" className="w-16" />
        <Button
          onClick={() => setIsVisible(true)}
          variant="primary"
          className="mt-4 flex items-center gap-2 px-4 py-2 text-sm"
        >
          <AddIcon className="h-5 w-5" />
          Add Price
        </Button>
      </header> */}
      <section className="flex h-fit justify-around border-t pt-1 sm:px-2">
        {adminNavItems.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link key={item.href} to={item.href}>
              <Button
                variant="secondary"
                className={`flex flex-col items-center border-none !px-1 outline-none sm:w-[80px] sm:px-4 ${
                  isActive ? 'text-primary' : 'text-gray-500'
                }`}
              >
                {item.icon && <item.icon className="h-4 w-4 md:h-6 md:w-6" />}
                <p className="text-xs">{item.text}</p>
              </Button>
            </Link>
          );
        })}
        {/* <Button
          variant="text"
          className="flex flex-col items-center text-gray-500"
          onClick={() => setIsLogoutModalOpen(true)}
        >
          <LogoutIcon className="h-6 w-6" />
          <p className="text-xs">Logout</p>
        </Button> */}
      </section>

      <Dialog
        header="Add Price"
        visible={isVisible}
        draggable={false}
        resizable={false}
        className="w-full max-w-xs"
        dismissableMask={true}
        onHide={() => setIsVisible(false)}
      >
        <div className="px-4">
          <article className="mb-4">
            <h6 className="text-sm font-medium">Enter price</h6>
            <Input type="text" className="mt-2 w-full py-2" placeholder="NGN 5000" />
          </article>
          <article>
            <h6 className="text-sm font-medium">Confirm price</h6>
            <Input type="text" className="mt-2 w-full py-2" placeholder="NGN 5000" />
          </article>
          <Button className="mt-6 w-full" variant="primary">
            Add Price
          </Button>
        </div>
      </Dialog>

      {isLogoutModalOpen && (
        <LogoutModal
          isOpen={isLogoutModalOpen}
          onClose={() => setIsLogoutModalOpen(false)}
        />
      )}
    </nav>
  );
};

export default MobileNavigation;
