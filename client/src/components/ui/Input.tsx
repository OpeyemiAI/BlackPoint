import { EyeClosedIcon, EyeOpenIcon } from '@/assets/svg';
import React, { forwardRef, useState } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  placeholder?: string;
  icon?: string;
  type: React.HTMLInputTypeAttribute;
  isDisabled?: boolean;
  className?: string;
  inputClassName?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      placeholder,
      className,
      icon,
      type: initialType,
      isDisabled,
      inputClassName,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const type = initialType === 'password' && showPassword ? 'text' : initialType;

    const togglePasswordVisibility = () => {
      setShowPassword(!showPassword);
    };
    return (
      <div
        className={`flex w-full flex-row items-center gap-6 overflow-hidden rounded-md border bg-inherit px-4 outline-primary focus-within:border-primary ${className && className} ${isDisabled ? 'border-secondary bg-gray-400' : ''}`}
      >
        <input
          type={type}
          ref={ref}
          className={`w-full bg-transparent py-3 outline-none placeholder:text-accent ${inputClassName && inputClassName} text-base`}
          disabled={isDisabled}
          placeholder={placeholder}
          {...props}
        />
        {initialType === 'password' ? (
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="cursor-pointer focus:outline-none"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? (
              <EyeClosedIcon className="size-5" />
            ) : (
              <EyeOpenIcon className="size-5" />
            )}
          </button>
        ) : (
          icon && <img src={icon} />
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
