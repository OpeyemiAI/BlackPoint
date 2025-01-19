import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  className?: string;
  loading?: boolean;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  className = '',
  children,
  loading = false,
  disabled = false,
  ...props
}) => {
  const baseStyles =
    'px-2 sm:px-4 py-3 rounded-md duration-150 max-sm:text-sm border border-primary ';
  const variantStyles =
    variant === 'primary'
      ? 'text-[#F2F2F2] bg-primary hover:bg-[#7C52F4]/80 hover:text-white'
      : 'hover:bg-[#7C52F4]/10';

  return (
    <button
      className={`${baseStyles} ${variantStyles} ${className} ${
        loading ? 'cursor-not-allowed opacity-50' : ''
      } ${disabled ? 'cursor-not-allowed opacity-50' : ''}`}
      disabled={loading}
      {...props}
    >
      {loading ? (
        <div className="mx-auto h-5 w-5 animate-spin rounded-full border-4 border-white border-t-transparent"></div>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
