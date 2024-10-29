import { getPayments } from '@/api/payment';
import { ArrowRight } from '@/assets/svg';
import RecentActivities from '@/components/admin/RecentActivities';
import Button from '@/components/ui/Button';
import { useEffect, useState } from 'react';
import Loader from '../Loader';
import { Payment } from '@/types';

const Payments = () => {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const fetchedPayments = await getPayments();
        setPayments(fetchedPayments.payments);
        console.log(fetchedPayments);
      } catch (err) {
        setError(`Failed to load reports ${err}`);
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, []);

  console.log(payments);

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
        <div className="mt-4 flex flex-row items-center gap-6">
          <Button variant="secondary" className="!border-accent-foreground">
            Today
          </Button>
          <div className="flex flex-row">
            <Button
              variant="secondary"
              className="w-fit rounded-r-none !border-accent-foreground"
            >
              Last 7 days
              <ArrowRight className="mx-2 inline h-4 w-4 rotate-90" />
            </Button>
            <Button
              variant="secondary"
              className="rounded-l-none !border-accent-foreground"
            >
              Sept 20 - Sept 27 2024
            </Button>
          </div>
        </div>

        <section className="mt-12">
          <div className="flex w-full flex-row items-center justify-between rounded-md border p-4">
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
                    stroke-width="1.5"
                    stroke-miterlimit="10"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M20.5 12H3.67001"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-miterlimit="10"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
              <div className="">
                <h4 className="text-lg text-primary-foreground">
                  Received from <span className="capitalize">ADEWOLE YAKUBU LERE</span>
                </h4>
                <span className="text-sm text-accent">Sept 22, 2024, 09:12 PM</span>
              </div>
            </div>
            <p className="text-lg font-medium text-primary-foreground">+NGN 90,000</p>
          </div>
        </section>
      </div>
      <div className="mt-6 w-1/4">
        <RecentActivities />
      </div>
    </div>
  );
};

export default Payments;
