import Button from '@/components/ui/Button';
import { homeNavItems } from '@/constants';
import { useAuth } from '@/hooks/useAuth';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const { user } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const isActive = (pathname: string) => location.pathname === pathname;

  return (
    <nav className="sticky top-0 z-50 bg-background shadow-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0">
              <img src="/assets/logo.svg" alt="Blackpoint" className="h-8 w-auto" />
            </Link>
          </div>

          {/* Desktop menu */}
          <div className="hidden md:block">
            <div className="flex gap-8 text-nowrap text-lg font-medium">
              {homeNavItems.map((item) => (
                <Link
                  key={item.text}
                  to={item.href}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-primary ${
                    isActive(item.href) ? 'text-primary' : ''
                  }`}
                >
                  {item.text}
                </Link>
              ))}
            </div>
          </div>

          <div className="hidden md:block">
            {!user ? (
              <div className="flex items-center space-x-4">
                <Link to="/login">
                  <Button variant="secondary" className="py-2 lg:px-8">
                    Sign In
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button className="py-2 lg:px-8">Sign Up</Button>
                </Link>
              </div>
            ) : (
              <Link to="/home">
                <Button className="py-2 lg:px-8">Dashboard</Button>
              </Link>
            )}
          </div>

          {/* Hamburger menu button */}
          <div className="flex md:hidden">
            <button
              className="inline-flex text-primary-foreground focus:outline-none"
              onClick={toggleMenu}
            >
              <span className="sr-only">Open main menu</span>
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
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="md:hidden"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3">
              {homeNavItems.map((item) => (
                <Link
                  key={item.text}
                  to={item.href}
                  className={`block rounded-md px-3 py-2 text-base font-medium ${
                    isActive(item.href) ? 'bg-primary/40 text-primary' : 'hover:bg-accent'
                  }`}
                  onClick={toggleMenu}
                >
                  {item.text}
                </Link>
              ))}
            </div>
            <div className="border-t border-accent px-4 py-4">
              {user ? (
                <div className="space-y-4">
                  <Link to="/login" onClick={toggleMenu} className="w-full">
                    <Button variant="secondary" className="w-full justify-center">
                      Sign In
                    </Button>
                  </Link>
                  <Link to="/signup" onClick={toggleMenu} className="w-full">
                    <Button className="w-full justify-center">Sign Up</Button>
                  </Link>
                </div>
              ) : (
                <Link to="/home" onClick={toggleMenu} className="w-full">
                  <Button className="w-full justify-center">Dashboard</Button>
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navigation;
