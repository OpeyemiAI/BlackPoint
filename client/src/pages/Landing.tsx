import { motion } from 'framer-motion';
import LogoGray from '@/assets/svg/landing-page/Logo-gray.svg';
import Button from '@/components/ui/Button';
import HeroImg from '@/assets/hero.png';

import Faq from '@/components/main/Main/Faq';
import HowItWorks from '@/components/main/Main/How-it-works';
import Testimonials from '@/components/main/Main/Testimonials';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3, duration: 0.6 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <>
      <motion.div
        className="mb-12"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Nav Bar */}
        {/* <Navbar /> */}

        {/* HERO */}
        <motion.main
          className="relative mt-8 flex flex-col items-center justify-between px-8 sm:mt-16 md:flex-row md:items-baseline md:px-12 lg:px-16"
          variants={itemVariants}
        >
          <div className="max-w-[530px] py-4">
            <h1 className="text-2xl font-semibold sm:text-4xl lg:text-6xl">
              Discover the Power of Peer-to-Peer Exchange with{' '}
              <span className="text-primary">Blackpoint</span>
            </h1>
            <p className="mt-2 max-w-[400px] text-sm text-accent">
              Blackpoint is a decentralized peer-to-peer (P2P) marketplace that allows
              traders to effortlessly buy and sell fiat currencies, cryptocurrencies,
              digital assets, virtual goods, and more. Transactions are conducted
              directly between buyers and sellers, eliminating the need for intermediaries
              or third-party involvement. Start trading with Blackpoint today and enjoy a
              seamless, secure, and reliable platform designed to meet all your exchange
              needs.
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
        </motion.main>

      {/* BlackPoint Banner */}
<motion.section
  className="mt-36 flex w-full flex-row justify-evenly gap-12 overflow-hidden bg-primary py-20 md:py-16 relative"
>
  <motion.div
    className="flex w-full flex-row justify-evenly gap-12"
    animate={{ x: ['0%', '-100%'] }}
    transition={{
      repeat: Infinity,
      duration: 20, 
      ease: 'linear',
    }}
  >
    <img src={LogoGray} className="md:w-48" alt="Blackpoint" />
    <img src={LogoGray} className="md:w-48" alt="Blackpoint" />
    <img src={LogoGray} className="md:w-48" alt="Blackpoint" />
    <img src={LogoGray} className="md:w-48" alt="Blackpoint" />
    {/* Duplicate to ensure seamless loop */}
    <img src={LogoGray} className="md:w-48" alt="Blackpoint" />
    <img src={LogoGray} className="md:w-48" alt="Blackpoint" />
    <img src={LogoGray} className="md:w-48" alt="Blackpoint" />
    <img src={LogoGray} className="md:w-48" alt="Blackpoint" />
  </motion.div>
</motion.section>

        {/* Features */}
        <motion.section
          className="mt-12 px-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          <header className="grid w-full place-items-center">
            <motion.h3
              className="text-center text-3xl font-medium text-primary-foreground"
              variants={itemVariants}
            >
              Advanced Trading Features for Maximum Efficiency
            </motion.h3>
            <motion.p
              className="max-w-[500px] text-center text-sm text-accent"
              variants={itemVariants}
            >
              Blackpoint offers advanced trading features designed to deliver a secure,
              efficient, and cost-effective way to exchange fiat currencies and digital
              assets.
            </motion.p>
          </header>

          <motion.div
            className="flex flex-col justify-evenly gap-6 px-8 py-12 md:flex-row md:gap-6 md:px-4 lg:gap-20 lg:px-16"
            variants={containerVariants}
          >
            {/* Feature cards mapped to enable staggered animation */}
            {[
              {
                title: 'Secured trading environment',
                desc: 'At Blackpoint, we are committed to providing a secure trading environment where users have complete control over their transactions. Our platform is designed with the highest standards of security to ensure the safety and privacy of our users.',
                bg: 'bg-[#F1F1F1]',
                hover: 'hover:bg-[#e1e1e1]',
              },
              {
                title: 'Get the Best Rates for p2p Trading',
                desc: 'With Blackpoint, you can access some of the most competitive rates in p2p trading. Our platform connects you with real-time offers, ensuring that you always get the best value for your trades.',
                bg: 'bg-secondary-foreground text-white',
                hover: 'hover:bg-[#6f45e3]',
              },
              {
                title: 'Real-Time Chat for Seamless Trader Communication',
                desc: 'Our real-time chat feature allows traders to connect instantly, making it easy to negotiate deals, clarify terms, and build trust—all within the platform.',
                bg: 'bg-[#F1F1F1]',
                hover: 'hover:bg-[#e1e1e1]',
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                className={`h-fit flex-1 rounded-md p-6 transition-all duration-300 hover:scale-105 ${feature.bg} ${feature.hover}`}
                variants={itemVariants}
              >
                <div className="mb-2 grid h-16 w-16 place-content-center rounded-md bg-primary">
                  {/* icon placeholder */}
                </div>
                <h4 className="text-lg font-medium text-primary-foreground">
                  {feature.title}
                </h4>
                <p className="mt-1 text-sm text-accent">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* Faq */}
        <Faq />

        {/* How it works */}
        <HowItWorks />

        {/* Testimonials */}
        <motion.section
          className="mt-12 bg-[#E5E5E5] px-4 py-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          <header className="grid w-full place-items-center">
            <motion.h3
              className="text-3xl font-medium text-primary-foreground"
              variants={itemVariants}
            >
              Users Testimonials
            </motion.h3>
            <motion.p
              className="max-w-[500px] text-center text-sm text-accent"
              variants={itemVariants}
            >
              Traders appreciate the competitive rates, secure transactions, and seamless
              trading experience.
            </motion.p>
          </header>

          <Testimonials />
        </motion.section>
      </motion.div>
    </>
  );
}
