import Button from '@/components/ui/Button';
import { Column } from 'primereact/column';
import {
  DataTable,
  DataTableSelectionSingleChangeEvent,
  DataTableValueArray,
} from 'primereact/datatable';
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
  const [selectedItems, setSelectedItems] = useState<DataTableValueArray>([]);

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
          onSelectionChange={(
            e: DataTableSelectionSingleChangeEvent<DataTableValueArray>
          ) => setSelectedItems(e.value as DataTableValueArray)}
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
                <div className="mx-auto flex w-fit cursor-pointer flex-row items-center gap-1 rounded-md border px-3 py-1 text-xs text-accent">
                  <svg
                    width="9"
                    height="9"
                    viewBox="0 0 9 9"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2.25 3.75V3C2.25 1.75875 2.625 0.75 4.5 0.75C6.375 0.75 6.75 1.75875 6.75 3V3.75"
                      stroke="#8B8B8B"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M4.5 6.9375C5.01777 6.9375 5.4375 6.51777 5.4375 6C5.4375 5.48223 5.01777 5.0625 4.5 5.0625C3.98223 5.0625 3.5625 5.48223 3.5625 6C3.5625 6.51777 3.98223 6.9375 4.5 6.9375Z"
                      stroke="#8B8B8B"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M6.375 8.25H2.625C1.125 8.25 0.75 7.875 0.75 6.375V5.625C0.75 4.125 1.125 3.75 2.625 3.75H6.375C7.875 3.75 8.25 4.125 8.25 5.625V6.375C8.25 7.875 7.875 8.25 6.375 8.25Z"
                      stroke="#8B8B8B"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  Restrict
                </div>

                <div className="mx-auto flex w-fit cursor-pointer flex-row items-center gap-1 rounded-md border px-3 py-1 text-xs text-accent">
                  <svg
                    width="9"
                    height="9"
                    viewBox="0 0 9 9"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M4.5 8.25C3.98125 8.25 3.49375 8.1515 3.0375 7.9545C2.58125 7.7575 2.18438 7.49038 1.84688 7.15313C1.50938 6.81588 1.24225 6.419 1.0455 5.9625C0.848751 5.506 0.75025 5.0185 0.75 4.5C0.74975 3.9815 0.848251 3.494 1.0455 3.0375C1.24275 2.581 1.50988 2.18413 1.84688 1.84688C2.18388 1.50963 2.58075 1.2425 3.0375 1.0455C3.49425 0.8485 3.98175 0.75 4.5 0.75C5.01825 0.75 5.50575 0.8485 5.9625 1.0455C6.41925 1.2425 6.81613 1.50963 7.15313 1.84688C7.49013 2.18413 7.75738 2.581 7.95488 3.0375C8.15238 3.494 8.25075 3.9815 8.25 4.5C8.24925 5.0185 8.15075 5.506 7.9545 5.9625C7.75825 6.419 7.49113 6.81588 7.15313 7.15313C6.81513 7.49038 6.41825 7.75762 5.9625 7.95487C5.50675 8.15212 5.01925 8.2505 4.5 8.25ZM4.5 7.5C4.8375 7.5 5.1625 7.44537 5.475 7.33612C5.7875 7.22687 6.075 7.069 6.3375 6.8625L2.1375 2.6625C1.93125 2.925 1.77338 3.2125 1.66388 3.525C1.55438 3.8375 1.49975 4.1625 1.5 4.5C1.5 5.3375 1.79063 6.04687 2.37188 6.62812C2.95313 7.20937 3.6625 7.5 4.5 7.5ZM6.8625 6.3375C7.06875 6.075 7.22663 5.7875 7.33613 5.475C7.44563 5.1625 7.50025 4.8375 7.5 4.5C7.5 3.6625 7.20937 2.95312 6.62813 2.37187C6.04688 1.79062 5.3375 1.5 4.5 1.5C4.1625 1.5 3.8375 1.55462 3.525 1.66387C3.2125 1.77312 2.925 1.931 2.6625 2.1375L6.8625 6.3375Z"
                      fill="#8B8B8B"
                      stroke="#8B8B8B"
                      stroke-width="0.5"
                    />
                  </svg>
                  Block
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
