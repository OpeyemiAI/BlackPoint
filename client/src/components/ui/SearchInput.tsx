import React, { useEffect, useRef, useState } from 'react';
import { Modal } from './Modal';
import Button from './Button';
import { CandleIcon, CloseIcon, RecentIcon, SearchIcon } from '@/assets/svg';
import { useNavigate } from 'react-router-dom';
import { CountrySelect, StateSelect } from 'react-country-state-city';
import { Country, State } from 'react-country-state-city/dist/esm/types';
import 'react-country-state-city/dist/react-country-state-city.css';

type FilterOption = { key: string; label?: string; value?: string };

interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  rightIcon?: React.ElementType;
  placeholder?: string;
  onRightIconClick?: () => void;
}

const SearchInput: React.FC<SearchInputProps> = ({
  placeholder = 'Search currencies',
  className = '',
}) => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    const savedSearches = localStorage.getItem('recentSearches');
    return savedSearches ? JSON.parse(savedSearches) : [];
  });
  const [isFilterView, setIsFilterView] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState<FilterOption[]>([]);
  const modalInputRef = useRef<HTMLInputElement>(null);
  const [countryId, setCountryId] = useState(0);
  const [country, setCountry] = useState('');
  const [state, setstate] = useState('');

  const filters = [
    { key: 'rating', label: '3+ star rating', value: '3+' },
    { key: 'rating', label: '4+ star rating', value: '4+' },
    { key: 'subscriptionType', label: 'Premium user', value: 'premium' },
  ];

  useEffect(() => {
    localStorage.setItem('recentSearches', JSON.stringify(recentSearches));
  }, [recentSearches]);

  useEffect(() => {
    if (isModalOpen && modalInputRef.current) {
      modalInputRef.current.focus();
    }
  }, [isModalOpen]);

  const openModal = () => {
    setIsModalOpen(true);
    setIsFilterView(false);
  };

  const handleSearch = () => {
    // console.log({ searchValue });
    const searchParams = new URLSearchParams();
    if (searchValue) searchParams.set('q', searchValue.trim());
    if (searchValue && !recentSearches.includes(searchValue)) {
      setRecentSearches((prev) => [searchValue, ...prev].slice(0, 5));
    }
    // console.log({ searchValue });

    selectedFilters.forEach(({ key, value }) => {
      if (value) searchParams.set(key, value);
    });

    if (country) searchParams.set('country', country.toString());
    if (state) searchParams.set('state', state.toString());

    console.log({ searchParams: searchParams.toString() });
    navigate({
      pathname: '/home',
      search: searchParams.toString(),
    });

    setSearchValue('');
    setIsModalOpen(false);
  };

  const handleRightIconClick = () => {
    setIsModalOpen(true);
    setIsFilterView(true);
  };

  const removeRecentSearch = (item: string) => {
    setRecentSearches((prevSearches) => {
      const updatedSearches = prevSearches.filter((searchValue) => searchValue !== item);
      localStorage.setItem('recentSearches', JSON.stringify(updatedSearches));
      return updatedSearches;
    });
  };

  const toggleFilter = (key: string, value: string) => {
    setSelectedFilters((prevFilters) => {
      return [
        ...prevFilters.filter((filter) => filter.key !== key),
        {
          key,
          label: filters.find((f) => f.key === key && f.value === value)?.label || key,
          value,
        },
      ];
    });
  };

  const clearFilters = () => {
    setSelectedFilters([]);
    setCountryId(0);
    setCountry('');
    setstate('');
  };

  return (
    <>
      <div className={`flex items-center rounded-md border px-2 py-3 ${className}`}>
        <SearchIcon className="mr-2 h-6 w-6" />

        <input
          type="text"
          placeholder={placeholder}
          className="flex-1 border-none bg-transparent placeholder-gray-400 focus:outline-none"
          onFocus={openModal}
        />

        <button onClick={handleRightIconClick} className="ml-2 border-l px-4">
          <CandleIcon className="h-6 w-6" />
        </button>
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
            <SearchIcon className="mr-2 h-6 w-6" />

            <input
              ref={modalInputRef}
              type="text"
              placeholder={placeholder}
              className="flex-1 border-none bg-transparent placeholder-gray-400 focus:outline-none"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />

            <button onClick={handleRightIconClick} className="ml-2 border-l px-4">
              <CandleIcon className="h-6 w-6" />
            </button>
          </div>
          {isFilterView ? (
            <div className="mt-4 flex-col items-center justify-between">
              <p className="my-4 font-medium">Select preferences</p>
              <div className="mb-4 flex flex-col gap-2">
                <CountrySelect
                  onChange={(e) => {
                    setCountryId((e as Country).id);
                    setCountry((e as Country).name);
                  }}
                  placeHolder="Select Country"
                />
                <StateSelect
                  countryid={countryId}
                  onChange={(e) => {
                    setstate((e as State).name);
                  }}
                  placeHolder="Select State"
                />
              </div>
              <ul className="flex flex-wrap gap-4 text-xs font-light">
                {filters.map(({ key, label }) => (
                  <li
                    key={key + label}
                    onClick={() => toggleFilter(key, label)}
                    className={`cursor-pointer rounded-full border-2 px-5 py-3 ${
                      selectedFilters.some(
                        (filter) => filter.key === key && filter.value === label
                      )
                        ? 'border-transparent bg-primary text-white'
                        : ''
                    }`}
                  >
                    {label}
                  </li>
                ))}
              </ul>

              <button onClick={clearFilters} className="my-3 text-primary">
                Clear filters
              </button>
              <Button className="w-full rounded-sm" onClick={() => handleSearch()}>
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
                        handleSearch();
                        // console.log({ item });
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
