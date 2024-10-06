import logo from '../../assets/logo.svg';
import SuccessIcon from '@/assets/svg/success.svg';

const Success = () => {
  return (
    <div className="mx-auto flex w-full flex-col items-center sm:p-8 md:p-12 lg:w-1/2 lg:px-24">
      <header>
        <img src={logo} alt="Logo" className="mx-auto mb-8 h-6 sm:h-8 md:h-12" />
      </header>
      <main className="mt-8 w-full">
        <img className="mx-auto" src={SuccessIcon} draggable={false} />
        <h2 className="mt-28 text-center text-xl font-semibold sm:text-3xl xl:text-4xl">
          Reset Link Sent!
        </h2>
        <p className="mb-10 text-center text-accent max-sm:text-sm">
          Password reset link has been sent to your email, please kindly check your mail
          account.
        </p>
      </main>
    </div>
  );
};

export default Success;
