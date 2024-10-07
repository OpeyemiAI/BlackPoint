import { useState } from 'react';
import LogoWhite from '@/assets/logo-white.png';
import ArrowDownIcon from '@/assets/svg/landing-page/arrow_down.svg';

const Footer = () => {
  const [footerItemsExpanded, setFooterItemsExpanded] = useState({
    productPage: false,
    productDetails: false,
    company: false,
  });
  return (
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
  );
};

export default Footer;
