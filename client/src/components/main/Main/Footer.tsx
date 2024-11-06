import LogoWhite from '@/assets/logo-white.png';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#18161F] px-4 py-6 md:px-12">
      <div className="flex flex-col gap-8 md:flex-row">
        <div className="mb-6 w-full md:w-1/3">
          <img src={LogoWhite} className="h-8" />
          <p className="mt-2 w-full text-accent sm:w-2/3">
          Black Point is a dynamic currency trading platform that empowers users to buy, sell, and exchange currencies with ease. Designed for secure and efficient transactions, Black Point offers competitive rates, real-time trading, and a user-friendly interface.{' '}
          </p>
        </div>
        <div className="flex flex-1 flex-col justify-evenly gap-y-3 text-[#D5D5D5] sm:flex-row">
          <ul className="grid auto-rows-min grid-cols-3 gap-x-12 gap-y-3">
            <li>
              <Link to={'/'}>Home</Link>
            </li>
            <li>
              <Link to={'#faq'}>FAQ</Link>
            </li>
            <li>
              <Link to={''}>Join Us</Link>
            </li>
            <li>
              <Link to={'/about'}>About Us</Link>
            </li>
            <li>
              <Link to={'/legal'}>Privacy Policy</Link>
            </li>
            <li>
              <Link to={'#how-it-works'}>How it works</Link>
            </li>
            <li>
              <Link to={'/contact'}>Contact Us</Link>
            </li>
            <li>
              <Link to={'#testimonies'}>Testimonies</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-6 w-full text-center font-semibold text-white">
        <h6>Copyright BLACKPOINT 2024</h6>
      </div>
    </footer>
  );
};

export default Footer;
