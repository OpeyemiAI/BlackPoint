import { AddIcon, DeleteIcon } from '@/assets/svg';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { Dialog } from 'primereact/dialog';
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
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="px-8">
      <h2 className="my-4 text-lg font-semibold">Manage Currencies</h2>

      <section className="mt-8 h-full rounded-md border px-2 py-4">
        <header className="flex w-full flex-row items-center justify-between">
          <h3 className="font-semibold">Currency List</h3>
          <Button
            onClick={() => setIsVisible(true)}
            variant="primary"
            className="flex flex-row !px-8 !py-2 font-light"
          >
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
              <div className="mx-auto flex w-fit cursor-pointer flex-row items-center gap-0.5 rounded-md border px-3 py-1 text-xs text-accent">
                <DeleteIcon className="h-2.5 w-2.5" />
                Delete
              </div>
            )}
          ></Column>
        </DataTable>
      </section>

      <Dialog
        header="Add Currency"
        visible={isVisible}
        draggable={false}
        resizable={false}
        className="h-3/5"
        contentStyle={{
          height: '100%',
        }}
        dismissableMask={true}
        onHide={() => isVisible && setIsVisible(false)}
      >
        <div className="h-full px-8">
          <article className="flex flex-col items-start">
            <h6 className="text-sm font-medium">Currency Name</h6>
            <Input type="text" className="py-2" placeholder="Australian Dollar" />
          </article>
          <article className="mt-3 flex flex-col items-start">
            <h6 className="text-sm font-medium">Currency Symbol</h6>
            <Input type="text" className="py-2" placeholder="AUD" />
          </article>
          <Button className="mt-12 w-full" variant="primary">
            Add Currency
          </Button>
        </div>
      </Dialog>
    </div>
  );
};

export default Currencies;
