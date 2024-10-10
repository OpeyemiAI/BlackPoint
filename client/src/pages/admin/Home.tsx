import Header from '@/components/admin/Header';
import UserIcon from '@/assets/svg/admin/users_small.svg';
import UptrendIcon from '@/assets/svg/admin/uptrend.svg';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Chart } from 'primereact/chart';
import { useEffect, useState } from 'react';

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

const Card = ({ icon, title, chartIcon }) => {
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
            callback: function (value: any) {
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

    setChartData(data);
    setChartOptions(options);
  }, []);

  return (
    <div className="">
      <Header />
      <main className="px-6">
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
          <div className="mt-4 w-1/4 rounded-md border py-2">
            <h3 className="px-2 text-lg font-semibold">Recent Activities</h3>

            <section className="mt-4 flex flex-col gap-3">
              {data.map((item) => {
                return (
                  <div className="border-b px-2 pb-2 text-[#616161]">
                    <p className="text-sm">
                      <span className="mr-1 font-medium">Scam issue report:</span>
                      User Omitoyin David reported "Adewale Ayuba"
                    </p>
                    <footer>
                      <span className="text-xs text-accent-foreground">
                        Oct 12, 2024 07:23PM
                      </span>
                    </footer>
                  </div>
                );
              })}
            </section>
          </div>
        </div>

        <section className="mt-6 rounded-md border px-2 py-4">
          <h3 className="text-xl font-semibold">Trade List</h3>

          <div>
            <DataTable value={data} tableStyle={{ minWidth: '50rem' }}>
              <Column field="no" header="No"></Column>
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
                  <div className="mx-auto w-fit cursor-pointer rounded-md border px-3 py-1 text-xs text-accent">
                    Delete
                  </div>
                )}
              ></Column>
            </DataTable>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
