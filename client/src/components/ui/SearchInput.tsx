import React from 'react';

interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  leftIcon: React.ElementType; // The left-side icon (e.g., search icon)
  rightIcon?: React.ElementType; // Optional right-side icon (e.g., filter icon)
  placeholder?: string; // Placeholder text for the input
  onRightIconClick?: () => void; // Optional click handler for the right-side icon
}

const SearchInput: React.FC<SearchInputProps> = ({
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  placeholder = 'Search...',
  onRightIconClick,
  className = '',
  ...props
}) => {
  return (
    <div className={`flex items-center rounded-md border px-2 py-3 ${className}`}>
      {/* Left Icon */}
      {LeftIcon && <LeftIcon className="mr-2 h-6 w-6" />}

      {/* Input Field */}
      <input
        type="text"
        placeholder={placeholder}
        className="flex-1 border-none bg-transparent text-base text-sm placeholder-gray-400 focus:outline-none"
        {...props}
      />

      {/* Right Icon (if provided) */}
      {RightIcon && (
        <button onClick={onRightIconClick} className="ml-2 border-l px-4">
          <RightIcon className="h-6 w-6" />
        </button>
      )}
    </div>
  );
};

export default SearchInput;
