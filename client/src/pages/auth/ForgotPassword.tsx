import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import AuthLayout from './AuthLayout';

const ForgotPassword = () => {
  return (
    <AuthLayout
      headerText="Forgot Password"
      subtitleText="Kindly provide your email, a link will be sent to you to change your password"
      showAuthSlider={false}
    >
      <div className="p-2 md:p-6">
        <main className="mt-8 w-full">
          <article className="flex w-full flex-col items-start">
            <h6 className="text-sm font-medium">Enter Email</h6>
            <Input type="email" placeholder="Omitoyinayomide20@gmail.com" />
          </article>
          <Button variant="primary" className="mt-12 w-full py-4">
            Proceed
          </Button>
        </main>
      </div>
    </AuthLayout>
  );
};

export default ForgotPassword;
