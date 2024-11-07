import EyeIcon from '@/assets/svg/eye.svg';
import GoogleIcon from '@/assets/svg/google.svg';
import AuthLayout from './AuthLayout';
import Input from '@/components/ui/Input';
import { Link, useNavigate } from 'react-router-dom';
import Button from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';
import { useState } from 'react';
import { toast } from 'react-toastify';

export default function Login() {
  const navigate = useNavigate();
  const { login, googleLogin } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.MouseEvent<HTMLButtonElement>) => {
    setError('');
    e.preventDefault();

    if (!email || !password) {
      setError('All fields are required');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      const { user } = await login(email, password);
      if (user.isAdmin) navigate('/admin');
      else navigate('/home');
    } catch (err) {
      toast.error(`${err}`);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      await googleLogin();
    } catch (err) {
      toast.error(`${err}`);
      // setError(`Google login failed. Please try again. ${err}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      headerText="Get Started with Blackpoint"
      subtitleText="Trade currencies easily starting from now!"
    >
      <main className="pb-6">
        <form className="flex flex-col gap-2">
          <article className="flex flex-col items-start">
            <h6 className="text-sm font-medium">Email</h6>
            <Input
              type="email"
              placeholder="johndoe@email.com"
              onChange={(e) => setEmail(e.target.value)}
            />
          </article>

          <article className="flex flex-col items-start">
            <h6 className="text-sm font-medium">Password</h6>
            <Input
              placeholder="*********"
              type="password"
              icon={EyeIcon}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete=""
            />
          </article>
          <div className="grid place-content-end">
            <Link
              to={'/forgot-password'}
              className="text-sm font-medium text-primary duration-150 hover:opacity-80"
            >
              Forgot password?
            </Link>
          </div>

          {error && <p className="mt-2 text-sm text-red-500">{error}</p>}

          <Button
            variant="primary"
            className="mt-6 w-full py-4"
            onClick={handleLogin}
            loading={loading}
          >
            Sign In
          </Button>
        </form>
        <div className="my-8 flex w-full flex-row items-center gap-8">
          <div className="h-0.5 flex-1 bg-muted-foreground"></div>
          <p className="cursor-default text-muted-foreground">Or sign in with</p>
          <div className="h-0.5 flex-1 bg-muted-foreground"></div>
        </div>

        <Button
          variant="secondary"
          onClick={handleGoogleLogin}
          className="flex-center w-full gap-2 font-medium"
          disabled={loading}
          // className="mb-4 flex w-full cursor-pointer flex-row items-center justify-center gap-2 rounded-md border-2 border-muted-foreground py-3 text-muted-foreground duration-300 hover:border-primary hover:text-primary"
        >
          <img src={GoogleIcon} />
          Google
        </Button>

        <p className="mt-4 cursor-default text-sm font-medium text-gray-500">
          Don't have an account?{' '}
          <Link to={'/signup'} className="text-primary duration-150 hover:opacity-80">
            Register here
          </Link>
        </p>
      </main>
    </AuthLayout>
  );
}
