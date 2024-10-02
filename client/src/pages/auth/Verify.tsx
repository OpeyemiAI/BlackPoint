import AuthLayout from './AuthLayout';
import VerifyIcon from '@/assets/svg/verify.svg';
import ArrowIcon from '@/assets/svg/arrow-horizontal.svg';
import Button from '@/components/ui/Button';
import { useState } from 'react';
import { InputOtp } from 'primereact/inputotp';
import { Link } from 'react-router-dom';

export default function Verify() {
  const [proceed, setProceed] = useState(false);
  const [token, setToken] = useState<number | undefined>(undefined);
  return (
    <AuthLayout
      headerText="Verify your email"
      subtitleText="We will need to verify your email to complete regristration "
    >
      <main className="pb-6">
        {!proceed && (
          <div className="flex flex-col justify-center">
            <img className="mt-12 h-48 md:h-64" draggable={false} src={VerifyIcon} />

            <Button
              onClick={() => setProceed(true)}
              variant="primary"
              className="mt-24 w-full py-4 md:mt-12"
            >
              Proceed
            </Button>
          </div>
        )}
        {proceed && (
          <div className="w-full">
            <div className="grid place-content-center">
              <InputOtp
                value={token}
                onChange={(e) => setToken(e.value as number | undefined)}
                integerOnly
              />
            </div>

            <Button variant="primary" className="mt-12 w-full py-4">
              Proceed
            </Button>
            <p className="my-6 cursor-default text-sm font-medium text-accent">
              Didn't receive code?{' '}
              <span className="cursor-pointer text-primary">click here</span>
            </p>

            <div className="flex cursor-pointer flex-row items-center justify-center gap-2 text-xs">
              <img src={ArrowIcon} />
              <Link to={'/login'} className="text-muted-foreground">
                Go back to login
              </Link>
            </div>
          </div>
        )}
      </main>
    </AuthLayout>
  );
}
