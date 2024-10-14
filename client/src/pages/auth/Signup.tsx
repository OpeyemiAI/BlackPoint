import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import EyeIcon from '@/assets/svg/eye.svg';
import GoogleIcon from '@/assets/svg/google.svg';
import { useAuth } from '@/context/useAuth';
import Label from '@/components/ui/Label';
import { signup } from '@/api/auth';

export default function Signup() {
  const { googleLogin } = useAuth(); // Add signup and oauthLogin from context
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  });

  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { firstName, lastName, email, password } = formData;

    if (!firstName || !lastName || !email || !password) {
      setError('All fields are required');
      return;
    }

    try {
      await signup({
        firstName,
        lastName,
        email,
        password,
      });
      navigate('/dashboard'); // Redirect to the dashboard or another page after successful signup
    } catch (err) {
      setError(`Signup failed. Please try again. ${err}`);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await googleLogin();
    } catch (err) {
      setError(`Google login failed. Please try again. ${err}`);
    }
  };

  return (
    <AuthLayout
      headerText="Get Started with Blackpoint"
      subtitleText="Trade currencies easily starting from now!"
    >
      <main className="pb-6">
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-2 text-start">
            <Label text="First Name" id="firstName" className="text-sm font-medium">
              <Input
                id="firstName"
                name="firstName"
                type="text"
                placeholder="David"
                value={formData.firstName}
                onChange={handleChange}
              />
            </Label>

            <Label text="Last Name" id="lastName" className="text-sm font-medium">
              <Input
                id="lastName"
                name="lastName"
                type="text"
                placeholder="Omitoyin"
                value={formData.lastName}
                onChange={handleChange}
              />
            </Label>

            <Label text="Email" id="email" className="text-sm font-medium">
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="omitoyinayomide20@gmail.com"
                value={formData.email}
                onChange={handleChange}
              />
            </Label>

            <Label text="Password" id="password" className="text-sm font-medium">
              <Input
                id="password"
                name="password"
                icon={EyeIcon}
                type="password"
                value={formData.password}
                onChange={handleChange}
              />
            </Label>
          </div>

          {error && <p className="mt-2 text-sm text-red-500">{error}</p>}

          <Button variant="primary" type="submit" className="mt-12 w-full py-4">
            Create account
          </Button>
        </form>
        <div className="my-8 flex w-full flex-row items-center gap-8">
          <div className="h-0.5 flex-1 bg-muted-foreground"></div>
          <p className="cursor-default text-muted-foreground">Or register with</p>
          <div className="h-0.5 flex-1 bg-muted-foreground"></div>
        </div>

        <Button
          variant="secondary"
          onClick={handleGoogleLogin}
          className="flex-center w-full gap-2 font-medium"
        >
          <img src={GoogleIcon} />
          Google
        </Button>

        <p className="cursor-default text-sm font-medium text-gray-500">
          Already have an account?{' '}
          <Link to={'/login'} className="text-primary duration-150 hover:opacity-80">
            Sign in here
          </Link>
        </p>
      </main>
    </AuthLayout>
  );
}
