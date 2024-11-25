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

const Card = ({
  icon,
  title,
  chartIcon,
  value,
  timeframe,
}: {
  icon: string;
  title: string;
  chartIcon: string;
  value: number | string;
  timeframe: {
    startDate: string;
    endDate: string;
  };
}) => {
  return (
    <div className="max-w-[300px] flex-1 overflow-hidden rounded-md border">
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
          From{' '}
          {new Date(timeframe.startDate).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
          })}{' '}
          to{' '}
          {new Date(timeframe.endDate).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
          })}
        </p>
      </footer>
    </div>
  );
};
const Home = () => {
  const [chartData, setChartData] = useState({});
  const [chartOptions, setChartOptions] = useState({});
  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const toast = useRef<Toast>(null);
  const [data, setData] = useState({
    timeframe: {
      start: '2024-10-26T07:18:51.911Z',
      end: '2024-10-26T07:18:51.911Z',
    },
    UsersCount: 0,
    totalRevenue: 0,
    TradesCount: 0,
    CurrenciesCount: 0,
    Trades: [],
    Activities: [],
  });

  useEffect(() => {
    const data = {
      labels: ['Sept 29', 'Sept 30', 'Oct 1', 'Oct 2'],
      datasets: [
        {
          label: 'Bar 1',
          data: [20000, 50000, 20000, 40000],
          backgroundColor: 'rgba(35, 27, 58, 1)',
          borderRadius: 10,
          borderSkipped: false,
        },
        {
          label: 'Bar 2',
          data: [50000, 45000, 15000, 25000],
          backgroundColor: 'rgba(225, 231, 233, 1)',

          borderRadius: 10,
          borderSkipped: false,
        },
        {
          label: 'Bar 3',
          data: [30000, 30000, 40000, 40000],
          backgroundColor: 'rgba(165, 135, 252, 1)',
          borderRadius: 10,
          borderSkipped: false,
        },
      ],
    };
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

    setChartData(data);
    setChartOptions(options);
  }, []);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const fetchedAnalytics = await getAnalytics(undefined);
        setData(fetchedAnalytics);
        console.log(fetchedAnalytics);
      } catch (err) {
        setError(`Failed to load reports ${err}`);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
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

  if (loading) {
    return <Loader />;
  }

  // TODO: Render an error page ?
  if (error) {
    return;
  }

  return (
    <main className="">
      <Toast ref={toast} />
      <ConfirmPopup />
      <div className="flex w-full flex-row gap-4">
        <div className="flex-1">
          <div className="flex w-full flex-row flex-wrap justify-center gap-2 py-4">
            <Card
              value={data.UsersCount}
              timeframe={{ startDate: data.timeframe.start, endDate: data.timeframe.end }}
              icon={UserIcon}
              title="Total Users"
              chartIcon={UptrendIcon}
            />
            <Card
              value={data.totalRevenue}
              timeframe={{ startDate: data.timeframe.start, endDate: data.timeframe.end }}
              icon={UserIcon}
              title="Total Revenue"
              chartIcon={UptrendIcon}
            />
            <Card
              value={data.TradesCount}
              timeframe={{ startDate: data.timeframe.start, endDate: data.timeframe.end }}
              icon={UserIcon}
              title="Total Trades"
              chartIcon={UptrendIcon}
            />
            <Card
              value={data.CurrenciesCount}
              timeframe={{ startDate: data.timeframe.start, endDate: data.timeframe.end }}
              icon={UserIcon}
              title="Total Currencies"
              chartIcon={UptrendIcon}
            />
          </div>
          <div className="mt-4 flex flex-row gap-3">
            <div className="flex-1 rounded-md border p-2">
              <h3 className="text-xl font-semibold">Trade Summary</h3>
              <Chart
                type="bar"
                data={chartData}
                className="mt-6"
                options={chartOptions}
              />
            </div>
            <div className="flex-1 rounded-md border p-2">
              <h3 className="text-xl font-semibold">Revenue</h3>
              <Chart
                type="bar"
                data={chartData}
                className="mt-6"
                options={chartOptions}
              />
            </div>
          </div>
        </div>
        <div className="w-1/4">
          <RecentActivities activities={data.Activities} />
        </div>
      </div>

      <section className="mt-6 rounded-md border px-2 py-4">
        <h3 className="text-xl font-semibold">Trade List</h3>

        <div>
          <DataTable value={trades} tableStyle={{ minWidth: '50rem' }}>
            <Column header="No" body={(_, options) => options.rowIndex + 1} />
            {/* <Column field="_id" header="ID"></Column> */}
            <Column field="title" header="Title"></Column>
            <Column field="currency" header="Currency"></Column>
            <Column field="rate" header="Rate"></Column>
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
        </div>
      </section>
    </main>
  );
};

export default Home;
