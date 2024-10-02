import React from 'react';
import AuthSlider from '@/components/AuthSlider';
import HamburgerIcon from '@/assets/svg/hamburger.svg';

interface AuthLayoutProps {
  children: React.ReactNode;
  headerText?: string;
  subtitleText?: string;
  showAuthSlider?: boolean;
}

export default function AuthLayout({
  children,
  headerText,
  subtitleText,
  showAuthSlider = true,
}: AuthLayoutProps) {
  return (
    <div className="mx-auto flex h-screen justify-center">
      {/* Left side - Form content */}
      <div className="flex w-full items-center justify-center overflow-y-auto px-2 py-4 sm:p-8 md:p-12 lg:w-1/2 lg:px-16">
        <div className="h-full w-full">
          <div className="grid place-content-end md:hidden">
            <img className="cursor-pointer" src={HamburgerIcon} />
          </div>
          <div className="mb-8 text-center">
            <img
              src="./assets/logo.svg"
              alt="Logo"
              className="mx-auto mb-8 h-6 sm:h-8 md:h-12"
            />
            <h2 className="text-xl font-semibold sm:text-3xl xl:text-4xl">
              {headerText}
            </h2>
            <p className="mb-10 max-sm:text-sm">{subtitleText}</p>
            {children}
          </div>
        </div>
      </div>

      {/* Right side - Image Content/Slider (hidden on smaller screens) */}
      {showAuthSlider && (
        <div className="hidden h-screen items-center justify-center bg-[#E5DCFD] lg:flex lg:w-1/2">
          <AuthSlider />
        </div>
      )}
    </div>
  );
}
