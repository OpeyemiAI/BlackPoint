import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex h-[100dvh] items-center justify-center">
      <div className="flex space-x-2">
        <div className="h-6 w-6 animate-[bounce_1s_infinite] rounded-full bg-primary"></div>
        <div className="h-6 w-6 animate-[bounce_1s_infinite_300ms] rounded-full bg-primary"></div>
        <div className="h-6 w-6 animate-[bounce_1s_infinite_700ms] rounded-full bg-primary"></div>
        <div className="h-6 w-6 animate-[bounce_1s_infinite_1000ms] rounded-full bg-primary"></div>
      </div>
    </div>
  );
};

export default Loader;
