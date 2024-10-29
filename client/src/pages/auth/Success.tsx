import { Link, useNavigate } from 'react-router-dom';
import logo from '../../assets/logo.svg';
import SuccessIcon from '@/assets/svg/success.svg';
import { useEffect } from 'react';

const Success = () => {
  // TODO: Use location hook so this page could be used in different ways.
  //   const { state } = useLocation();
  const state = {
    header: 'Reset Link Sent!',
    message:
      'Password reset link has been sent to your email, please kindly check your mail account.',
  };
  const navigate = useNavigate();

  useEffect(() => {
    if (!state)
      navigate('/not-found', {
        replace: true,
      });
  }, [state]);

  return (
    <div className="mx-auto flex h-[100dvh] w-full flex-col items-center justify-center overflow-y-auto px-2 py-8 sm:p-8 md:p-12 lg:w-1/2 lg:px-16">
      <Link to={'/'}>
        <img src={logo} alt="Logo" className="mx-auto mb-8 h-8 md:h-12" />
      </Link>
      <main className="mt-8 w-full flex-1">
        <img className="mx-auto h-48 md:h-64" src={SuccessIcon} draggable={false} />
        <h2 className="mt-28 text-center text-xl font-semibold sm:text-3xl xl:text-4xl">
          {state.header}
        </h2>
        <p className="mb-10 text-center text-accent max-sm:text-sm">{state.message}</p>
      </main>
    </div>
  );
};

export default Success;
