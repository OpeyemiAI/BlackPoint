import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import EyeIcon from '@/assets/svg/eye.svg';
import AuthLayout from './AuthLayout';

const ChangePassword = () => {
  return (
    <AuthLayout
      headerText="Change Password"
      subtitleText="Kindly select a strong password combination to secure your account"
      showAuthSlider={false}
    >
      <div className="p-2 md:p-6">
        <main className="mt-8 w-full">
          <article className="flex w-full flex-col items-start">
            <h6 className="text-sm font-medium">New Password</h6>
            <Input type="password" placeholder="****************" icon={EyeIcon} />
          </article>
          <article className="w-ful mt-2 flex flex-col items-start">
            <h6 className="text-sm font-medium">Confirm New Password</h6>
            <Input type="password" placeholder="****************" icon={EyeIcon} />
          </article>
          <Button variant="primary" className="mt-12 w-full py-4">
            Change Password
          </Button>
        </main>
      </div>
    </AuthLayout>
  );
};

export default ChangePassword;
