import UserIcon from '@/assets/svg/admin/users_small.svg';
import UptrendIcon from '@/assets/svg/admin/uptrend.svg';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Chart } from 'primereact/chart';
import { useEffect, useState } from 'react';
import RecentActivities from '@/components/admin/RecentActivities';
import { DeleteIcon } from '@/assets/svg';
import { Trade } from '@/types';
import { getTrades } from '@/api/trade';
import Loader from '../Loader';

const data = [
  {
    no: 1,
    id: '#12345',
    name: 'Adewale Ayuba',
    currency: 'USD/NGN',
    rate: '1700/$',
    status: 'active',
  },
  {
    no: 2,
    id: '#12345',
    name: 'Adewale Ayuba',
    currency: 'USD/NGN',
    rate: '1700/$',
    status: 'active',
  },
  {
    no: 3,
    id: '#12345',
    name: 'Adewale Ayuba',
    currency: 'USD/NGN',
    rate: '1700/$',
    status: 'active',
  },
  {
    no: 4,
    id: '#12345',
    name: 'Adewale Ayuba',
    currency: 'USD/NGN',
    rate: '1700/$',
    status: 'active',
  },
];

const Card = ({
  icon,
  title,
  chartIcon,
}: {
  icon: string;
  title: string;
  chartIcon: string;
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
          33.8%
        </span>
      </header>
      <h6 className="my-2 px-2 text-2xl font-medium">1200</h6>
      <footer className="bg-[#F8F8F8] p-2 text-sm text-accent">
        <p>From Jan 20 - Oct 01, 2024</p>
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
        const trades = await getTrades();
        console.log(trades);
        setTrades(trades.trades);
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

  if (loading) {
    return <Loader />;
  }

  // TODO: Render an error page ?
  if (error) {
    return;
  }

  return (
    <main className="">
      <div className="flex w-full flex-row gap-4">
        <div className="flex-1">
          <div className="flex w-full flex-row flex-wrap justify-center gap-2 py-4">
            <Card icon={UserIcon} title="New Users" chartIcon={UptrendIcon} />
            <Card icon={UserIcon} title="New Users" chartIcon={UptrendIcon} />
            <Card icon={UserIcon} title="New Users" chartIcon={UptrendIcon} />
            <Card icon={UserIcon} title="New Users" chartIcon={UptrendIcon} />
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
          <RecentActivities />
        </div>
      </div>

      <section className="mt-6 rounded-md border px-2 py-4">
        <h3 className="text-xl font-semibold">Trade List</h3>

        <div>
          <DataTable value={data} tableStyle={{ minWidth: '50rem' }}>
            <Column header="No" body={(_, options) => options.rowIndex + 1} />
            <Column field="id" header="ID"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="currency" header="Currency"></Column>
            <Column field="rate" header="Rate"></Column>
            <Column
              field="status"
              header="Status"
              body={() => (
                <div className="mx-auto flex w-fit flex-row items-center gap-1 rounded-full bg-[#00FF7926] px-3 py-1 text-xs text-green-700">
                  <div className="h-1 w-1 rounded-full bg-green-700"></div>
                  <p>Active</p>
                </div>
              )}
            ></Column>
            <Column
              field="activity"
              header="Activity"
              body={() => (
                <div className="mx-auto flex w-fit cursor-pointer flex-row items-center gap-0.5 rounded-md border px-3 py-1 text-xs text-accent">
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
