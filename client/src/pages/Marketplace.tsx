import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getTrades } from '@/api/trade';
import MarketplaceListing from '@/components/trade/MarketplaceListing';
import { Trade } from '@/types';
import { ArrowLeft, CandleIcon, SearchIcon, XIcon } from '@/assets/svg';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

export default function Marketplace() {
  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [filterOptions, setFilterOptions] = useState({
    author: '',
    location: '',
  });

  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 9;

  const fetchTrades = async () => {
    setLoading(true);
    try {
      const { trades } = await getTrades('');
      const sortedTrades = trades.sort(
        (a: Trade, b: Trade) =>
          new Date(b.posted_at).getTime() - new Date(a.posted_at).getTime()
      );
      setTrades(sortedTrades);
    } catch (err) {
      console.error('Failed to load trades:', err);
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

    const matchesLocation = filterOptions.location
      ? trade.postedBy.country
          .toLowerCase()
          .includes(filterOptions.location.toLowerCase())
      : true;

    return matchesSearch && matchesLocation;
  });

  const isDefaultEmpty = !searchTerm && !filterOptions.author && !filterOptions.location;

  // Pagination calculations
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredTrades.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(filteredTrades.length / postsPerPage);

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);
  const nextPage = () => currentPage < totalPages && setCurrentPage(currentPage + 1);
  const prevPage = () => currentPage > 1 && setCurrentPage(currentPage - 1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="flex-1 flex-col bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="inner-container mx-auto max-w-7xl flex-1">
        <div className="relative mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="relative"
          >
            <Input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full !rounded-lg border-2 pr-24 focus:outline-none focus:ring-2"
            />
            <button
              onClick={resetSearch}
              className="absolute inset-y-0 right-8 flex items-center pr-3"
            >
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
                className={`h-6 w-6 transition-colors duration-300 ${
                  isFilterVisible ? 'text-primary' : 'text-gray-500'
                } hover:text-primary`}
              />
            </button>
          </motion.div>
        </div>

        {loading ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex h-64 items-center justify-center"
          >
            <div className="h-16 w-16 animate-spin rounded-full border-b-2 border-t-2 border-primary"></div>
          </motion.div>
        ) : trades.length === 0 && isDefaultEmpty ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-12 text-center"
          >
            <p className="mb-4 text-xl font-medium">No trades available at the moment.</p>
            <Button
              onClick={fetchTrades}
              className="inline-flex items-center rounded-md border border-transparent px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none"
            >
              Refresh
            </Button>
          </motion.div>
        ) : filteredTrades.length > 0 ? (
          <>
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.1 },
                },
              }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence>
                <MarketplaceListing trades={currentPosts} />
              </AnimatePresence>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex justify-center items-center mt-8 space-x-2"
            >
              <Button
                onClick={prevPage}
                disabled={currentPage === 1}
                className="px-3 py-1 disabled:opacity-50"
              >
                Prev
              </Button>

              {Array.from({ length: totalPages }, (_, i) => (
                <motion.button
                  key={i + 1}
                  onClick={() => paginate(i + 1)}
                  whileTap={{ scale: 0.9 }}
                  className={`px-3 py-1 rounded transition ${
                    currentPage === i + 1
                      ? 'bg-primary text-white'
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  {i + 1}
                </motion.button>
              ))}

              <Button
                onClick={nextPage}
                disabled={currentPage === totalPages}
                className="px-3 py-1 disabled:opacity-50"
              >
                Next
              </Button>
            </motion.div>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-12 text-center"
          >
            <p className="mb-4 text-xl font-medium">No post match the search criteria</p>
            <Button
              onClick={resetSearch}
              className="inline-flex items-center rounded-md border border-transparent px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none"
            >
              <ArrowLeft className="-ml-1 mr-2 h-5 w-5" />
              Reset Search
            </Button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
