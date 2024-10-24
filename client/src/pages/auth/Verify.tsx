import AuthLayout from './AuthLayout';
import VerifyIcon from '@/assets/svg/verify.svg';
import ArrowIcon from '@/assets/svg/arrow-horizontal.svg';
import Button from '@/components/ui/Button';
import { useEffect, useState } from 'react';
import { InputOtp } from 'primereact/inputotp';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { resendVerificationCode, verifyEmailOTP } from '@/api/auth';
import { useAuth } from '@/context/useAuth';

export default function Verify() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [proceed, setProceed] = useState(false);
  const [token, setToken] = useState<number | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [canResend, setCanResend] = useState(true);

  useEffect(() => {
    if (user?.isVerified) {
      navigate('/dashboard');
    }
    if (!user?.email) {
      navigate('/login');
    }
  }, [user, navigate]);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) {
      toast.error('Please enter the OTP code');
      return;
    }
    setLoading(true);
    try {
      const updatedUser = await verifyEmailOTP(user!.email, token.toString());
      setUser(updatedUser);
      toast.success('Verification successful!');

      // Redirect to dashboard after successful verification
      navigate('/dashboard');
    } catch (error) {
      toast.error(`${error}`);
    } finally {
      setLoading(false);
      setToken(undefined);
    }
  };

  const handleResend = async () => {
    setCanResend(false);
    try {
      await resendVerificationCode(user!.email);
      toast.success('Verification code sent to mail!');

      setCountdown(120);

      const countdownInterval = setInterval(() => {
        setCountdown((prevCountdown) => {
          if (prevCountdown === 1) {
            clearInterval(countdownInterval);
            setCanResend(true);
          }
          return prevCountdown - 1;
        });
      }, 1000);
    } catch (error) {
      toast.error(`${error}`);
    }
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? `0${remainingSeconds}` : remainingSeconds}`;
  };

  return (
    <AuthLayout
      headerText="Verify your email"
      subtitleText="We will need to verify your email to complete registration "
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
          <form onSubmit={handleVerify} className="w-full">
            <div className="grid place-content-center">
              <InputOtp
                value={token}
                onChange={(e) => setToken(e.value as number | undefined)}
                integerOnly
              />
            </div>

            <Button
              variant="primary"
              type="submit"
              loading={loading}
              className="mt-12 w-full py-4"
            >
              Proceed
            </Button>
            <p className="my-6 cursor-default text-sm font-medium text-accent">
              Didn't receive code?{' '}
              {canResend ? (
                <span className="cursor-pointer text-primary" onClick={handleResend}>
                  click here
                </span>
              ) : (
                <span className="text-primary">Resend in {formatTime(countdown)}</span>
              )}
            </p>

            <div className="flex cursor-pointer flex-row items-center justify-center gap-2 text-xs">
              <img src={ArrowIcon} />
              <Link to={'/login'} className="">
                Go back to login
              </Link>
            </div>
          </form>
        )}
      </main>
    </AuthLayout>
  );
}
