import { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { getTrades } from '@/api/trade';
import { ArrowLeft } from '@/assets/svg';
import SearchInput from '@/components/ui/SearchInput';
import { useAuth } from '@/hooks/useAuth';
import Loader from '../Loader';
import NotificationBell from '@/components/ui/NotificationBell';
import Button from '@/components/ui/Button';
import TradeListItem from '@/components/trade/TradeListItem';
import { Trade } from '@/types';

export default function Home() {
  const location = useLocation();
  const { user } = useAuth();
  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10; // ✅ number of trades per page

  const fetchTrades = useCallback(async () => {
    setLoading(true);
    try {
      const searchParams = new URLSearchParams(location.search);
      const fetchedTrades = await getTrades(`${searchParams.toString()}&sortBy=createdAt&sortOrder=desc`);
      setTrades(fetchedTrades.trades);
    } catch (err) {
      console.error('Error fetching trades:', err);
    } finally {
      setLoading(false);
    }
  }, [location.search]);

  useEffect(() => {
    fetchTrades();
  }, [fetchTrades]);

  const resetSearch = () => {
    location.search = '';
    setSearchTerm('');
    setCurrentPage(1);
    fetchTrades();
  };

  const filteredTrades = trades.filter(
    (trade) =>
      trade.currencysell.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trade.currencybuy.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trade.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedTrades = [...filteredTrades].sort(
    (a, b) => new Date(b.posted_at).getTime() - new Date(a.posted_at).getTime()
  );

  // ✅ pagination logic
  const totalPages = Math.ceil(sortedTrades.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTrades = sortedTrades.slice(startIndex, startIndex + itemsPerPage);

  const isDefaultEmpty = trades.length === 0 && location.search === '';

  return (
    <div className="inner-container flex-1">
      <header className="lg:hidden">
        <div className="flex-between">
          <div className="flex w-full items-center gap-2 pl-2 lg:pl-4">
            <img
              src={user?.profilePicture}
              alt="Profile Image"
              className="h-12 w-12 rounded-full object-cover"
            />
            <div className="flex flex-col *:leading-none">
              <span className="text-[12px] text-[#8B8B8B]">Welcome back</span>
              <span className="font-medium">
                {user?.firstName} {user?.lastName}
              </span>
            </div>
          </div>

          <NotificationBell />
        </div>
        <SearchInput placeholder="Search currencies" className="my-5 w-full" />
      </header>
      <main>
        <h1 className="mb-4 border-b-2 border-primary text-start text-lg font-bold text-primary sm:text-xl">
          Marketplace
        </h1>
        {loading ? (
          <Loader />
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
        ) : sortedTrades.length > 0 ? (
          <>
            <div className="space-y-6">
              {paginatedTrades.map((trade) => (
                <TradeListItem trade={trade} key={trade._id} />
              ))}
            </div>

            {/* ✅ Pagination controls */}
            <div className="mt-8 flex justify-center gap-4">
              <Button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-4 py-2"
              >
                Previous
              </Button>
              {/* <span className="self-center">
                Page {currentPage} of {totalPages}
              </span> */}
              <Button
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-4 py-2"
              >
                Next
              </Button>
            </div>
          </>
        ) : (
          <div className="py-12 text-center">
            <p className="mb-4 text-xl font-medium">No post match the search criteria</p>
            <Button
              onClick={resetSearch}
              className="inline-flex items-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none"
            >
              <ArrowLeft className="-ml-1 mr-2 h-5 w-5" />
              Reset Search
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}

