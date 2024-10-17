import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import AuthLayout from './AuthLayout';
import { useState } from 'react';
import { forgotPassword } from '@/api/auth';
import { toast } from 'react-toastify';
import Label from '@/components/ui/Label';
import { useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevent the form from refreshing the page
    setLoading(true);

    try {
      await forgotPassword(email);
      navigate('/success');
    } catch (err) {
      toast.error(`${err}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      headerText="Forgot Password"
      subtitleText="Kindly provide your email, a link will be sent to you to change your password"
      showAuthSlider={false}
    >
      <div className="p-2 md:p-6">
        <form onSubmit={handleSubmit} className="mt-8 w-full">
          <Label text="Enter Email" id="email" className="text-sm font-medium">
            <Input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="omitoyinayomide20@gmail.com"
              required
            />
          </Label>

          <Button
            variant="primary"
            type="submit"
            className="mt-12 w-full py-4"
            loading={loading}
          >
            Proceed
          </Button>
        </form>
      </div>
    </AuthLayout>
  );
};

export default ForgotPassword;
