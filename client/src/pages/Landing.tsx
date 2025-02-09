import LogoGray from '@/assets/svg/landing-page/Logo-gray.svg';
import Button from '@/components/ui/Button';
import HeroImg from '@/assets/hero.png';

import Faq from '@/components/main/Main/Faq';
import HowItWorks from '@/components/main/Main/How-it-works';
import Testimonials from '@/components/main/Main/Testimonials';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <>
      <div className="mb-12">
        {/* Nav Bar */}
        {/* <Navbar /> */}

        {/* HERO */}
        <main className="relative mt-8 flex flex-col items-center justify-between px-8 sm:mt-16 md:flex-row md:items-baseline md:px-12 lg:px-16">
          <div className="max-w-[530px] py-4">
            <h1 className="text-2xl font-semibold sm:text-4xl lg:text-6xl">
            Discover the Power of Peer-to-Peer Exchange with {' '}
              <span className="text-primary">Blackpoint</span>
            </h1>
            <p className="mt-2 max-w-[400px] text-sm text-accent">
            Blackpoint is a decentralized peer-to-peer (P2P) marketplace that allows traders to effortlessly buy and sell fiat currencies, cryptocurrencies, digital assets, virtual goods, and more. Transactions are conducted directly between buyers and sellers, eliminating the need for intermediaries or third-party involvement. Start trading with Blackpoint today and enjoy a seamless, secure, and reliable platform designed to meet all your exchange needs.
            </p>

            <div className="mt-8 flex flex-row items-center gap-2">
              <Link to={'/login'}>
                <Button variant="primary" className="px-8 py-3">
                  Get Started
                </Button>
              </Link>
              {/* <AvatarGroup className="flex -space-x-4 overflow-hidden">
                <Avatar
                  image="https://primefaces.org/cdn/primereact/images/avatar/amyelsner.png"
                  size="large"
                  shape="circle"
                />
                <Avatar
                  image="https://primefaces.org/cdn/primereact/images/avatar/amyelsner.png"
                  size="large"
                  shape="circle"
                  className="-m-3"
                />
                <Avatar
                  image="https://primefaces.org/cdn/primereact/images/avatar/amyelsner.png"
                  size="large"
                  shape="circle"
                  className="-m-3"
                />
                <Avatar
                  image="https://primefaces.org/cdn/primereact/images/avatar/amyelsner.png"
                  size="large"
                  shape="circle"
                  className="-m-3"
                />
              </AvatarGroup> */}
            </div>
          </div>
          <img
            className="right-0 -z-10 mt-8 w-full max-w-[400px] md:absolute md:mt-0 md:w-96 md:max-w-[500px] lg:w-fit"
            src={HeroImg}
          />
        </main>

        {/* BlackPoint Banner */}
        <section className="mt-36 flex w-full flex-row justify-evenly gap-12 overflow-hidden bg-primary py-20 md:py-16">
          <img src={LogoGray} className="md:w-48" alt="Blackpoint" />
          <img src={LogoGray} className="md:w-48" alt="Blackpoint" />
          <img src={LogoGray} className="md:w-48" alt="Blackpoint" />
          <img src={LogoGray} className="md:w-48" alt="Blackpoint" />
        </section>

        {/* Features */}
        <section className="mt-12 px-4">
          <header className="grid w-full place-items-center">
            <h3 className="text-center text-3xl font-medium text-primary-foreground">
              Advanced Trading Features for Maximum Efficiency
            </h3>
            <p className="max-w-[500px] text-center text-sm text-accent">
            Blackpoint offers advanced trading features designed to deliver a secure, efficient, and cost-effective way to exchange fiat currencies and digital assets.{' '}
            </p>
          </header>

          <div className="flex flex-col justify-evenly gap-6 px-8 py-12 md:flex-row md:gap-6 md:px-4 lg:gap-20 lg:px-16">
            <div className="h-fit flex-1 rounded-md bg-[#F1F1F1] p-6 transition-all duration-300 hover:scale-105 hover:bg-[#e1e1e1]">
              <div className="mb-2 grid h-16 w-16 place-content-center rounded-md bg-primary">
                <svg
                  width="39"
                  height="39"
                  viewBox="0 0 39 39"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9.75 16.25V13C9.75 7.62125 11.375 3.25 19.5 3.25C27.625 3.25 29.25 7.62125 29.25 13V16.25"
                    stroke="white"
                    stroke-width="3"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M19.5 30.0625C21.7437 30.0625 23.5625 28.2437 23.5625 26C23.5625 23.7563 21.7437 21.9375 19.5 21.9375C17.2563 21.9375 15.4375 23.7563 15.4375 26C15.4375 28.2437 17.2563 30.0625 19.5 30.0625Z"
                    stroke="white"
                    stroke-width="3"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M27.625 35.75H11.375C4.875 35.75 3.25 34.125 3.25 27.625V24.375C3.25 17.875 4.875 16.25 11.375 16.25H27.625C34.125 16.25 35.75 17.875 35.75 24.375V27.625C35.75 34.125 34.125 35.75 27.625 35.75Z"
                    stroke="white"
                    stroke-width="3"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
              <h4 className="text-lg font-medium text-primary-foreground">
                Secured trading environment
              </h4>
              <p className="mt-1 text-sm text-accent">
              At Blackpoint, we are committed to providing a secure trading environment where users have complete control over their transactions. Our platform is designed with the highest standards of security to ensure the safety and privacy of our users.
              </p>

              {/* <div className="mt-6 flex flex-row gap-2 text-sm font-medium text-primary">
                <p>Learn more</p>
                <img src={ArrowPrimaryIcon} />
              </div> */}
            </div>
            <div className="h-fit flex-1 rounded-md bg-secondary-foreground p-6 text-white transition-all duration-300 hover:scale-105 hover:bg-[#6f45e3]">
              <div className="mb-2 grid h-16 w-16 place-content-center rounded-md bg-[#352E47]">
                <svg
                  width="39"
                  height="39"
                  viewBox="0 0 39 39"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M31.363 12.87V21.2388C31.363 26.2438 28.5031 28.3887 24.2131 28.3887H9.92929C9.19804 28.3887 8.49929 28.3238 7.84929 28.1775C7.44304 28.1125 7.05305 27.9988 6.69555 27.8688C4.25805 26.9588 2.7793 24.8463 2.7793 21.2388V12.87C2.7793 7.86497 5.63929 5.72003 9.92929 5.72003H24.2131C27.8531 5.72003 30.4693 7.26377 31.168 10.79C31.2818 11.44 31.363 12.1062 31.363 12.87Z"
                    stroke="white"
                    stroke-width="3"
                    stroke-miterlimit="10"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M36.2403 17.7452V26.114C36.2403 31.119 33.3803 33.2639 29.0903 33.2639H14.8066C13.6041 33.2639 12.5153 33.1015 11.5728 32.744C9.63908 32.029 8.32281 30.5502 7.85156 28.1777C8.50156 28.324 9.20031 28.3889 9.93156 28.3889H24.2153C28.5053 28.3889 31.3653 26.244 31.3653 21.239V12.8702C31.3653 12.1064 31.3003 11.424 31.1703 10.7902C34.2578 11.4402 36.2403 13.6177 36.2403 17.7452Z"
                    stroke="white"
                    stroke-width="3"
                    stroke-miterlimit="10"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M17.0596 21.3523C19.4289 21.3523 21.3496 19.4316 21.3496 17.0623C21.3496 14.693 19.4289 12.7723 17.0596 12.7723C14.6903 12.7723 12.7695 14.693 12.7695 17.0623C12.7695 19.4316 14.6903 21.3523 17.0596 21.3523Z"
                    stroke="white"
                    stroke-width="3"
                    stroke-miterlimit="10"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M7.76758 13.4875V20.6375"
                    stroke="white"
                    stroke-width="3"
                    stroke-miterlimit="10"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M26.3613 13.488V20.638"
                    stroke="white"
                    stroke-width="3"
                    stroke-miterlimit="10"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
              <h4 className="text-lg font-medium text-primary-foreground">
               Get the Best Rates for p2p Trading
              </h4>
              <p className="mt-1 text-sm text-[#E5E5E5]">
              With Blackpoint, you can access some of the most competitive rates in p2p trading. Our platform connects you with real-time offers, ensuring that you always get the best value for your trades.
              </p>
              {/* <div className="mt-6 flex flex-row gap-2 text-sm font-medium text-white">
                <p>Learn more</p>
                <img src={ArrowIcon} />
              </div> */}
            </div>
            <div className="h-fit flex-1 rounded-md bg-[#F1F1F1] p-6 transition-all duration-300 hover:scale-105 hover:bg-[#e1e1e1]">
              <div className="mb-2 grid h-16 w-16 place-content-center rounded-md bg-primary">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 30 30"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2.5 10.625C2.5 6.25 5 4.375 8.75 4.375H21.25C25 4.375 27.5 6.25 27.5 10.625V19.375C27.5 23.75 25 25.625 21.25 25.625H8.75"
                    stroke="white"
                    stroke-width="3"
                    stroke-miterlimit="10"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M21.25 11.25L17.3375 14.375C16.05 15.4 13.9375 15.4 12.65 14.375L8.75 11.25"
                    stroke="white"
                    stroke-width="3"
                    stroke-miterlimit="10"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M2.5 20.625H10"
                    stroke="white"
                    stroke-width="3"
                    stroke-miterlimit="10"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M2.5 15.625H6.25"
                    stroke="white"
                    stroke-width="3"
                    stroke-miterlimit="10"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>

              <h4 className="text-lg font-medium text-primary-foreground">
                Real-Time Chat for Seamless Trader Communication
              </h4>
              <p className="mt-1 text-sm text-accent">
                Our real-time chat feature allows traders to connect instantly, making it
                easy to negotiate deals, clarify terms, and build trust—all within the
                platform. This seamless communication tool enhances the trading
                experience, helping you make informed decisions quickly and confidently.
              </p>
              {/* <div className="mt-6 flex flex-row gap-2 text-sm font-medium text-primary">
                <p>Learn more</p>
                <img src={ArrowPrimaryIcon} />
              </div> */}
            </div>
          </div>
        </section>

        {/* Faq */}
        <Faq />

        {/* How it works */}
        <HowItWorks />

        {/* Testimonials */}
        <section className="mt-12 bg-[#E5E5E5] px-4 py-8">
          <header className="grid w-full place-items-center">
            <h3 className="text-3xl font-medium text-primary-foreground">
              Users Testimonials
            </h3>
            <p className="max-w-[500px] text-center text-sm text-accent">
              Traders appreciate the competitive rates, secure transactions, and seamless
              trading experience.
            </p>
          </header>

          <Testimonials />
          {/* <div className="relative z-20 mt-12 w-full rounded-md bg-white sm:mx-auto sm:w-3/4 lg:w-3/5">
            <div className="flex flex-col-reverse items-center justify-between rounded-md bg-white p-4 md:flex-row">
              <div className="">
                <span className="text-5xl font-extrabold">“</span>
                <p className="-mt-4 w-full text-lg font-medium text-black sm:w-2/3">
                  “I’ve been using Blackpoint for over a year now and it has completely
                  changed the way i trade currencies for good”
                </p>

                <p className="mt-4 w-full text-sm text-accent-foreground md:w-3/4">
                  Elevate your Trading Experience with Blackpoint Elevate your Trading
                  Experience with Blackpoint Elevate your Trading Experience with
                  Blackpoint
                </p>

                <div className="mt-6">
                  <h6 className="font-semibold">Adejumo Damola</h6>
                  <p className="text-sm font-medium text-accent-foreground">
                    Founder and CEO - HMSTR
                  </p>
                </div>
              </div>

              <div className="h-40 w-56 rounded-sm bg-black"></div>
            </div>

            <div className="absolute -bottom-4 -left-4 -z-10 h-24 w-24 rounded-md bg-primary"></div>
            <div className="absolute -right-4 -top-4 -z-10 h-24 w-24 rounded-md bg-primary"></div>
          </div>

          <div className="mb-4 mt-12 grid grid-flow-col place-content-center items-center gap-1">
            <div className="h-2 w-2 rounded-full bg-[#7C52F4]/40"></div>
            <div className="h-3 w-3 rounded-full bg-white"></div>
            <div className="h-2 w-2 rounded-full bg-[#7C52F4]/40"></div>
          </div> */}
        </section>
      </div>
    </>
  );
}
