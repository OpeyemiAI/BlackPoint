import Button from '@/components/ui/Button';
import { homeNavItems } from '@/constants';
import { useAuth } from '@/hooks/useAuth';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user } = useAuth();
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActive = (pathname: string) => location.pathname === pathname;

  return (
    <nav className="sticky top-0 z-50 bg-background px-4 py-4 shadow-md md:px-8 lg:px-16">
      <div className="mx-auto flex w-full items-center justify-between">
        <Link to="/" className="flex items-center">
          <img src="/assets/logo.svg" alt="Blackpoint" className="h-8 w-auto" />
        </Link>

        {/* Hamburger menu button */}
        <button
          className="text-primary-foreground focus:outline-none md:hidden"
          onClick={toggleMenu}
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={isMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
            />
          </svg>
        </button>

        {/* Desktop menu */}
        <ul className="hidden flex-row gap-8 text-nowrap text-lg font-medium text-primary-foreground md:flex md:text-base">
          {homeNavItems.map((item) => (
            <li key={item.text}>
              <Link
                to={item.href}
                className={`hover:text-primary ${isActive(item.href) ? 'text-primary' : ''}`}
              >
                {item.text}
              </Link>
            </li>
          ))}
        </ul>
        {!user && (
          <div className="hidden flex-row gap-4 text-nowrap md:flex">
            <Link to="/login">
              <Button variant="secondary" className="py-2 lg:px-8">
                Sign In
              </Button>
            </Link>
            <Link to="/signup">
              <Button className="py-2 lg:px-8">Sign Up</Button>
            </Link>
          </div>
        )}
        {user && (
          <Link to="/home">
            <Button className="py-2 lg:px-8">Dashboard</Button>
          </Link>
        )}
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="mt-4 md:hidden">
          <ul className="flex flex-col space-y-4 font-medium text-primary-foreground">
            {homeNavItems.map((item) => (
              <li key={item.text}>
                <Link
                  to={item.href}
                  className={`hover:text-primary ${isActive(item.href) ? 'text-primary' : ''}`}
                >
                  {item.text}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col space-y-4">
            <Link
              to="/login"
              //   className="rounded-sm bg-white px-6 py-2 text-center text-sm font-medium text-gray-700 hover:bg-gray-300"
            >
              <Button variant="secondary" className="w-full py-2">
                Sign In
              </Button>
            </Link>
            <Link
              to="/signup"
              //   className="hover:bg-primary-dark rounded-md bg-primary px-6 py-2 text-center text-sm font-medium text-white"
            >
              <Button className="w-full py-2">Sign Up</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
