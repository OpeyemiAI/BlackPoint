import UserIcon from '@/assets/svg/admin/users_small.svg';
import UptrendIcon from '@/assets/svg/admin/uptrend.svg';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Chart } from 'primereact/chart';
import { useEffect, useState, useRef } from 'react';
import RecentActivities from '@/components/admin/RecentActivities';
import { DeleteIcon } from '@/assets/svg';
import { Trade } from '@/types';
import { getTrades } from '@/api/trade';
import Loader from '../Loader';
import { Toast } from 'primereact/toast';
import { ConfirmPopup, confirmPopup } from 'primereact/confirmpopup';
import { deleteTrade } from '@/api/trade';
import { getAnalytics } from '@/api/user';
import Button from '@/components/ui/Button';
import { LogoutModal } from '@/components/main/profile/LogoutModal';
import PlatformAnalytics, {
  PlatformMetrics,
} from '@/components/admin/PlatformAnalytics';

const Card = ({
  icon,
  title,
  chartIcon,
  value,
}: {
  icon: string;
  title: string;
  chartIcon: string;
  value: number | string;
}) => {
  return (
    <div className="min-w-[150px] max-w-[300px] flex-1 overflow-hidden rounded-md border">
      <header className="flex flex-row items-center justify-between gap-4 p-2">
        <div className="flex flex-row gap-1">
          <img className="w-4" src={icon} />
          <p className="text-sm text-primary-foreground">{title}</p>
        </div>
        <span className="flex flex-row items-center gap-1 rounded-md bg-[#009A4930] px-1 text-xs text-[#009A49]">
          <img src={chartIcon} alt="" className="h-2" />
          0%
        </span>
      </header>
      <h6 className="my-2 px-2 text-2xl font-medium">{value}</h6>
      <footer className="bg-[#F8F8F8] p-2 text-sm text-accent">
        <p>
          {new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
          })}
        </p>
      </footer>
    </div>
  );
};
const Home = () => {
  const [chartOptions, setChartOptions] = useState({});
  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const toast = useRef<Toast>(null);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  const [data, setData] = useState({
    UsersCount: 0,
    totalRevenue: 0,
    TradesCount: 0,
    CurrenciesCount: 0,
    Trades: [],
    Activities: [],
    Payments: [],
    metrics: null as PlatformMetrics | null,
  });

  useEffect(() => {
    const options = {
      responsive: true,
      scales: {
        x: {
          grid: {
            display: false,
          },
        },
        y: {
          beginAtZero: true,
          grid: {
            display: false,
          },
          ticks: {
            callback: function (value: number) {
              // Format large numbers as 'k' for thousands
              if (value >= 1000) {
                return value / 1000 + 'k';
              }
              return value;
            },
          },
        },
      },
      layout: {
        padding: {
          left: 10,
          right: 10,
          top: 10,
          bottom: 10,
        },
      },
      plugins: {
        legend: { display: false },
      },
    };

    const fetchTrades = async () => {
      try {
        const fetchedTrades = await getTrades('limit=5');
        setTrades(fetchedTrades.trades);
      } catch (err) {
        setError(`Failed to load trades ${err}`);
      } finally {
        setLoading(false);
      }
    };

    fetchTrades();
    setChartOptions(options);
  }, []);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const fetchedAnalytics = await getAnalytics();
        setData(fetchedAnalytics);
      } catch (err) {
        setError(`Failed to load reports ${err}`);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
    const refreshInterval = window.setInterval(fetchAnalytics, 30_000);

    return () => window.clearInterval(refreshInterval);
  }, []);

  const DeleteTrade = async (id: string) => {
    try {
      await deleteTrade(id);
      setTrades((prev) => prev.filter((trade) => trade._id !== id));
      return toast.current?.show({
        severity: 'success',
        summary: 'Success',
        detail: 'Successfully deleted trade.',
      });
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      toast.current?.show({ severity: 'error', summary: 'Error', detail: err.message });
      // setError(`Failed to load trades ${err}`);
    } finally {
      setLoading(false);
    }
  };

  function transformTradesData(trades: ITrade[]) {
    // Helper to format dates
    const formatDate = (isoDate: string) =>
      new Date(isoDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    // Aggregate data by date
    const aggregatedData = trades.reduce(
      (acc: { [key: string]: { trades: number; views: number } }, trade) => {
        const date = formatDate(trade.posted_at);
        if (!acc[date]) {
          acc[date] = { trades: 0, views: 0 };
        }
        acc[date].trades += 1;
        acc[date].views += trade.views;
        return acc;
      },
      {}
    );

    // Convert aggregated data into chart format
    const labels = Object.keys(aggregatedData);
    const tradesData = labels.map((label) => aggregatedData[label].trades);
    const viewsData = labels.map((label) => aggregatedData[label].views);

    return {
      labels,
      datasets: [
        {
          label: 'Number of Trades Posted',
          data: tradesData,
          backgroundColor: 'rgba(35, 27, 58, 1)',
          borderRadius: 10,
          borderSkipped: false,
        },
        {
          label: 'Total Views',
          data: viewsData,
          // backgroundColor: 'rgba(225, 231, 233, 1)',
          backgroundColor: 'rgba(165, 135, 252, 1)',
          borderRadius: 10,
          borderSkipped: false,
        },
      ],
    };
  }

  function transformPaymentsData(transactions: ITransaction[]) {
    // Helper function to format dates to 'MMM DD'
    const formatDate = (dateStr: string) => {
      const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
      return new Date(dateStr).toLocaleDateString(undefined, options);
    };

    // Group transactions by date
    const groupedData = transactions.reduce(
      (acc: { [key: string]: { count: number; totalAmount: number } }, transaction) => {
        const date = formatDate(transaction.transactionDate);
        if (!acc[date]) {
          acc[date] = { count: 0, totalAmount: 0 };
        }
        acc[date].count += 1;
        acc[date].totalAmount += transaction.amount;
        return acc;
      },
      {}
    );

    // Prepare chart data
    const labels = Object.keys(groupedData);
    const tradesCount = labels.map((date) => groupedData[date].count);
    const totalAmounts = labels.map((date) => groupedData[date].totalAmount);

    return {
      labels,
      datasets: [
        {
          label: 'Trades Count',
          data: tradesCount,
          backgroundColor: 'rgba(35, 27, 58, 1)',
          borderRadius: 10,
          borderSkipped: false,
        },
        {
          label: 'Total Amount',
          data: totalAmounts,
          backgroundColor: 'rgba(225, 231, 233, 1)',
          borderRadius: 10,
          borderSkipped: false,
        },
      ],
    };
  }

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <main className="">
      <Toast ref={toast} />
      <ConfirmPopup />
      <div className="flex w-full flex-col gap-4 md:flex-row">
        <div className="flex-1">
          <div className="flex w-full flex-row flex-wrap justify-center gap-2 py-4">
            <Card
              value={data.UsersCount}
              icon={UserIcon}
              title="Total Users"
              chartIcon={UptrendIcon}
            />
            <Card
              value={data.totalRevenue}
              icon={UserIcon}
              title="Total Revenue"
              chartIcon={UptrendIcon}
            />
            <Card
              value={data.TradesCount}
              // timeframe={{ startDate: new Date(), endDate: new Date() }}
              icon={UserIcon}
              title="Total Trades"
              chartIcon={UptrendIcon}
            />
            <Card
              value={data.CurrenciesCount}
              // timeframe={{ startDate: new Date(), endDate: new Date() }}
              icon={UserIcon}
              title="Total Currencies"
              chartIcon={UptrendIcon}
            />
          </div>
          <div className="mt-4 flex flex-col gap-3 md:flex-row">
            <div className="flex-1 rounded-md border p-2">
              <h3 className="text-xl font-semibold">Trade Summary</h3>
              <Chart
                type="bar"
                data={transformTradesData(data.Trades)}
                className="mt-6"
                options={chartOptions}
              />
            </div>
            <div className="flex-1 rounded-md border p-2">
              <h3 className="text-xl font-semibold">Revenue</h3>
              <Chart
                type="bar"
                data={transformPaymentsData(data.Payments)}
                className="mt-6"
                options={chartOptions}
              />
            </div>
          </div>
          <PlatformAnalytics metrics={data.metrics} />
        </div>
        <div className="w-full md:w-1/4">
          <RecentActivities activities={data.Activities} />
        </div>
      </div>

      <section className="mt-6 rounded-md border px-2 py-4">
        <h3 className="text-xl font-semibold">Trade List</h3>

        <DataTable
          value={trades}
          stripedRows
          scrollable
          tableStyle={{ minWidth: '50rem' }}
        >
          <Column header="No" body={(_, options) => options.rowIndex + 1} />
          {/* <Column field="_id" header="ID"></Column> */}
          <Column field="title" header="Title"></Column>
          <Column field="currency" header="Currency"></Column>
          <Column
            field="rate"
            header="Limit (USD)"
            body={(rowData) => (
              <>
                {rowData.minRate} - {rowData.maxRate}
              </>
            )}
          ></Column>
          <Column
            field="status"
            header="Status"
            body={(val) => (
              <div className="mx-auto flex w-fit flex-row items-center gap-1 rounded-full bg-[#00FF7926] px-3 py-1 text-xs text-green-700">
                <div className="h-1 w-1 rounded-full bg-green-700"></div>
                <p className="capitalize">{val.status}</p>
              </div>
            )}
          ></Column>
          <Column
            field="activity"
            header="Activity"
            body={(val) => (
              <div
                onClick={(e) =>
                  confirmPopup({
                    target: e.currentTarget,
                    message: 'Do you want to delete this trade?',
                    icon: 'pi pi-info-circle',
                    defaultFocus: 'reject',
                    acceptClassName: 'bg-green-500 text-white',
                    accept: async () => await DeleteTrade(val._id),
                  })
                }
                className="mx-auto flex w-fit cursor-pointer flex-row items-center gap-0.5 rounded-md border px-3 py-1 text-xs text-accent"
              >
                <DeleteIcon className="h-2.5 w-2.5" />
                Delete
              </div>
            )}
          ></Column>
        </DataTable>
      </section>

      <div className="my-4 flex flex-row justify-end md:hidden">
        <Button
          onClick={() => setIsLogoutModalOpen(true)}
          variant="secondary"
          className="w-full"
        >
          Logout
        </Button>
      </div>

      {isLogoutModalOpen && (
        <LogoutModal
          isOpen={isLogoutModalOpen}
          onClose={() => setIsLogoutModalOpen(false)}
        />
      )}
    </main>
  );
};

export default Home;

interface ITrade {
  _id: string;
  title: string;
  description: string;
  status: 'published' | 'draft' | 'archived'; // Assuming other possible statuses
  rate: string; // e.g., 'NGN1500/$'
  views: number;
  likesCount: number;
  paymentMode: string[]; // e.g., ['Bank Transfer']
  currency: string; // e.g., 'USD/NGN'
  postedBy: string; // User ID or identifier
  posted_at: string; // ISO date string
}
interface ITransaction {
  _id: string;
  user: string; // User ID or identifier
  amount: number; // Transaction amount
  reference: string; // Unique transaction reference
  status: 'pending' | 'completed' | 'failed'; // Adjust based on possible statuses
  transactionDate: string; // ISO date string
}
