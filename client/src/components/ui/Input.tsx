import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  leftIcon?: React.ElementType;
  rightIcon?: React.ElementType;
  errorMessage?: string;
  className?: string;
  id?: string;
  label?: string;
}

const Input: React.FC<InputProps> = ({ ...props }) => {
  return (
    <input
      {...props}
      className={`w-full rounded-md border bg-inherit px-4 py-2 placeholder:text-muted-foreground focus:outline-primary`}
    />
  );
};

export default Input;
