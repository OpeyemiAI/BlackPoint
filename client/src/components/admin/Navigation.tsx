import Button from '../ui/Button';
import Logo from '@/assets/logo-main.png';
import { AddIcon } from '@/assets/svg';
import OverviewIcon from '@/assets/svg/admin/overview.svg';
import UsersIcon from '@/assets/svg/admin/Users.svg';
import TradesIcon from '@/assets/svg/admin/Trades.svg';
import CurrenciesIcon from '@/assets/svg/admin/currencies.svg';
import PaymentIcon from '@/assets/svg/admin/payment.svg';
import LogoutIcon from '@/assets/svg/admin/logout.svg';
import { Link } from 'react-router-dom';

const Navigation = () => {
  return (
    <nav className="relative h-screen overflow-hidden">
      <header className="mt-4 grid place-items-center p-4">
        <img src={Logo} alt="Blackpoint" />
        <Button variant="primary" className="mx-auto mt-8 flex flex-row !px-8 font-light">
          <AddIcon className="h-6 w-fit" />
          Add new Price
        </Button>
      </header>
      <section className="mt-3 border-t pl-4 pt-3">
        <div>
          <h2 className="text-sm text-accent-foreground">MENU</h2>

          <section className="mt-6 flex flex-col gap-2">
            <Link to={'/admin/overview'}>
              <Button
                variant="secondary"
                className="flex w-full flex-row items-center gap-4 rounded-none border-b-0 border-l-0 border-r-2 border-t-0"
              >
                <img src={OverviewIcon} alt="Overview" />
                <p>Overview</p>
              </Button>
            </Link>
            <Link to={'/admin/users'}>
              <Button
                variant="secondary"
                className="flex w-full flex-row items-center gap-4 rounded-none border-b-0 border-l-0 border-r-0 border-t-0"
              >
                <img src={UsersIcon} alt="Users" />
                <p>Users</p>
              </Button>
            </Link>
            <Link to={'/admin/trades'}>
              <Button
                variant="secondary"
                className="flex w-full flex-row items-center gap-4 rounded-none border-b-0 border-l-0 border-r-0 border-t-0"
              >
                <img src={TradesIcon} alt="Trades" />
                <p>Trades</p>
              </Button>
            </Link>
            <Link to={'/admin/currencies'}>
              <Button
                variant="secondary"
                className="flex w-full flex-row items-center gap-4 rounded-none border-b-0 border-l-0 border-r-0 border-t-0"
              >
                <img src={CurrenciesIcon} alt="Currencies" />
                <p>Currencies</p>
              </Button>
            </Link>
            <Link to={'/admin/payments'}>
              <Button
                variant="secondary"
                className="flex w-full flex-row items-center gap-4 rounded-none border-b-0 border-l-0 border-r-0 border-t-0"
              >
                <img src={PaymentIcon} alt="Payment History" />
                <p>Payment History</p>
              </Button>
            </Link>
          </section>
        </div>

        <Button
          variant="secondary"
          className="absolute bottom-20 flex w-full flex-row items-center gap-4 self-end rounded-none border-b-0 border-l-0 border-r-0 border-t-0"
        >
          <img src={LogoutIcon} alt="Logout" />
          <p>Logout</p>
        </Button>
      </section>
    </nav>
  );
};

export default Navigation;
