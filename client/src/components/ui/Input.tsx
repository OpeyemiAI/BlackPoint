import React, { forwardRef } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  placeholder?: string;

  icon?: string;
  type: React.HTMLInputTypeAttribute;
  isDisabled?: boolean;
  className?: string;
  inputClassName?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ placeholder, className, icon, type, isDisabled, inputClassName, ...props }, ref) => {
    return (
      <div
        className={`flex w-full flex-row items-center gap-6 overflow-hidden rounded-md border bg-inherit px-4 outline-primary focus-within:border-primary ${className && className} ${isDisabled ? 'border-secondary bg-gray-400' : ''}`}
      >
        <input
          type={type}
          ref={ref}
          // className={`flex w-full flex-row items-center gap-6 overflow-hidden rounded-md border-2 border-accent bg-white px-4 outline-none focus-within:border-primary ${className && className} ${isDisabled ? 'border-secondary bg-gray-400' : ''}`

          // className={`flex w-full flex-row items-center gap-6 overflow-hidden rounded-md border-2 border-transparent bg-inherit px-4 outline outline-1 outline-accent focus-within:border-primary focus-within:outline-none ${isDisabled ? 'border-secondary bg-gray-400' : ''}`}
          className={`w-full bg-transparent py-3 outline-none placeholder:text-accent ${inputClassName && inputClassName}`}
          disabled={isDisabled}
          placeholder={placeholder}
          {...props}
        />
        {icon && <img src={icon} />}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
