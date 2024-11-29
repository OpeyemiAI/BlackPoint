import { useAuth } from '@/hooks/useAuth';
import NotificationBell from '../ui/NotificationBell';
import { updatePlan } from '@/api/plans';
import { useRef, useState } from 'react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { Dialog } from 'primereact/dialog';
import { Toast } from 'primereact/toast';
import { AddIcon } from '@/assets/svg';

const Header = () => {
  const { user } = useAuth();
  const [priceData, setPriceData] = useState({
    price: 0,
    price_confirm: 0,
  });
  const toast = useRef<Toast>(null);
  const [isVisible, setIsVisible] = useState(false);

  const savePrice = async () => {
    if (priceData.price !== priceData.price_confirm) {
      toast.current?.show({
        severity: 'error',
        summary: 'Error',
        detail: 'Prices do not match',
      });
      return;
    }

    try {
      const res = await updatePlan(import.meta.env.VITE_MAIN_PLAN_ID, {
        amount: Number(priceData.price),
      });

      if (res) {
        toast.current?.show({
          severity: 'success',
          summary: 'Success!',
          detail: 'Successfully updated price.',
        });
        setIsVisible(false);
      } else throw new Error('An error occurred');
    } catch (error) {
      toast.current?.show({
        severity: 'error',
        summary: 'Error',
        detail: (error as Error).message,
      });
    }
  };

  return (
    <header className="flex w-full flex-row items-center justify-between border-b bg-white px-3 py-4">
      <Toast ref={toast} />
      <div className="flex flex-row items-center gap-2">
        <img
          src={user?.profilePicture}
          className="h-14 w-14 rounded-full border border-gray-800 object-cover object-center"
          alt={`${user?.firstName}'s profile picture`}
        />
        <div>
          <h3 className="">
            {user?.firstName} {user?.lastName}
          </h3>
          <p className="text-xs text-accent-foreground">{user?.email}</p>
        </div>
      </div>
      <div className="flex flex-row items-center">
        <Button
          onClick={() => setIsVisible(true)}
          variant="secondary"
          className="flex flex-row border-none !px-0 !py-0 font-light text-primary lg:hidden"
        >
          <AddIcon className="h-6 w-fit" />
        </Button>
        <NotificationBell />
      </div>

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
            <Input
              value={priceData.price}
              onChange={(e) =>
                setPriceData((prev) => ({ ...prev, price: Number(e.target.value) }))
              }
              type="text"
              className="py-2"
              placeholder="NGN 5000"
            />
          </article>
          <article className="mt-3 flex flex-col items-start">
            <h6 className="text-sm font-medium">Confirm price</h6>
            <Input
              value={priceData.price_confirm}
              onChange={(e) =>
                setPriceData((prev) => ({
                  ...prev,
                  price_confirm: Number(e.target.value),
                }))
              }
              type="text"
              className="py-2"
              placeholder="NGN 5000"
            />
          </article>
          <Button onClick={savePrice} className="mt-12 w-full" variant="primary">
            Add Price
          </Button>
        </div>
      </Dialog>
    </header>
  );
};

export default Header;
