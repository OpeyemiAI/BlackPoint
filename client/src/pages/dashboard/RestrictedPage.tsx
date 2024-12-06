import Button from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function RestrictedPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, []);

  const handleContactSupport = () => {
    navigate('/contact');
  };

  return (
    <div className="flex-center flex-1">
      <div className="flex-center my-8 max-w-sm flex-col">
        <img
          src="./assets/support.svg"
          alt="Subscription expired"
          className="size-28 sm:size-44"
        />
        <h4 className="mt-3 text-center font-semibold">
          Your account has been restricted
        </h4>
        <p className="mb-4 text-center text-xs text-gray-500 sm:text-sm">
          Your account is restricted and currently undergoing investigation, contact the
          support for more information
        </p>
        <Button onClick={handleContactSupport} className="w-full sm:mt-5">
          Contact Support
        </Button>
      </div>
    </div>
  );
}
