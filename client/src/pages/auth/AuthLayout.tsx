import React from 'react';
import AuthSlider from '@/components/AuthSlider';
import { useAuth } from '@/context/useAuth';
import { Navigate } from 'react-router-dom';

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
  const { user } = useAuth();

  // If the user is logged in, redirect to the marketplace
  if (user && user?.isVerified) {
    return <Navigate to="/home" replace />;
  }
  return (
    <div className="mx-auto flex h-[100dvh] justify-center">
      {/* Left side - Form content */}
      <div className="flex w-full items-center justify-center overflow-y-auto px-2 py-8 sm:p-8 md:p-12 lg:w-1/2 lg:px-16">
        <div className="h-full w-full">
          <div className="mb-8 text-center">
            <img
              src="./assets/logo.svg"
              alt="Logo"
              className="mx-auto mb-4 h-6 sm:mb-8 sm:h-8 md:h-12"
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
