import { Link } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import EyeIcon from '@/assets/svg/eye.svg';
import GoogleIcon from '@/assets/svg/google.svg';

export default function Signup() {
  return (
    <AuthLayout
      headerText="Get Started with Blackpoint"
      subtitleText="Trade currencies easily starting from now!"
    >
      <main className="pb-6">
        <div className="flex flex-col gap-2">
          <article className="flex flex-col items-start">
            <h6 className="text-sm font-medium">Name</h6>
            <Input type="name" placeholder="Omitoyin Dav" />
          </article>

          <article className="flex flex-col items-start">
            <h6 className="text-sm font-medium">Email</h6>
            <Input type="email" placeholder="Omitoyinayomide20@gmail.com" />
          </article>

          <article className="flex flex-col items-start">
            <h6 className="text-sm font-medium">Password</h6>
            <Input
              placeholder="Omitoyinayomide20@gmail.com"
              icon={EyeIcon}
              type="password"
            />
          </article>
        </div>

        <Button variant="primary" className="mt-12 w-full py-4">
          Create account
        </Button>
        <div className="my-8 flex w-full flex-row items-center gap-8">
          <div className="h-0.5 flex-1 bg-muted-foreground"></div>
          <p className="cursor-default text-muted-foreground">Or register with</p>
          <div className="h-0.5 flex-1 bg-muted-foreground"></div>
        </div>

        <div className="mb-4 flex w-full cursor-pointer flex-row items-center justify-center gap-2 rounded-md border-2 border-muted-foreground py-3 text-muted-foreground duration-300 hover:border-primary hover:text-primary">
          <img src={GoogleIcon} />
          <p className="font-medium">Google</p>
        </div>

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
