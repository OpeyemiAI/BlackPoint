import EyeIcon from '@/assets/svg/eye.svg';
import GoogleIcon from '@/assets/svg/google.svg';
import AuthLayout from './AuthLayout';
import Input from '@/components/ui/Input';
import { Link, useNavigate } from 'react-router-dom';
import Button from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';
import { useState } from 'react';

export default function Signup() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async () => {
    try {
      setError('');
      await login(email, password);
      navigate('/home');
    } catch (err) {
      setError(`Login failed. Please check your credentials, ${err}`);
    }
  };

  return (
    <AuthLayout
      headerText="Get Started with Blackpoint"
      subtitleText="Trade currencies easily starting from now!"
    >
      <main className="pb-6">
        <div className="flex flex-col gap-2">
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
        </div>

        {error && <p className="mt-2 text-sm text-red-500">{error}</p>}

        <Button variant="primary" className="mt-6 w-full py-4" onClick={handleLogin}>
          Sign In
        </Button>
        <div className="my-8 flex w-full flex-row items-center gap-8">
          <div className="h-0.5 flex-1 bg-muted-foreground"></div>
          <p className="cursor-default text-muted-foreground">Or sign in with</p>
          <div className="h-0.5 flex-1 bg-muted-foreground"></div>
        </div>

        <div className="mb-4 flex w-full cursor-pointer flex-row items-center justify-center gap-2 rounded-md border-2 border-muted-foreground py-3 text-muted-foreground duration-300 hover:border-primary hover:text-primary">
          <img src={GoogleIcon} />
          <p className="font-medium">Google</p>
        </div>

        <p className="cursor-default text-sm font-medium text-gray-500">
          Don't have an account?{' '}
          <Link to={'/signup'} className="text-primary duration-150 hover:opacity-80">
            Register here
          </Link>
        </p>
      </main>
    </AuthLayout>
  );
}
