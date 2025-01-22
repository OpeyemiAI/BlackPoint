import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getTrades } from '@/api/trade';
import MarketplaceListing from '@/components/trade/MarketplaceListing';
import { Trade } from '@/types';
import { ArrowLeft, CandleIcon, SearchIcon, XIcon } from '@/assets/svg';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

export default function Marketplace() {
  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  // const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [filterOptions, setFilterOptions] = useState({
    author: '',
    location: '',
  });

  const fetchTrades = async () => {
    setLoading(true);
    try {
      const { trades } = await getTrades('');
      setTrades(trades);
      setLoading(false);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      setError('Failed to load trades. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrades();
  }, []);

  const resetSearch = () => {
    setSearchTerm('');
    setFilterOptions({ author: '', location: '' });
    setIsFilterVisible(false);
    fetchTrades();
  };

  const filteredTrades = trades.filter((trade) => {
    const matchesSearch =
      trade.currencysell.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trade.currencybuy.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trade.description.toLowerCase().includes(searchTerm.toLowerCase());
    // const matchesAuthor = filterOptions.author
    //   ? trade.postedBy.firstName.toLowerCase().includes(filterOptions.author.toLowerCase()) ||
    //     trade.postedBy.lastName.toLowerCase().includes(filterOptions.author.toLowerCase())
    //   : true
    const matchesLocation = filterOptions.location
      ? trade.postedBy.country
          .toLowerCase()
          .includes(filterOptions.location.toLowerCase())
      : true;
    return matchesSearch && matchesLocation;
  });

  const isDefaultEmpty = !searchTerm && !filterOptions.author && !filterOptions.location;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex-1 flex-col bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="inner-container mx-auto max-w-7xl flex-1">
        <div className="relative mb-8">
          <motion.div
            initial={false}
            // animate={{ width: isSearchExpanded ? '100%' : '300px' }}
            transition={{ duration: 0.3 }}
            className="relative"
          >
            <Input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              // onFocus={() => setIsSearchExpanded(true)}
              // onBlur={() => setIsSearchExpanded(false)}
              className="w-full !rounded-lg border-2 pr-24 focus:outline-none focus:ring-2"
            />
            <button
              onClick={resetSearch}
              className="absolute inset-y-0 right-8 flex items-center pr-3"
            >
              {' '}
              {searchTerm ? (
                <XIcon className="h-6 w-6" />
              ) : (
                <SearchIcon className="h-6 w-6 text-gray-500" />
              )}
            </button>
            <button
              onClick={() => setIsFilterVisible(!isFilterVisible)}
              className="absolute inset-y-0 right-0 flex items-center pr-3"
            >
              <CandleIcon
                className={`h-6 w-6 ${isFilterVisible ? 'text-primary' : 'text-gray-500'} hover:text-primary`}
              />
            </button>
          </motion.div>
          {/* <AnimatePresence>
            {isFilterVisible && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute left-0 right-0 z-10 mt-2 rounded-lg bg-white p-4 shadow-lg"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="author"
                      className="mb-1 block text-sm font-medium text-gray-700"
                    >
                      Author
                    </label>
                    <input
                      type="text"
                      id="author"
                      value={filterOptions.author}
                      onChange={(e) =>
                        setFilterOptions({ ...filterOptions, author: e.target.value })
                      }
                      className="w-full rounded-md border border-gray-300 bg-gray-50 p-2 text-gray-900 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="location"
                      className="mb-1 block text-sm font-medium text-gray-700"
                    >
                      Location
                    </label>
                    <input
                      type="text"
                      id="location"
                      value={filterOptions.location}
                      onChange={(e) =>
                        setFilterOptions({ ...filterOptions, location: e.target.value })
                      }
                      className="w-full rounded-md border border-gray-300 bg-gray-50 p-2 text-gray-900 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence> */}
        </div>

        {loading ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex h-64 items-center justify-center"
          >
            <div className="h-16 w-16 animate-spin rounded-full border-b-2 border-t-2 border-primary"></div>
          </motion.div>
        ) : trades.length === 0 && isDefaultEmpty ? (
          <div className="py-12 text-center">
            <p className="mb-4 text-xl font-medium">No trades available at the moment.</p>
            <Button
              onClick={fetchTrades}
              className="inline-flex items-center rounded-md border border-transparent px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none"
            >
              Refresh
            </Button>
          </div>
        ) : filteredTrades.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <MarketplaceListing trades={filteredTrades} />
          </motion.div>
        ) : (
          <div className="py-12 text-center">
            <p className="mb-4 text-xl font-medium">No post match the search criteria</p>
            <Button
              onClick={resetSearch}
              className="inline-flex items-center rounded-md border border-transparent px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none"
            >
              <ArrowLeft className="-ml-1 mr-2 h-5 w-5" />
              Reset Search
            </Button>
          </div>
        )}
      </div>
      {/* </div> */}
    </motion.div>
  );
}
