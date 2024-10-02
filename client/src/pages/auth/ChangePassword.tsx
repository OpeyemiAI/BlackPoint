import Input from '@/components/ui/Input';
import logo from '../../assets/logo.svg';
import Button from '@/components/ui/Button';
import EyeIcon from '@/assets/svg/eye.svg';

const ChangePassword = () => {
  return (
    <div className="mx-auto flex w-full flex-col items-center sm:p-8 md:p-12 lg:w-1/2 lg:px-24">
      <header>
        <img src={logo} alt="Logo" className="mx-auto mb-8 h-6 sm:h-8 md:h-12" />
        <h2 className="mt-28 text-center text-xl font-semibold sm:text-3xl xl:text-4xl">
          Change Password
        </h2>
        <p className="mb-10 text-center text-accent max-sm:text-sm">
          Kindly select a strong password combination to secure your account
        </p>
      </header>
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
  );
};

export default ChangePassword;
