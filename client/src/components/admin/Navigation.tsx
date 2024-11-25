import Button from '../ui/Button';
import Logo from '@/assets/logo-main.png';
import { AddIcon, LogoutIcon } from '@/assets/svg';

import { Link, useLocation } from 'react-router-dom';
import { adminNavItems } from '@/constants';
import { Dialog } from 'primereact/dialog';
import Input from '../ui/Input';
import { useState } from 'react';
import { LogoutModal } from '../main/profile/LogoutModal';

const Navigation = () => {
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  return (
    <nav className="relative h-screen overflow-hidden">
      <header className="mt-4 grid place-items-center p-4">
        <img src={Logo} alt="Blackpoint" />
        <Button
          onClick={() => setIsVisible(true)}
          variant="primary"
          className="mx-auto mt-8 flex flex-row !px-8 font-light"
        >
          <AddIcon className="h-6 w-fit" />
          Add new Price
        </Button>
      </header>
      <section className="mt-3 border-t pl-4 pt-3">
        <div>
          <h2 className="text-sm text-accent-foreground">MENU</h2>

          <section className="mt-6 flex flex-col gap-2">
            {adminNavItems.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link key={item.href} to={item.href}>
                  <Button
                    variant="secondary"
                    className={`${isActive ? 'border-r-2 text-primary' : 'border-r-0 text-primary-foreground'} flex w-full flex-row items-center gap-4 rounded-none border-b-0 border-l-0 border-t-0`}
                  >
                    {item.icon && <item.icon />}
                    <p>{item.text}</p>
                  </Button>
                </Link>
              );
            })}
          </section>
        </div>

        <Button
          variant="secondary"
          className="absolute bottom-10 flex w-full flex-row items-center gap-4 self-end rounded-none border-b-0 border-l-0 border-r-0 border-t-0"
          onClick={() => {
            setIsLogoutModalOpen(true);
          }}
        >
          <LogoutIcon />
          <p>Logout</p>
        </Button>
      </section>

      <Dialog
        header="Add Price"
        visible={isVisible}
        draggable={false}
        resizable={false}
        className="h-3/5"
        contentStyle={{
          height: '100%',
        }}
        dismissableMask={true}
        onHide={() => isVisible && setIsVisible(false)}
      >
        <div className="h-full px-8">
          <article className="flex flex-col items-start">
            <h6 className="text-sm font-medium">Enter price</h6>
            <Input type="text" className="py-2" placeholder="NGN 5000" />
          </article>
          <article className="mt-3 flex flex-col items-start">
            <h6 className="text-sm font-medium">Confirm price</h6>
            <Input type="text" className="py-2" placeholder="NGN 5000" />
          </article>
          <Button className="mt-12 w-full" variant="primary">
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

export default Navigation;
