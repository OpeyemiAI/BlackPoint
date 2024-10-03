import Logo from '@/assets/logo-main.png';
import Button from '@/components/ui/Button';
import HeroImg from '@/assets/hero.png';
import User from '@/assets/svg/profile.svg';
import { AvatarGroup } from 'primereact/avatargroup';
import { Avatar } from 'primereact/avatar';

export default function LandingPage() {
  return (
    <div className="my-6">
      <nav className="flex flex-row items-center justify-between px-8 md:px-16">
        <img src={Logo} alt="Blackpoint" />

        <ul className="hidden flex-row gap-12 font-medium text-primary-foreground md:flex">
          <li className="text-primary">Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
        </ul>
        <div className="hidden flex-row gap-4 md:flex">
          <Button className="px-12 text-secondary-foreground" variant="secondary">
            Sign In
          </Button>
          <Button className="px-12" variant="primary">
            Sign Up
          </Button>
        </div>
      </nav>

      <main className="relative mt-16 flex flex-col items-center justify-between px-8 md:flex-row md:items-baseline md:px-16">
        <div className="max-w-[530px] py-4">
          <h1 className="text-6xl font-semibold">
            Elevate your Trading Experience with{' '}
            <span className="text-primary">Blackpoint</span>
          </h1>
          <p className="mt-2 max-w-[400px] text-sm text-accent">
            Elevate your Trading Experience with Blackpoint Elevate your Trading
            Experience with Blackpoint Elevate your Trading Experience with Blackpoint
          </p>

          <div className="mt-8 flex flex-row items-center gap-2">
            <Button className="px-16 py-3" variant="primary">
              Get Started
            </Button>
            <AvatarGroup>
              <Avatar
                image="https://primefaces.org/cdn/primereact/images/avatar/amyelsner.png"
                size="large"
                shape="circle"
              />
              <Avatar
                image="https://primefaces.org/cdn/primereact/images/avatar/amyelsner.png"
                size="large"
                shape="circle"
              />
              <Avatar
                image="https://primefaces.org/cdn/primereact/images/avatar/amyelsner.png"
                size="large"
                shape="circle"
              />
              <Avatar
                image="https://primefaces.org/cdn/primereact/images/avatar/amyelsner.png"
                size="large"
                shape="circle"
              />
            </AvatarGroup>
          </div>
        </div>
        <img
          className="md:w96 right-0 -z-10 w-full max-w-[500px] md:absolute"
          src={HeroImg}
        />
      </main>

      <section className="mt-36 flex w-full flex-row justify-evenly overflow-hidden bg-primary py-20">
        <img src={Logo} alt="Blackpoint" />
        <img src={Logo} alt="Blackpoint" />
        <img src={Logo} alt="Blackpoint" />
        <img src={Logo} alt="Blackpoint" />
      </section>

      <section className="mt-12">
        <header className="grid w-full place-items-center">
          <h3 className="text-3xl font-medium text-primary-foreground">
            Enhanced Trading Features For Efficiency
          </h3>
          <p className="max-w-[500px] text-center text-sm text-accent">
            Elevate your Trading Experience with Blackpoint Elevate your Trading
            Experience with Blackpoint Elevate your Trading Experience with Blackpoint{' '}
          </p>
        </header>

        <div className="flex flex-row justify-evenly gap-24 px-8 py-12 md:px-16">
          <div className="h-fit flex-1 rounded-md bg-[#F1F1F1] p-6">
            <div className="mb-2 h-16 w-16 rounded-md bg-primary"></div>
            <h4 className="text-lg font-medium text-primary-foreground">
              Secured trading environment
            </h4>
            <p className="mt-1 text-sm text-accent">
              Elevate your Trading Experience with Blackpoint Elevate your Trading
              Experience with Blackpoint Elevate your Trading Experience with Blackpoint
            </p>

            <div className="mt-6 text-sm font-medium text-primary">
              <p>Learn more</p>
            </div>
          </div>
          <div className="h-fit flex-1 rounded-md bg-secondary-foreground p-6 text-white">
            <div className="mb-2 h-16 w-16 rounded-md bg-white"></div>
            <h4 className="text-lg font-medium text-primary-foreground">
              High rate for currency trade
            </h4>
            <p className="mt-1 text-sm text-accent">
              Elevate your Trading Experience with Blackpoint Elevate your Trading
              Experience with Blackpoint Elevate your Trading Experience with Blackpoint
            </p>
            <div className="mt-6 text-sm font-medium text-accent-foreground">
              <p>Learn more</p>
            </div>
          </div>
          <div className="h-fit flex-1 rounded-md bg-[#F1F1F1] p-6">
            <div className="mb-2 h-16 w-16 rounded-md bg-primary"></div>

            <h4 className="text-lg font-medium text-primary-foreground">
              Chat system for traders
            </h4>
            <p className="mt-1 text-sm text-accent">
              Elevate your Trading Experience with Blackpoint Elevate your Trading
              Experience with Blackpoint Elevate your Trading Experience with Blackpoint
            </p>
            <div className="mt-6 text-sm font-medium text-primary">
              <p>Learn more</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
