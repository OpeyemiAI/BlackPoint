import Button from '@/components/ui/Button';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { useState } from 'react';

const data = [
  {
    no: 1,
    id: '#12345',
    name: 'John Doe',
    email: 'johndoe@example.com',
    phoneNumber: '123-456-7890',
    accountType: 'Basic',
    status: 'Active',
  },
  {
    no: 2,
    id: '#54321',
    name: 'Jane Smith',
    email: 'janesmith@example.com',
    phoneNumber: '987-654-3210',
    accountType: 'Premium',
    status: 'Offline',
  },
  {
    no: 3,
    id: '#78901',
    name: 'Bob Johnson',
    email: 'bobjohnson@example.com',
    phoneNumber: '098-765-4321',
    accountType: 'Basic',
    status: 'Active',
  },
  {
    no: 4,
    id: '#78902',
    name: 'Bob Johnson',
    email: 'bobjohnson@example.com',
    phoneNumber: '098-765-4321',
    accountType: 'Basic',
    status: 'Active',
  },
];
const Users = () => {
  const [selectedItems, setSelectedItems] = useState(null);

  return (
    <div className="px-8">
      <header className="mt-12 flex flex-row items-center justify-between border-b py-1">
        <div className="text-sm text-accent">
          <img />
          <h1>All Users</h1>
        </div>

        <Button variant="secondary" className="h-fit !py-1 px-6 text-primary">
          <img />
          Filter
        </Button>
      </header>

      <section className="mt-4 h-full rounded-md border px-2 py-4">
        <h3 className="px-6 font-semibold">User List</h3>
        <DataTable
          selection={selectedItems}
          onSelectionChange={(e) => setSelectedItems(e.value)}
          value={data}
          dataKey="id"
        >
          <Column selectionMode="multiple" headerStyle={{ width: '3rem' }}></Column>
          <Column field="no" header="No" />
          <Column field="id" header="ID" />
          <Column field="name" header="Name" />
          <Column field="email" header="Email" />
          <Column field="phoneNumber" header="Phone Number" />
          <Column field="accountType" header="Account Type" />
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
              <div className="flex flex-row gap-2">
                <div className="mx-auto w-fit cursor-pointer rounded-md border px-3 py-1 text-xs text-accent">
                  <img />
                  Block
                </div>
                <div className="mx-auto w-fit cursor-pointer rounded-md border px-3 py-1 text-xs text-accent">
                  <img />
                  Restrict
                </div>
              </div>
            )}
          ></Column>
        </DataTable>
      </section>
    </div>
  );
};

export default Users;
