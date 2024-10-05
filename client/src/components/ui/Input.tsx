import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  placeholder?: string;
  icon?: string;
  type: React.HTMLInputTypeAttribute;
  isDisabled?: boolean;
  className?: string;
  inputClassName?: string;
}

const Input = ({
  placeholder,
  className,
  icon,
  type,
  isDisabled,
  inputClassName,
  ...props
}: InputProps) => {
  return (
    <div
      className={`flex w-full flex-row items-center gap-6 overflow-hidden rounded-md border-2 border-transparent bg-inherit px-4 outline-none focus-within:border-primary ${className && className} ${isDisabled ? 'border-secondary bg-gray-400' : ''}`}
    >
      <input
        type={type}
        className={`w-full bg-transparent py-4 outline-none placeholder:text-accent ${inputClassName && inputClassName}`}
        disabled={isDisabled}
        placeholder={placeholder}
        {...props}
      />
      {icon && <img src={icon} />}
    </div>
  );
};

export default Input;
