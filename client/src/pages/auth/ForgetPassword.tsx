import Input from '@/components/ui/Input';
import logo from '../../assets/logo.svg';
import Button from '@/components/ui/Button';

const ForgetPassword = () => {
  return (
    <div className="mx-auto flex w-full flex-col items-center sm:p-8 md:p-12 lg:w-1/2 lg:px-24">
      <header>
        <img src={logo} alt="Logo" className="mx-auto mb-8 h-6 sm:h-8 md:h-12" />
        <h2 className="mt-28 text-center text-xl font-semibold sm:text-3xl xl:text-4xl">
          Forget Password
        </h2>
        <p className="mb-10 text-center text-accent max-sm:text-sm">
          Kindly provide your email, a link will be sent to you to change your password
        </p>
      </header>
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
  );
};

export default ForgetPassword;
