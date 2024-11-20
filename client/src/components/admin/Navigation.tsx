import Button from '../ui/Button';
import Logo from '@/assets/logo-main.png';
import { AddIcon, LogoutIcon } from '@/assets/svg';

import { Link, useLocation } from 'react-router-dom';
import { adminNavItems } from '@/constants';
import Input from '../ui/Input';
import { useEffect, useState } from 'react';
import { LogoutModal } from '../main/profile/LogoutModal';
import { Modal } from '../ui/Modal';
import Label from '../ui/Label';
import { createPlan, getAllPlans, updatePlan } from '@/api/plans';
import { Plan } from '@/types';
import { toast } from 'react-toastify';

const Navigation = () => {
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [plan, setPlan] = useState<Plan | null>(null);
  const [planName, setPlanName] = useState('');
  const [planPrice, setPlanPrice] = useState('');

  useEffect(() => {
    const fetchPlan = async () => {
      try {
        const response = await getAllPlans();
        if (response && response.length > 0) {
          setPlan(response[0]);
          console.log('data is ', response[0]);
          setPlanName(response[0].name || '');
          setPlanPrice(response[0].amount?.toString() || '');
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchPlan();
  }, []);

  const handleUpdatePlan = async () => {
    try {
      if (plan?._id) {
        const { message } = await updatePlan(plan?._id as string, {
          name: planName,
          amount: planPrice,
        });
        toast.success(message);
      } else {
        const { message } = await createPlan({
          name: planName,
          amount: planPrice,
        });
        toast.success(message);
      }
    } catch (error) {
      console.log(error);
      toast.error('Please, try again later.');
    } finally {
      setIsVisible(false);
    }
  };

  const text = plan ? 'Update ' : 'Add ';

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
          {text}Plan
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
          Logout
        </Button>
      </section>

      <Modal
        isOpen={isVisible}
        onClose={() => setIsVisible(false)}
        title={`${text} Subscription Plan`}
      >
        <div className="h-full space-y-4">
          <Label id="name" text="Plan name">
            <Input
              type="text"
              className="bg-white/80"
              placeholder="Basic"
              value={planName}
              onChange={(e) => setPlanName(e.target.value)}
            />
          </Label>

          <Label id="name" text="Plan price (in Naira)">
            <Input
              type="text"
              className="bg-white/80"
              placeholder="NGN 5000"
              value={planPrice}
              onChange={(e) => setPlanPrice(e.target.value)}
            />
          </Label>
        </div>

        <div className="flex-center mt-8 space-x-4">
          <Button className="mt-4 w-full" onClick={handleUpdatePlan}>
            {text}
          </Button>
          <Button
            className="mt-4 w-full"
            variant="secondary"
            onClick={() => setIsVisible(false)}
          >
            Cancel
          </Button>
        </div>
      </Modal>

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
