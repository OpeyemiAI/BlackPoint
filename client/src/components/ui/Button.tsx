import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  className = '',
  children,
  ...props
}) => {
  const baseStyles = 'px-4 py-2 rounded-md duration-150 hover:opacity-90 active:bg-black';
  const variantStyles =
    variant === 'primary'
      ? 'text-[#F2F2F2] bg-primary hover:bg-purple-700 hover:text-white'
      : 'border-2 border-primary';

  return (
    <button className={`${baseStyles} ${variantStyles} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
