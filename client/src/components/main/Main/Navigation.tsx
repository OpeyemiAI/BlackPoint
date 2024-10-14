import Button from '@/components/ui/Button';
import { homeNavItems } from '@/constants';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const location = useLocation();
  return (
    <nav className="flex flex-row items-center justify-between px-8 md:px-16">
      <Link to={'/'}>
        <img src="./assets/logo.svg" alt="Blackpoint" />
      </Link>

      <ul className="hidden flex-row gap-12 font-medium text-primary-foreground md:flex">
        {homeNavItems.map((item) => {
          const isActive = item.href === location.pathname;
          return (
            <Link to={item.href}>
              <li className={`${isActive && 'text-primary'}`}>{item.text}</li>
            </Link>
          );
        })}
      </ul>
      <div className="hidden flex-row gap-4 md:flex">
        <Link to={'/login'}>
          <Button className="px-12 text-secondary-foreground" variant="secondary">
            Sign In
          </Button>
        </Link>

        <Link to={'/signup'}>
          <Button className="px-12 py-2.5" variant="primary">
            Sign Up
          </Button>
        </Link>
      </div>
    </nav>
  );
};

export default Navigation;
