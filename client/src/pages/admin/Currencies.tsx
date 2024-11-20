import {
  createCurrency,
  deleteCurrency,
  getCurrencies,
  manageCurrency,
} from '@/api/currencies';
import { AddIcon, DeleteIcon } from '@/assets/svg';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Currency } from '@/types';
import { Column } from 'primereact/column';
import { ConfirmPopup, confirmPopup } from 'primereact/confirmpopup';
import { DataTable } from 'primereact/datatable';
import { Toast } from 'primereact/toast';
import { useEffect, useRef, useState } from 'react';
import Loader from '../Loader';
import { Modal } from '@/components/ui/Modal';
import Label from '@/components/ui/Label';

const Currencies = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<null | string>(null);
  const [data, setData] = useState({
    symbol: '',
    name: '',
    rate: '',
  });
  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const toast = useRef<Toast>(null);

  useEffect(() => {
    // Fetch the trades from the server on component mount
    const fetchCurrencies = async () => {
      try {
        const fetchedCurrencies = await getCurrencies();
        console.log(fetchedCurrencies);
        setCurrencies(fetchedCurrencies.currencies);
      } catch (err) {
        setError(`Failed to load currencies ${err}`);
      } finally {
        setLoading(false);
      }
    };

    fetchCurrencies();
  }, []);

  const DeleteCurrency = async (id: string) => {
    try {
      await deleteCurrency(id);
      setCurrencies(currencies.filter((currency) => currency._id !== id));
      return toast.current?.show({
        severity: 'success',
        summary: 'Success',
        detail: 'Successfully deleted currency.',
      });
    } catch (err) {
      toast.current?.show({
        severity: 'error',
        summary: 'Error',
        detail: (err as Error).message,
      });
      // setError(`Failed to load trades ${err}`);
    } finally {
      setLoading(false);
    }
  };

  const CreateCurrency = async () => {
    if (!data.name || !data.symbol || !data.rate) {
      toast.current?.show({
        severity: 'error',
        summary: 'Validation Error',
        detail: 'Please fill out all fields.',
      });
      return;
    }

    // Convert rate to a number and check validity
    const rateNumber = parseFloat(data.rate);
    if (isNaN(rateNumber) || rateNumber <= 0) {
      toast.current?.show({
        severity: 'error',
        summary: 'Invalid Rate',
        detail: 'Rate must be a positive number.',
      });
      return;
    }

    try {
      const response = await createCurrency(data);
      console.log({ response });
      // const newCurrency
      // Closes the dialog overlay
      setIsVisible(false);
      setCurrencies((prev) => [...prev, response]);
      return toast.current?.show({
        severity: 'success',
        summary: 'Success',
        detail: 'Successfully created currency.',
      });
    } catch (err) {
      toast.current?.show({
        severity: 'error',
        summary: 'Error',
        detail: (err as Error).message,
      });
      // setError(`Failed to load trades ${err}`);
    } finally {
      setLoading(false);
    }
  };

  const ManageCurrency = async (id: string, status: 'ACTIVATE' | 'DEACTIVATE') => {
    try {
      await manageCurrency(id, {
        active: status === 'ACTIVATE' ? true : false,
      });

      setCurrencies((prev) => {
        return prev.map((currency) =>
          currency._id === id ? { ...currency, active: status === 'ACTIVATE' } : currency
        );
      });

      return toast.current?.show({
        severity: 'success',
        summary: 'Success',
        detail: `Successfully ${status === 'ACTIVATE' ? 'activated' : 'deactivated'} currency.`,
      });
    } catch (err) {
      toast.current?.show({
        severity: 'error',
        summary: 'Error',
        detail: (err as Error).message,
      });
      // setError(`Failed to load trades ${err}`);
    } finally {
      setLoading(false);
    }
  };

  const [isVisible, setIsVisible] = useState(false);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return;
  }

  return (
    <div className="">
      <Toast ref={toast} />
      <ConfirmPopup />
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
        <DataTable value={currencies}>
          <Column header="No" body={(_, options) => options.rowIndex + 1} />
          {/* <Column field="symbol" header="ID" /> */}
          <Column field="name" header="Name" />
          <Column field="symbol" header="Currency" />
          <Column field="rate" header="Rate" body={(value) => <p>{value.rate}/$</p>} />
          <Column
            field="status"
            header="Status"
            body={(item) => {
              return (
                <div
                  className={`mx-auto flex w-fit flex-row items-center gap-1 rounded-full ${item.active ? 'bg-[#00FF7926] text-green-700' : 'bg-[#ff7b0840] text-red-700'} px-3 py-1 text-xs`}
                >
                  <div
                    className={`h-1 w-1 rounded-full ${item.active ? 'bg-green-700' : 'bg-red-700'}`}
                  ></div>
                  <p>{item.active ? 'Active' : 'Deactivated'}</p>
                </div>
              );
            }}
          ></Column>
          <Column
            field="actions"
            header="Actions"
            body={(item) => (
              <div className="flex flex-row items-center justify-center gap-2">
                <div
                  onClick={(e) =>
                    confirmPopup({
                      target: e.currentTarget,
                      message: `Are you sure you want to ${item.active ? 'deactivate' : 'activate'} this currency?`,
                      icon: 'pi pi-info-circle',
                      defaultFocus: 'reject',
                      acceptClassName: 'bg-green-500 text-white',
                      accept: async () =>
                        await ManageCurrency(
                          item._id,
                          item.active ? 'DEACTIVATE' : 'ACTIVATE'
                        ),
                    })
                  }
                  className="flex w-fit cursor-pointer flex-row items-center gap-0.5 rounded-md border px-3 py-1 text-xs text-accent"
                >
                  <DeleteIcon className="h-2.5 w-2.5" />
                  {item.active ? 'Deactivate' : 'Activate'}
                </div>
                <div
                  onClick={(e) =>
                    confirmPopup({
                      target: e.currentTarget,
                      message: 'Are you sure you want to delete this currency?',
                      icon: 'pi pi-info-circle',
                      defaultFocus: 'reject',
                      acceptClassName: 'bg-green-500 text-white',
                      accept: async () => await DeleteCurrency(item._id),
                    })
                  }
                  className="flex w-fit cursor-pointer flex-row items-center gap-0.5 rounded-md border px-3 py-1 text-xs text-accent"
                >
                  <DeleteIcon className="h-2.5 w-2.5" />
                  Delete
                </div>
              </div>
            )}
          ></Column>
        </DataTable>
      </section>

      {/* <Dialog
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
      > */}
      <Modal isOpen={isVisible} onClose={() => setIsVisible(false)} title="Add Currency">
        <div className="space-y-4">
          <Label id="currencyName" text="Currency Name">
            <Input
              value={data.name}
              type="text"
              onChange={(e) => setData((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="Australian Dollar"
            />
          </Label>

          <Label id="symbol" text="Currency Symbol">
            <Input
              value={data.symbol}
              onChange={(e) => setData((prev) => ({ ...prev, symbol: e.target.value }))}
              type="text"
              placeholder="AUD"
            />
          </Label>

          <Label id="rate" text="Rate">
            <Input
              value={data.rate}
              onChange={(e) => setData((prev) => ({ ...prev, rate: e.target.value }))}
              type="number"
              placeholder="1500"
            />
          </Label>
        </div>

        <Button onClick={CreateCurrency} className="mt-12 w-full" variant="primary">
          Add Currency
        </Button>
      </Modal>
      {/* </Dialog> */}
    </div>
  );
};

export default Currencies;
