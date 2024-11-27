import { getPayments } from '@/api/payment';
import { ArrowRight } from '@/assets/svg';
// import RecentActivities from '@/components/admin/RecentActivities';
import Button from '@/components/ui/Button';
import { Calendar } from 'primereact/calendar';
import { useEffect, useState } from 'react';
import Loader from '../Loader';
import { Payment } from '@/types';

const Payments = () => {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [displayMode, setDisplayMode] = useState<string>('Today');
  const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([null, null]);

  const fetchPayments = async (query: string | undefined = undefined) => {
    try {
      const fetchedPayments = await getPayments(query);
      setPayments(fetchedPayments.payments);
      console.log(fetchedPayments);
    } catch (err) {
      setError(`Failed to load reports ${err}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleLast7Days();
  }, []);

  const handleToday = () => {
    setDisplayMode('Today');
    fetchPayments('range=today');
  };

  const handleLast7Days = () => {
    setDisplayMode('Last 7 days');
    fetchPayments('range=last7days');
  };

  const handleDateRangeChange = (dates: [Date | null, Date | null]) => {
    setDateRange(dates);
    if (dates[0] && dates[1]) {
      setDisplayMode(
        `${dates[0].toLocaleDateString()} - ${dates[1].toLocaleDateString()}`
      );
      fetchPayments(
        `startDate=${dates[0].toISOString()}&endDate=${dates[1].toISOString()}`
      );
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="flex w-full flex-row gap-4">
      <div className="mt-4 flex-1">
        <h2 className="text-lg font-semibold">Transaction History</h2>
        <div className="flex-warp mt-4 flex flex-row items-center gap-6">
          <Button
            onClick={handleToday}
            variant="secondary"
            className="w-fit !border-accent-foreground"
          >
            Today
          </Button>
          <div className="flex flex-row">
            <Button
              onClick={handleLast7Days}
              variant="secondary"
              className="min-w-fit rounded-r-none !border-accent-foreground"
            >
              Last 7 days
              <ArrowRight className="mx-2 inline h-4 w-4 rotate-90" />
            </Button>
            <Calendar
              value={dateRange}
              // onChange={(e) =>
              //   handleDateRangeChange(e.value as [Date | null, Date | null])
              // }
              onChange={(e) => setDateRange(e.value as [Date | null, Date | null])}
              selectionMode="range"
              readOnlyInput
              hideOnRangeSelection
              placeholder="Select Date Range"
              className="p-inputtext rounded-l-none border-accent-foreground"
            />
          </div>
        </div>

        <section className="mt-12">
          <p className="mb-2 text-sm font-light">
            Showing payments for <span className="font-medium">{displayMode}</span>
          </p>
          {payments.map((payment) => {
            if (payment.user) {
              return (
                <div
                  key={payment._id}
                  className="flex w-full flex-row items-center justify-between rounded-md border p-4"
                >
                  <div className="flex flex-row items-center gap-4">
                    <div className="grid h-24 w-24 place-content-center rounded-full bg-[#7C52F429]">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-12 w-12 -rotate-45"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M9.57 5.93018L3.5 12.0002L9.57 18.0702"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeMiterlimit="10"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M20.5 12H3.67001"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeMiterlimit="10"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div className="">
                      <h4 className="text-lg text-primary-foreground">
                        Received from{' '}
                        <span className="capitalize">
                          {payment.user.lastName} {payment.user.firstName}
                        </span>
                      </h4>
                      <span className="text-sm text-accent">
                        {new Date(payment.transactionDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <p className="text-lg font-medium text-primary-foreground">
                    +NGN {payment.amount}
                  </p>
                </div>
              );
            }
          })}
        </section>
      </div>
      {/* <div className="mt-6 w-1/4">
        <RecentActivities activities={[]} />
      </div> */}
    </div>
  );
};

export default Payments;
