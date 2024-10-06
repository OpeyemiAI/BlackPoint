import LogoWhite from '@/assets/logo-white.png';
import LogoGray from '@/assets/svg/landing-page/Logo-gray.svg';
import Button from '@/components/ui/Button';
import { AvatarGroup } from 'primereact/avatargroup';
import { Avatar } from 'primereact/avatar';
import HeroImg from '@/assets/hero.png';
import EmailIcon from '@/assets/svg/landing-page/email.svg';
import MoneyIcon from '@/assets/svg/landing-page/money.svg';
import LockIcon from '@/assets/svg/landing-page/lock.svg';
import ArrowIcon from '@/assets/svg/landing-page/arrow.svg';
import ArrowDownIcon from '@/assets/svg/landing-page/arrow_down.svg';
import ArrowPrimaryIcon from '@/assets/svg/landing-page/arrow_primary.svg';
import StoryOne from '@/assets/svg/landing-page/story_one.svg';
import StoryTwo from '@/assets/svg/landing-page/story_two.svg';
import StoryThree from '@/assets/svg/landing-page/story_three.svg';

import MinusIcon from '@/assets/svg/landing-page/minus.svg';
import AddIcon from '@/assets/svg/landing-page/add.svg';

import { useState } from 'react';
import { Link } from 'react-router-dom';

const faq: { id: number; question: string; answer: string; expanded: boolean }[] = [
  {
    id: 1,
    question: 'Is there a free plan available?',
    answer:
      'Lorem ipsum, dolor sit amet consectetur adipisicing elit. A inventore, labore aliquam consequuntur facilis tenetur odio sapiente voluptatem quibusdam et quaerat, doloribus fuga at vel tempore reprehenderit provident quasi! Blanditiis fuga cum ipsam distinctio cumque rerum illo voluptate iure sint voluptatem, consequuntur ea modi exercitationem molestiae, rem provident omnis at?',
    expanded: true,
  },
  {
    id: 2,
    question: 'Is there a free plan available?',
    answer:
      'Lorem ipsum, dolor sit amet consectetur adipisicing elit. A inventore, labore aliquam consequuntur facilis tenetur odio sapiente voluptatem quibusdam et quaerat, doloribus fuga at vel tempore reprehenderit provident quasi! Blanditiis fuga cum ipsam distinctio cumque rerum illo voluptate iure sint voluptatem, consequuntur ea modi exercitationem molestiae, rem provident omnis at?',
    expanded: false,
  },
  {
    id: 3,

    question: 'Is there a free plan available?',
    answer:
      'Lorem ipsum, dolor sit amet consectetur adipisicing elit. A inventore, labore aliquam consequuntur facilis tenetur odio sapiente voluptatem quibusdam et quaerat, doloribus fuga at vel tempore reprehenderit provident quasi! Blanditiis fuga cum ipsam distinctio cumque rerum illo voluptate iure sint voluptatem, consequuntur ea modi exercitationem molestiae, rem provident omnis at?',
    expanded: false,
  },
];

export default function LandingPage() {
  const [faqs, setFaqs] = useState(faq);
  const [footerItemsExpanded, setFooterItemsExpanded] = useState({
    productPage: false,
    productDetails: false,
    company: false,
  });

  return (
    <div className="mt-6">
      {/* Nav Bar */}
      <nav className="flex flex-row items-center justify-between px-8 md:px-16">
        <Link to={'/'}>
          <img src="./assets/logo.svg" alt="Blackpoint" />
        </Link>

        <ul className="hidden flex-row gap-12 font-medium text-primary-foreground md:flex">
          <li className="text-primary">Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
        </ul>
        <div className="hidden flex-row gap-4 md:flex">
          <Link to={'/login'}>
            <Button className="px-12 text-secondary-foreground" variant="secondary">
              Sign In
            </Button>
          </Link>

          <Link to={'/signup'}>
            <Button className="px-12 py-2.5" variant="primary">
              Sign Up
            </Button>
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <main className="relative mt-8 flex flex-col items-center justify-between px-8 sm:mt-16 md:flex-row md:items-baseline md:px-12 lg:px-16">
        <div className="max-w-[530px] py-4">
          <h1 className="text-2xl font-semibold sm:text-4xl lg:text-6xl">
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
            <AvatarGroup className="flex -space-x-4 overflow-hidden">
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
            </AvatarGroup>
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
            Enhanced Trading Features For Efficiency
          </h3>
          <p className="max-w-[500px] text-center text-sm text-accent">
            Elevate your Trading Experience with Blackpoint Elevate your Trading
            Experience with Blackpoint Elevate your Trading Experience with Blackpoint{' '}
          </p>
        </header>

        <div className="flex flex-col justify-evenly gap-6 px-8 py-12 md:flex-row md:gap-6 md:px-4 lg:gap-20 lg:px-16">
          <div className="h-fit flex-1 rounded-md bg-[#F1F1F1] p-6">
            <div className="mb-2 grid h-16 w-16 place-content-center rounded-md bg-primary">
              <img src={LockIcon} />
            </div>
            <h4 className="text-lg font-medium text-primary-foreground">
              Secured trading environment
            </h4>
            <p className="mt-1 text-sm text-accent">
              Elevate your Trading Experience with Blackpoint Elevate your Trading
              Experience with Blackpoint Elevate your Trading Experience with Blackpoint
            </p>

            <div className="mt-6 flex flex-row gap-2 text-sm font-medium text-primary">
              <p>Learn more</p>
              <img src={ArrowPrimaryIcon} />
            </div>
          </div>
          <div className="h-fit flex-1 rounded-md bg-secondary-foreground p-6 text-white">
            <div className="mb-2 grid h-16 w-16 place-content-center rounded-md bg-[#352E47]">
              <img src={MoneyIcon} />
            </div>
            <h4 className="text-lg font-medium text-primary-foreground">
              High rate for currency trade
            </h4>
            <p className="mt-1 text-sm text-[#E5E5E5]">
              Elevate your Trading Experience with Blackpoint Elevate your Trading
              Experience with Blackpoint Elevate your Trading Experience with Blackpoint
            </p>
            <div className="mt-6 flex flex-row gap-2 text-sm font-medium text-white">
              <p>Learn more</p>
              <img src={ArrowIcon} />
            </div>
          </div>
          <div className="h-fit flex-1 rounded-md bg-[#F1F1F1] p-6">
            <div className="mb-2 grid h-16 w-16 place-content-center rounded-md bg-primary">
              <img src={EmailIcon} />
            </div>

            <h4 className="text-lg font-medium text-primary-foreground">
              Chat system for traders
            </h4>
            <p className="mt-1 text-sm text-accent">
              Elevate your Trading Experience with Blackpoint Elevate your Trading
              Experience with Blackpoint Elevate your Trading Experience with Blackpoint
            </p>
            <div className="mt-6 flex flex-row gap-2 text-sm font-medium text-primary">
              <p>Learn more</p>
              <img src={ArrowPrimaryIcon} />
            </div>
          </div>
        </div>
      </section>

      {/* Faq */}
      <section className="mt-12 bg-primary py-8 pb-12 md:p-8">
        <header className="grid w-full place-items-center">
          <h3 className="text-center text-3xl font-medium text-white">
            Frequently asked questions
          </h3>
          <p className="max-w-[500px] text-center text-sm text-accent-foreground">
            Have Question? We&apos;re here to help
          </p>
        </header>

        <div className="px-4 md:px-8">
          {faqs.map((faq) => {
            const toggleFaq = (id: number) => {
              setFaqs((prev) => {
                console.log(prev);
                return prev.map((f) =>
                  f.id === id ? { ...f, expanded: !f.expanded } : f
                );
              });
            };

            return (
              <div className="border-b py-4 text-white">
                <div className="flex flex-row items-center justify-between gap-4">
                  <h6 className="font-semibold">{faq.question}</h6>
                  {!faq.expanded && (
                    <div>
                      <img
                        className="hidden h-8 cursor-pointer md:block"
                        onClick={() => toggleFaq(faq.id)}
                        src={ArrowDownIcon}
                      />
                      <img
                        className="block h-4 cursor-pointer md:hidden"
                        onClick={() => toggleFaq(faq.id)}
                        src={AddIcon}
                      />
                    </div>
                  )}
                  {faq.expanded && (
                    <img
                      className="block h-4 cursor-pointer md:hidden"
                      onClick={() => toggleFaq(faq.id)}
                      src={MinusIcon}
                    />
                  )}
                </div>

                {faq.expanded && (
                  // <div className="flex flex-row gap-4">
                  <div className="flex flex-row items-center justify-between gap-4">
                    <p className="mt-1 text-sm">{faq.answer}</p>

                    <img
                      className="hidden h-8 rotate-180 cursor-pointer md:block"
                      onClick={() => toggleFaq(faq.id)}
                      src={ArrowDownIcon}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* How it works */}
      <section className="mt-12 px-4 py-8">
        <header className="grid w-full place-items-center">
          <h3 className="text-3xl font-medium text-primary-foreground">How it works</h3>
          <p className="max-w-[500px] text-center text-sm text-accent-foreground">
            Elevate your Trading Experience with Blackpoint Elevate your Trading
            Experience with Blackpoint Elevate your Trading Experience with Blackpoint
          </p>
        </header>
        <div className="mt-8 flex flex-row flex-wrap items-center justify-evenly gap-y-12 px-1 lg:px-12">
          <div className="w-[400px]">
            <img src={StoryOne} className="mx-auto h-[250px]" />
            <div className="mt-6 px-8">
              <h6 className="w-full text-center font-medium">
                Sign up and set up account
              </h6>
              <p className="mt-2 w-full px-8 text-center text-sm">
                Create account on Blackpoint and set up the trader account to be able to
                create trade or make trade
              </p>
            </div>
          </div>

          <div className="w-[400px]">
            <img src={StoryTwo} className="mx-auto h-[250px]" />
            <div className="mt-6 px-8">
              <h6 className="w-full text-center font-medium">
                Search for preferred currency
              </h6>
              <p className="mt-2 w-full px-8 text-center text-sm">
                After setting up account, user can search for currency to trade with or
                buy and sell
              </p>
            </div>
          </div>

          <div className="w-[400px]">
            <img src={StoryThree} className="mx-auto h-[250px]" />
            <div className="mt-6 px-8">
              <h6 className="w-full text-center font-medium">
                Set a meeting with vendor
              </h6>
              <p className="mt-2 w-full px-8 text-center text-sm">
                After finding the preferred currency, users can set up a meeting with the
                vendor to buy the currency
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}

      <section className="mt-12 bg-[#E5E5E5] px-4 py-8">
        <header className="grid w-full place-items-center">
          <h3 className="text-3xl font-medium text-primary-foreground">
            User Testimonials of Blackpoint
          </h3>
          <p className="max-w-[500px] text-center text-sm text-accent">
            Elevate your Trading Experience with Blackpoint Elevate your Trading
            Experience with Blackpoint Elevate your Trading Experience with Blackpoint
          </p>
        </header>

        <div className="relative z-20 mt-12 w-full rounded-md bg-white sm:mx-auto sm:w-3/4 lg:w-3/5">
          <div className="flex flex-col-reverse items-center justify-between rounded-md bg-white p-4 md:flex-row">
            <div className="">
              <span className="text-5xl font-extrabold">“</span>
              <p className="-mt-4 w-full text-lg font-medium text-black sm:w-2/3">
                “I’ve been using Blackpoint for over a year now and it has completely
                changed the way i trade currencies for good”
              </p>

              <p className="mt-4 w-full text-sm text-accent-foreground md:w-3/4">
                Elevate your Trading Experience with Blackpoint Elevate your Trading
                Experience with Blackpoint Elevate your Trading Experience with Blackpoint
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
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-12 bg-[#18161F] px-4 py-6 md:px-12">
        <div className="flex flex-col gap-8 sm:flex-row">
          <div className="mb-6 w-full sm:w-1/3">
            <img src={LogoWhite} className="h-8" />
            <p className="mt-2 w-2/3 text-accent">
              Elevate your Trading Experience with Blackpoint Elevate your Trading
              Experience with Blackpoint Elevate your Trading Experience with Blackpoint{' '}
            </p>
          </div>
          <div className="flex flex-1 flex-col justify-evenly gap-y-3 text-[#D5D5D5] sm:flex-row">
            <div>
              <div className="flex flex-row items-center justify-between">
                <h6 className="font-semibold text-white">Product page</h6>
                <img
                  className={`block h-4 cursor-pointer sm:hidden ${footerItemsExpanded.productPage ? 'rotate-180' : ''} `}
                  onClick={() => {
                    setFooterItemsExpanded((prev) => ({
                      ...prev,
                      productPage: !prev.productPage,
                    }));
                  }}
                  src={ArrowDownIcon}
                />
              </div>
              <ul className="mt-2 hidden flex-col gap-1 text-sm font-medium sm:flex">
                <li>Home</li>
                <li>About Us</li>
                <li>Contact Us</li>
              </ul>
              {footerItemsExpanded.productPage && (
                <ul className="mt-2 flex flex-col gap-1 text-sm font-medium sm:hidden">
                  <li>Home</li>
                  <li>About Us</li>
                  <li>Contact Us</li>
                </ul>
              )}
            </div>
            <div>
              <div className="flex flex-row items-center justify-between">
                <h6 className="font-semibold text-white">Product details</h6>
                <img
                  className={`block h-4 cursor-pointer sm:hidden ${footerItemsExpanded.productDetails ? 'rotate-180' : ''} `}
                  onClick={() => {
                    setFooterItemsExpanded((prev) => ({
                      ...prev,
                      productDetails: !prev.productDetails,
                    }));
                  }}
                  src={ArrowDownIcon}
                />
              </div>
              <ul className="mt-2 hidden flex-col gap-1 text-sm font-medium sm:flex">
                <li>Contact</li>
                <li>Pricing</li>
                <li>Forget Password</li>
              </ul>
              {footerItemsExpanded.productDetails && (
                <ul className="mt-2 flex flex-col gap-1 text-sm font-medium sm:hidden">
                  <li>Contact</li>
                  <li>Pricing</li>
                  <li>Forget Password</li>
                </ul>
              )}
            </div>
            <div>
              <div className="flex flex-row items-center justify-between">
                <h6 className="font-semibold text-white">Company</h6>
                <img
                  className={`block h-4 cursor-pointer sm:hidden ${footerItemsExpanded.company ? 'rotate-180' : ''} `}
                  onClick={() => {
                    setFooterItemsExpanded((prev) => ({
                      ...prev,
                      company: !prev.company,
                    }));
                  }}
                  src={ArrowDownIcon}
                />
              </div>
              <ul className="mt-2 hidden flex-col gap-1 text-sm font-medium sm:flex">
                <li>Blog</li>
                <li>Blog Details</li>
                <li>Pricing Ecommerce</li>
              </ul>
              {footerItemsExpanded.company && (
                <ul className="mt-2 flex flex-col gap-1 text-sm font-medium sm:hidden">
                  <li>Blog</li>
                  <li>Blog Details</li>
                  <li>Pricing Ecommerce</li>
                </ul>
              )}
            </div>
            <div>
              <h6 className="font-semibold text-white">Community</h6>
            </div>
          </div>
        </div>

        <ul className="mt-3 flex flex-col justify-evenly gap-12 gap-y-3 text-sm font-semibold text-white sm:mt-16 sm:flex-row">
          <li>Copyright BLACKPOINT 2024</li>
          <li>Terms & Conditions</li>
          <li>Privacy Policy</li>
          <li>Help</li>
        </ul>
      </footer>
    </div>
  );
}
