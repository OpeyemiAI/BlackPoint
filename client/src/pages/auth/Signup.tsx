import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ParsedCountry, PhoneInput } from 'react-international-phone';
import AuthLayout from './AuthLayout';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { useAuth } from '@/hooks/useAuth';
import Label from '@/components/ui/Label';
import { toast } from 'react-toastify';
import 'react-international-phone/style.css';

export default function Signup() {
  const { signup } = useAuth(); // Add signup and oauthLogin from context
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phoneNumber: '',
    country: '',
  });

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    setError('');
    e.preventDefault();

    const { firstName, lastName, email, password, phoneNumber, country } = formData;

    if (!firstName || !lastName || !email || !password || !phoneNumber || !country) {
      setError('All fields are required');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);

    try {
      await signup({ firstName, lastName, email, password, phoneNumber, country });
      navigate('/verify');
    } catch (err) {
      toast.error(`${err}`);
    }
    setLoading(false);
  };

  // const handleGoogleLogin = async () => {
  //   try {
  //     await googleLogin();
  //   } catch (err) {
  //     setError(`Google login failed. Please try again. ${err}`);
  //   }
  // };

  return (
    <AuthLayout
      headerText="Get Started with Blackpoint"
      subtitleText="Trade currencies easily starting from now!"
    >
      <main className="mx-auto max-w-3xl pb-6">
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-2 text-start">
            <Label text="First Name" id="firstName" className="text-sm font-medium">
              <Input
                id="firstName"
                name="firstName"
                type="text"
                placeholder="Enter FirstName"
                value={formData.firstName}
                onChange={handleChange}
              />
            </Label>

            <Label text="Last Name" id="lastName" className="text-sm font-medium">
              <Input
                id="lastName"
                name="lastName"
                type="text"
                placeholder="Enter LastName"
                value={formData.lastName}
                onChange={handleChange}
              />
            </Label>

            <Label text="Email" id="email" className="text-sm font-medium">
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="name@gmail.com"
                value={formData.email}
                onChange={handleChange}
              />
            </Label>

            <Label text="Phone Number" id="phone" className="text-sm font-medium">
              <PhoneInput
                name="phone"
                defaultCountry="ng"
                placeholder="+234 800000000"
                value={formData.phoneNumber}
                onChange={(phone, meta: { country: ParsedCountry }) => {
                  formData.country = meta.country.name;
                  formData.phoneNumber = phone;
                }}
              />
            </Label>

            <Label text="Password" id="password" className="text-sm font-medium">
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="*********"
                value={formData.password}
                onChange={handleChange}
              />
            </Label>

            <Label
              text="Confirm password"
              id="confirmPassword"
              className="text-sm font-medium"
            >
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                placeholder="*********"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </Label>
          </div>

          {error && <p className="mt-2 text-sm text-red-500">{error}</p>}

          <Button
            variant="primary"
            type="submit"
            className="mt-12 w-full py-4"
            loading={loading}
          >
            Create account
          </Button>
        </form>
        {/* <div className="my-8 flex w-full flex-row items-center gap-8">
          <div className="h-0.5 flex-1 bg-muted-foreground"></div>
          <p className="cursor-default text-muted-foreground">Or register with</p>
          <div className="h-0.5 flex-1 bg-muted-foreground"></div>
        </div> */}

        {/* <Button
          variant="secondary"
          onClick={handleGoogleLogin}
          className="flex-center w-full gap-2 font-medium"
          disabled={loading}
        >
          <img src={GoogleIcon} />
          Google
        </Button> */}

        <p className="mt-4 cursor-default text-sm font-medium text-gray-500">
          Already have an account?{' '}
          <Link to={'/login'} className="text-primary duration-150 hover:opacity-80">
            Sign in here
          </Link>
        </p>
      </main>
    </AuthLayout>
  );
}
