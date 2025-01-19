import Button from '@/components/ui/Button';
import { homeNavItems } from '@/constants';
import { useAuth } from '@/hooks/useAuth';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LogoutModal } from '../profile/LogoutModal';

const Navigation = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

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
            <div className="flex items-center space-x-4">
              {!user ? (
                <>
                  <Link to="/login">
                    <Button variant="secondary" className="py-2 lg:px-8">
                      Sign In
                    </Button>
                  </Link>
                  <Link to="/signup">
                    <Button className="py-2 lg:px-8">Sign Up</Button>
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/home">
                    <Button className="py-1 lg:px-8">Dashboard</Button>
                  </Link>
                  <Button
                    className="border-none bg-red-600"
                    onClick={() => {
                      setIsLogoutModalOpen(true);
                    }}
                  >
                    Log Out
                  </Button>
                </>
              )}
            </div>
          </div>

          {/* Hamburger menu button */}
          <div className="flex md:hidden">
            <button
              className="inline-flex rounded-md bg-[#7C52F4]/10 p-2 text-primary-foreground focus:outline-none"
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
            className="fixed inset-0 z-30 bg-background md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex h-full flex-col overflow-y-auto">
              <div className="flex h-16 items-center justify-between px-4">
                <a href="/" className="flex-shrink-0">
                  <img src="/assets/logo.svg" alt="Logo" className="h-8 w-auto" />
                </a>
                <button
                  className="inline-flex items-center justify-center rounded-md bg-[#7C52F4]/10 p-2 focus:outline-none"
                  onClick={toggleMenu}
                >
                  <span className="sr-only">Close main menu</span>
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
              <div className="flex-1 px-4">
                <div className="space-y-1">
                  {homeNavItems.map((item) => (
                    <Link
                      key={item.text}
                      to={item.href}
                      className={`block rounded-md p-2 text-base font-medium ${
                        isActive(item.href)
                          ? 'bg-[#7C52F4]/10 text-primary'
                          : 'hover:bg-[#7C52F4]/15'
                      }`}
                      onClick={toggleMenu}
                    >
                      {item.text}
                    </Link>
                  ))}
                </div>
                <div className="mt-8 border-t border-accent pt-6">
                  <div className="space-y-4">
                    {!user ? (
                      <>
                        <Link to="/login" className="w-full">
                          <Button variant="secondary" className="w-full justify-center">
                            Sign In
                          </Button>
                        </Link>
                        <Link to="/signup" className="w-full">
                          <Button
                            className="mt-4 w-full justify-center"
                            onClick={() => {
                              setIsLogoutModalOpen(true);
                            }}
                          >
                            Sign Up
                          </Button>
                        </Link>
                      </>
                    ) : (
                      <>
                        <Link to="/home" className="w-full">
                          <Button className="w-full justify-center">Dashboard</Button>
                        </Link>
                        <Button
                          onClick={() => setIsLogoutModalOpen(true)}
                          className="w-full justify-center border-none bg-red-600"
                        >
                          Logout
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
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
