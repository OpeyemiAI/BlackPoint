import React, { useEffect, useRef, useState } from 'react';
import { Modal } from './Modal';
import Button from './Button';
import { CloseIcon, RecentIcon } from '@/assets/svg';
import { useNavigate } from 'react-router-dom';

interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  leftIcon?: React.ElementType; // The left-side icon (e.g., search icon)
  rightIcon?: React.ElementType; // Optional right-side icon (e.g., filter icon)
  placeholder?: string; // Placeholder text for the input
  onSearch?: (query: string, filters: string[]) => void; // Callback function to handle search on large screens
  onRightIconClick?: () => void; // Optional click handler for the right-side icon
}

const SearchInput: React.FC<SearchInputProps> = ({
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  placeholder = 'Search...',
  onSearch,
  className = '',
}) => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [isFilterView, setIsFilterView] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const modalInputRef = useRef<HTMLInputElement>(null);

  const filters = ['Country', 'State', '3-5 star rating', 'Premium user'];

  useEffect(() => {
    const savedSearches = JSON.parse(localStorage.getItem('recentSearches') || '[]');
    setRecentSearches(savedSearches);
  }, []);

  useEffect(() => {
    localStorage.setItem('recentSearches', JSON.stringify(recentSearches));
  }, [recentSearches]);

  useEffect(() => {
    console.log({ modalInput: modalInputRef });
    if (isModalOpen && modalInputRef.current) {
      modalInputRef.current.focus();
    }
  }, [isModalOpen]);

  const openModal = () => {
    setIsModalOpen(true);
    setIsFilterView(false);
  };

  const handleSearch = () => {
    if (searchValue.trim() && !recentSearches.includes(searchValue)) {
      setRecentSearches((prev) => [searchValue, ...prev].slice(0, 5));
    }

    if (onSearch) {
      onSearch(searchValue, selectedFilters);
    } else {
      navigate({
        pathname: '/home',
        search: `?q=${searchValue}&filters=${selectedFilters.join(',')}`,
      });
    }

    setSearchValue('');
    setIsModalOpen(false);
  };

  const handleRightIconClick = () => {
    setIsModalOpen(true);
    setIsFilterView(true);
  };

  const removeRecentSearch = (item: string) => {
    console.log({ item }, { recentSearches });
    setRecentSearches((prevSearches) => {
      const updatedSearches = prevSearches.filter((searchValue) => searchValue !== item);
      localStorage.setItem('recentSearches', JSON.stringify(updatedSearches));
      return updatedSearches;
    });
  };

  const toggleFilter = (filter: string) => {
    setSelectedFilters((prevFilters) =>
      prevFilters.includes(filter)
        ? prevFilters.filter((f) => f !== filter)
        : [...prevFilters, filter]
    );
  };

  const clearFilters = () => {
    setSelectedFilters([]); // Reset selected filters
  };

  return (
    <>
      <div className={`flex items-center rounded-md border px-2 py-3 ${className}`}>
        {/* Left Icon */}
        {LeftIcon && <LeftIcon className="mr-2 h-6 w-6" />}

        {/* Input Field */}
        <input
          type="text"
          placeholder={placeholder}
          className="flex-1 border-none bg-transparent placeholder-gray-400 focus:outline-none"
          // value={searchValue}
          // onChange={(e) => setSearchValue(e.target.value)}
          onFocus={openModal}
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
          className="min-h-[60vh] bg-white"
        >
          <div
            className={`flex items-center rounded-lg border px-2 py-3 ${className} bg-[#F1F1F1]`}
          >
            {/* Left Icon */}
            {LeftIcon && <LeftIcon className="mr-2 h-6 w-6" />}

            <input
              ref={modalInputRef}
              type="text"
              placeholder={placeholder}
              className="flex-1 border-none bg-transparent placeholder-gray-400 focus:outline-none"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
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
              <ul className="flex flex-wrap gap-4 text-xs font-light">
                {filters.map((filter) => (
                  <li
                    key={filter}
                    onClick={() => toggleFilter(filter)}
                    className={`cursor-pointer rounded-full border-2 px-5 py-3 ${
                      selectedFilters.includes(filter)
                        ? 'border-transparent bg-primary text-white'
                        : ''
                    }`}
                  >
                    {filter}
                  </li>
                ))}
              </ul>
              <button onClick={clearFilters} className="my-3 text-primary">
                Clear filters
              </button>
              <Button
                className="w-full rounded-sm"
                onClick={() => setIsFilterView(false)}
              >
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
                      className="flex cursor-pointer hover:text-primary"
                    >
                      <RecentIcon className="mr-2 size-6" />
                      {item}
                      <CloseIcon
                        className="ml-auto size-6 hover:text-red-500"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeRecentSearch(item);
                        }}
                      />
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
