import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import EyeIcon from '@/assets/svg/eye.svg';
import AuthLayout from './AuthLayout';
import { toast } from 'react-toastify';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import { resetPassword } from '@/api/auth';
import Label from '@/components/ui/Label';

const ChangePassword = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token'); // Extract token from URL
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      await resetPassword(token!, newPassword);
      toast.success('Password successfully changed');
      navigate('/login');
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      toast.error('Invalid or expired reset link');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      headerText="Change Password"
      subtitleText="Kindly select a strong password combination to secure your account"
      showAuthSlider={false}
    >
      <div className="p-2 md:p-6">
        <form onSubmit={handleSubmit} className="mt-8 w-full text-left">
          <Label text="New Password" id="newPassword" className="text-sm font-medium">
            <Input
              type="password"
              id="newPassword"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="****************"
              icon={EyeIcon}
              required
            />
          </Label>

          <Label
            text="Confirm New Password"
            id="confirmPassword"
            className="text-sm font-medium"
          >
            <Input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="****************"
              icon={EyeIcon}
              required
            />
          </Label>
          <Button
            variant="primary"
            type="submit"
            loading={loading}
            className="mt-12 w-full py-4"
          >
            Change Password
          </Button>
        </form>
      </div>
      <Link to="/forgot-password" className="mt-4 block text-center text-sm text-primary">
        Reset link expired? Request a new one
      </Link>
    </AuthLayout>
  );
};

export default ChangePassword;
