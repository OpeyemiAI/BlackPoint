import React, { useEffect, useRef, useState } from 'react';
import { Modal } from './Modal';
import Button from './Button';

interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  leftIcon?: React.ElementType; // The left-side icon (e.g., search icon)
  rightIcon?: React.ElementType; // Optional right-side icon (e.g., filter icon)
  placeholder?: string; // Placeholder text for the input
  onRightIconClick?: () => void; // Optional click handler for the right-side icon
}

const SearchInput: React.FC<SearchInputProps> = ({
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  placeholder = 'Search...',
  className = '',
  ...props
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [isFilterView, setIsFilterView] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load recent searches from localStorage
  useEffect(() => {
    const savedSearches = JSON.parse(localStorage.getItem('recentSearches') || '[]');
    setRecentSearches(savedSearches);
  }, []);

  // Update localStorage when recent searches change
  useEffect(() => {
    localStorage.setItem('recentSearches', JSON.stringify(recentSearches));
  }, [recentSearches]);

  const openModal = () => {
    setIsModalOpen(true);
    setIsFilterView(false);
    inputRef.current?.focus();
  };

  const handleSearch = () => {
    if (searchValue.trim()) {
      // Add the search to recent searches if it's not already there
      if (!recentSearches.includes(searchValue)) {
        setRecentSearches((prev) => [searchValue, ...prev].slice(0, 5)); // Limit to 5 recent searches
      }
      setSearchValue('');
    }
    setIsModalOpen(false);
  };

  const handleRightIconClick = () => {
    setIsModalOpen(true);
    setIsFilterView(true);
    // onRightIconClick && onRightIconClick();
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem('recentSearches');
  };

  return (
    <>
      <div className={`flex items-center rounded-md border px-2 py-3 ${className}`}>
        {/* Left Icon */}
        {LeftIcon && <LeftIcon className="mr-2 h-6 w-6" onClick={openModal} />}

        {/* Input Field */}
        <input
          type="text"
          placeholder={placeholder}
          className="flex-1 border-none bg-transparent placeholder-gray-400 focus:outline-none"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          {...props}
        />

        {/* Right Icon (if provided) */}
        {RightIcon && (
          <button onClick={handleRightIconClick} className="ml-2 border-l px-4">
            <RightIcon className="h-6 w-6" />
          </button>
        )}
      </div>
      {isModalOpen && (
        <Modal
          title="Search for anything"
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          // onSearch={handleSearch(searchValue)}
        >
          <div className={`flex items-center rounded-lg border px-2 py-3 ${className}`}>
            {/* Left Icon */}
            {LeftIcon && <LeftIcon className="mr-2 h-6 w-6" />}

            <input
              ref={inputRef}
              type="text"
              placeholder={placeholder}
              className="flex-1 border-none bg-transparent placeholder-gray-400 focus:outline-none"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              {...props}
            />

            {/* Right Icon (if provided) */}
            {RightIcon && (
              <button onClick={handleRightIconClick} className="ml-2 border-l px-4">
                <RightIcon className="h-6 w-6" />
              </button>
            )}
          </div>
          {isFilterView ? (
            <div className="mt-4 flex-col items-center justify-between">
              <p className="my-4 font-medium">Select preferences</p>
              <button onClick={clearRecentSearches} className="text-primary">
                Filter
              </button>
              <Button className="w-full rounded-sm" onClick={handleSearch}>
                Apply
              </Button>
            </div>
          ) : (
            <>
              <p className="my-4 font-medium">Recent Searches</p>
              <ul className="space-y-2">
                {recentSearches.length > 0 ? (
                  recentSearches.map((item, index) => (
                    <li
                      key={index}
                      onClick={() => {
                        setSearchValue(item);
                        setIsModalOpen(false);
                      }}
                      className="cursor-pointer hover:text-blue-600"
                    >
                      {item}
                    </li>
                  ))
                ) : (
                  <p className="text-gray-500">No recent searches</p>
                )}
              </ul>
            </>
          )}
        </Modal>
      )}
    </>
  );
};

export default SearchInput;
