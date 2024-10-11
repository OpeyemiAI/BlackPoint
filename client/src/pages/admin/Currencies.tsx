import { AddIcon } from '@/assets/svg';
import Button from '@/components/ui/Button';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { useState } from 'react';

const data = [
  {
    no: 1,
    symbol: 'USD',
    name: 'United States Dollar',
    currency: 'USD/USD',
    exchangeRate: 1700,
    status: 'Active',
  },
  {
    no: 2,
    symbol: 'NGN',
    name: 'Nigerian Naira',
    currency: 'NGN/USD',
    exchangeRate: 1700,
    status: 'Active',
  },
  {
    no: 3,
    symbol: 'AUD',
    name: 'Australian Dollar',
    currency: 'AUD/USD',
    exchangeRate: 1700,
    status: 'Active',
  },
  {
    no: 4,
    symbol: 'GBP',
    name: 'British Pound Sterling',
    currency: 'GBP/USD',
    exchangeRate: 1700,
    status: 'Active',
  },
];
const Currencies = () => {
  const [selectedItems, setSelectedItems] = useState(null);

  return (
    <div className="px-8">
      <h2 className="my-4 text-lg font-semibold">Manage Currencies</h2>

      <section className="mt-8 h-full rounded-md border px-2 py-4">
        <header className="flex w-full flex-row items-center justify-between">
          <h3 className="font-semibold">Currency List</h3>
          <Button variant="primary" className="flex flex-row !px-8 !py-2 font-light">
            <AddIcon className="h-6 w-fit" />
            Add new
          </Button>
        </header>
        <DataTable value={data}>
          <Column field="no" header="No" />
          <Column field="symbol" header="ID" />
          <Column field="name" header="Name" />
          <Column field="currency" header="Currency" />
          <Column
            field="exchangeRate"
            header="Rate"
            body={(value) => <p>{value.exchangeRate}/$</p>}
          />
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
            field="actions"
            header="Actions"
            body={() => (
              <div className="mx-auto w-fit cursor-pointer rounded-md border px-3 py-1 text-xs text-accent">
                <img />
                Delete
              </div>
            )}
          ></Column>
        </DataTable>
      </section>
    </div>
  );
};

export default Currencies;
