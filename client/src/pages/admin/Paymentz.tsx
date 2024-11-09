import { getPayments } from '@/api/payment';
import { ArrowRight, PaymentArrowIcon } from '@/assets/svg';
import RecentActivities from '@/components/admin/RecentActivities';
import Button from '@/components/ui/Button';
import { Calendar } from 'primereact/calendar';
import { useEffect, useState } from 'react';
import { Payment } from '@/types';
import { formatCurrency, formatDate } from '@/utils/util';
import TableSkeleton from '@/components/ui/TableSkeleton';
import TablePagination from '@/components/ui/TablePagination';

const statusColors = {
  success: 'bg-green-100 text-green-800',
  failed: 'bg-red-100 text-red-800',
  pending: 'bg-yellow-100 text-yellow-800',
};

const Paymentz = () => {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [displayMode, setDisplayMode] = useState<string>('Today');
  const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([null, null]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [filter, setFilter] = useState({ status: '', paymentMethod: '' });
  const [totalPayments, setTotalPayments] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    const fetchPayments = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams({
          page: currentPage.toString(),
          limit: itemsPerPage.toString(),
        });

        if (filter.status) params.append('status', filter.status);
        if (filter.paymentMethod) params.append('paymentMethod', filter.paymentMethod);
        if (dateRange[0]) params.append('startDate', dateRange[0].toISOString());
        if (dateRange[1]) params.append('endDate', dateRange[1].toISOString());
        if (displayMode === 'Today') params.append('range', 'today');
        else if (displayMode === 'Last 7 days') params.append('range', 'last7days');

        const queryString = params.toString();

        const fetchedPayments = await getPayments(queryString);
        setPayments(fetchedPayments.payments);
        setTotalPayments(fetchedPayments.total);
        setTotalPages(fetchedPayments.pages);
        console.log(fetchedPayments);
      } catch (err) {
        setError(`Failed to load reports ${err}`);
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, [currentPage, filter, dateRange, displayMode, itemsPerPage]);

  const handleDateRangeChange = (dates: [Date | null, Date | null]) => {
    setDateRange(dates);
    setDisplayMode('Custom Range');
    setCurrentPage(1);
  };

  const handlePresetDate = (
    mode: string,
    range: [Date | null, Date | null] = [null, null]
  ) => {
    setDisplayMode(mode);
    setDateRange(range);
    setCurrentPage(1);
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilter({ ...filter, [e.target.name]: e.target.value });
    setCurrentPage(1);
  };

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="flex w-full flex-col gap-4 lg:flex-row">
      <div className="mt-4 flex-1">
        <h2 className="text-lg font-semibold">Transaction History</h2>
        <div className="mt-4 flex flex-row items-center gap-6">
          <Button
            onClick={() => handlePresetDate('Today')}
            variant="secondary"
            className="!border-accent-foreground"
          >
            Today
          </Button>
          <div className="flex flex-row">
            <Button
              onClick={() => handlePresetDate('last7days')}
              variant="secondary"
              className="w-fit rounded-r-none !border-accent-foreground"
            >
              Last 7 days
              <ArrowRight className="mx-2 inline h-4 w-4 rotate-90" />
            </Button>
            <Calendar
              value={dateRange}
              onChange={(e) =>
                handleDateRangeChange(e.value as [Date | null, Date | null])
              }
              selectionMode="range"
              readOnlyInput
              hideOnRangeSelection
              placeholder="Select Date Range"
              className="p-inputtext rounded-l-none border-accent-foreground"
            />
          </div>
        </div>
        <div className="flex-between my-3 text-sm">
          <p className="font-light">
            Showing payments for <span className="font-medium">{displayMode}</span>
          </p>

          <div className="flex flex-row items-center gap-4">
            <div className="flex flex-row items-center gap-2">
              <label htmlFor="status" className="font-medium">
                Status
              </label>
              <select
                name="status"
                id="status"
                onChange={handleFilterChange}
                className="rounded-md border p-2"
              >
                <option value="">All</option>
                <option value="success">Success</option>
                <option value="failed">Failed</option>
                <option value="pending">Pending</option>
              </select>
            </div>
            <div className="flex flex-row items-center gap-2">
              <label htmlFor="paymentMethod" className="font-medium">
                Payment Method
              </label>
              <select
                name="paymentMethod"
                id="paymentMethod"
                onChange={handleFilterChange}
                className="rounded-md border p-2"
              >
                <option value="">All</option>
                <option value="card">Card</option>
                <option value="bank">Bank</option>
                <option value="ussd">USSD</option>
              </select>
            </div>
          </div>
        </div>

        {payments.length === 0 ? (
          <div className="py-8 text-center">
            <p>No transactions found for the selected criteria.</p>
          </div>
        ) : (
          <>
            <section className="overflow-x-auto rounded-lg shadow-md">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-primary bg-background text-sm uppercase">
                  <tr>
                    <th scope="col" className="px-3 py-4">
                      Reference ID
                    </th>
                    <th scope="col" className="px-3 py-4">
                      Customer Name
                    </th>
                    <th scope="col" className="px-3 py-4">
                      Date & Time
                    </th>
                    <th scope="col" className="px-3 py-4">
                      Status
                    </th>
                    <th scope="col" className="px-3 py-4">
                      Amount
                    </th>
                    <th scope="col" className="px-3 py-4">
                      Payment Channel
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {loading
                    ? Array.from({ length: itemsPerPage }).map((_, index) => (
                        <TableSkeleton key={index} />
                      ))
                    : payments.map((payment) => (
                        <tr
                          key={payment._id}
                          className="w-full whitespace-nowrap rounded-md border-b hover:bg-background"
                        >
                          <td className="flex items-center gap-2 p-3 uppercase">
                            <PaymentArrowIcon
                              className={`size-8 -rotate-45 p-1.5 ${statusColors[payment.status as keyof typeof statusColors]} rounded-full`}
                            />
                            {payment.reference}
                          </td>
                          <td className="p-3 font-medium capitalize">
                            {payment.user.lastName} {payment.user.firstName}
                          </td>
                          <td className="p-3">{formatDate(payment.transactionDate)}</td>
                          <td className="p-3">
                            <span
                              className={`rounded-full px-2 py-1 text-xs font-medium ${statusColors[payment.status as keyof typeof statusColors]}`}
                            >
                              {payment.status}
                            </span>
                          </td>
                          <td className="p-3 font-medium text-primary-foreground">
                            {formatCurrency(payment.amount, payment.currency)}
                          </td>
                          <td className="p-3 uppercase">{payment.paymentMethod}</td>
                        </tr>
                      ))}
                </tbody>
              </table>
            </section>

            <TablePagination
              totalPages={totalPages}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              totalItems={totalPayments}
              itemsPerPage={itemsPerPage}
            />
          </>
        )}
      </div>
      <div className="mt-6 w-1/4">
        <RecentActivities />
      </div>
    </div>
  );
};

export default Paymentz;
