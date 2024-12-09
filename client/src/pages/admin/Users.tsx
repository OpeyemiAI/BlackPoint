import Button from '@/components/ui/Button';
import { Column } from 'primereact/column';
import {
  DataTable,
  DataTableSelectionSingleChangeEvent,
  DataTableValueArray,
} from 'primereact/datatable';
import { MouseEvent, useEffect, useRef, useState } from 'react';
import Loader from '../Loader';
import { User } from '@/types';
import { ConfirmPopup, confirmPopup } from 'primereact/confirmpopup';
import { Toast } from 'primereact/toast';
import { deleteUser, getUser, getUsers, manageUser } from '@/api/user';
import { Modal } from '@/components/ui/Modal';

interface UsersProps extends User {
  reviewCount: number;
  tradesCount: number;
  reportsCount: number;
  totalTradesViews: number;
}

const Users = () => {
  const [selectedItems, setSelectedItems] = useState<DataTableValueArray>([]);
  const [popup, setPopup] = useState<{ visible: boolean; data: UsersProps | undefined }>({
    visible: false,
    data: undefined,
  });
  const toast = useRef<Toast>(null);

  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const manage = async (id: string, action: 'block' | 'restrict' | 'activate') => {
    try {
      const managedUser = await manageUser({ id, action });
      setPopup(() => ({ data: undefined, visible: false }));
      setUsers((prev) => {
        return prev.map((user) => {
          if (user._id === id) {
            return { ...user, status: managedUser.status };
          }
          return user;
        });
      });
      return toast.current?.show({
        severity: 'success',
        summary: 'Success',
        detail: 'Successfully managed user.',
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

  const DeleteUser = async (id: string) => {
    try {
      await deleteUser(id);
      setPopup(() => ({ data: undefined, visible: false }));
      setUsers((prev) => prev.filter((user) => user._id !== id));
      return toast.current?.show({
        severity: 'success',
        summary: 'Success',
        detail: 'Successfully deleted user.',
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

  const confirmRestrict = (
    event:
      | MouseEvent<HTMLDivElement, globalThis.MouseEvent>
      | MouseEvent<HTMLButtonElement, globalThis.MouseEvent>,
    id: string
  ) => {
    confirmPopup({
      target: event.currentTarget,
      message: 'Do you want to restrict this user?',
      icon: 'pi pi-info-circle',
      defaultFocus: 'reject',
      acceptClassName: 'bg-green-500 text-white',
      accept: async () => await manage(id, 'restrict'),
    });
  };

  const confirmBlock = (
    event: MouseEvent<HTMLDivElement, globalThis.MouseEvent>,
    id: string
  ) => {
    confirmPopup({
      target: event.currentTarget,
      message: 'Do you want to block this user?',
      icon: 'pi pi-info-circle',
      defaultFocus: 'reject',
      acceptClassName: 'bg-green-500 text-white',
      accept: async () => await manage(id, 'block'),
    });
  };

  useEffect(() => {
    // Fetch the trades from the server on component mount
    const fetchUsers = async () => {
      try {
        const fetchedUsers = await getUsers();
        // console.log(fetchedUsers);
        setUsers(fetchedUsers.users);
      } catch (err) {
        setError(`Failed to load trades ${err}`);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return;
  }

  const handleRowDoubleClick = async (user: User) => {
    try {
      // setLoading(true);
      const {
        user: userData,
        reportsCount,
        reviewCount,
        totalTradesViews,
        tradesCount,
      } = await getUser(user._id);
      console.log('Response is ', await getUser(user._id));
      console.log({ reportsCount, reviewCount, totalTradesViews, tradesCount });
      setPopup({
        visible: true,
        data: { ...userData, reportsCount, reviewCount, totalTradesViews, tradesCount },
      });
    } catch (err) {
      toast.current?.show({
        severity: 'error',
        summary: 'Error',
        detail: `Failed to fetch user data: ${(err as Error).message}`,
      });
    } finally {
      setLoading(false);
    }
  };

  const StatusColor: { [key: string]: { container: string; div: string } } = {
    active: {
      container: 'bg-[#00FF7926] text-green-700',
      div: 'bg-green-700',
    },
    restricted: {
      container: 'text-orange-700 bg-[#ff363640]',
      div: 'bg-orange-700',
    },
    blocked: {
      container: 'bg-[#ff7b0840] text-red-700',
      div: 'bg-red-700',
    },
  };
  return (
    <div className="">
      <ConfirmPopup />
      <Toast ref={toast} />
      <header className="mt-12 flex flex-row items-center justify-between border-b py-1">
        <div className="text-sm text-accent">
          <img />
          <h1>All Users</h1>
        </div>

        {/* <Button variant="secondary" className="h-fit !py-1 px-6 text-primary">
          <img />
          Filter
        </Button> */}
      </header>

      <section className="mt-4 h-full rounded-md border px-2 py-4">
        <h3 className="px-2 font-semibold">User List</h3>
        <DataTable
          selection={selectedItems}
          onSelectionChange={(
            e: DataTableSelectionSingleChangeEvent<DataTableValueArray>
          ) => setSelectedItems(e.value as DataTableValueArray)}
          value={users}
          dataKey="_id"
          onRowDoubleClick={({ data }) => handleRowDoubleClick(data as User)}
        >
          {/* <Column selectionMode="multiple" headerStyle={{ width: '3rem' }}></Column> */}
          <Column headerStyle={{ width: '3rem' }}></Column>
          <Column header="No" body={(_, options) => options.rowIndex + 1} />
          <Column
            body={(val) => {
              return `${val.firstName} ${val.lastName}`;
            }}
            header="Name"
          />
          <Column field="email" header="Email" />
          <Column field="phoneNumber" header="Phone Number" />
          <Column field="subscription.type" header="Account Type" />
          <Column
            field="status"
            header="Status"
            body={(val) => (
              <div
                className={`camx-auto flex w-fit flex-row items-center gap-1 rounded-full ${StatusColor[val.status].container} px-3 py-1 text-xs`}
              >
                <div
                  className={`h-1 w-1 rounded-full ${StatusColor[val.status].div}`}
                ></div>
                <p className="capitalize">{val.status}</p>
              </div>
            )}
          ></Column>
          <Column
            field="actions"
            header="Actions"
            body={(val) => (
              <div className="">
                {val.status.toLowerCase() === 'active' ? (
                  <div className="flex flex-row gap-2">
                    <div
                      onClick={(e) => confirmRestrict(e, val._id)}
                      className="mx-auto flex w-fit cursor-pointer flex-row items-center gap-1 rounded-md border px-3 py-1 text-xs text-accent"
                    >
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
                      {val.status.toLowerCase() === 'active' ? 'Restrict' : 'Unrestrict'}
                    </div>

                    <div
                      onClick={(e) => confirmBlock(e, val._id)}
                      className="mx-auto flex w-fit cursor-pointer flex-row items-center gap-1 rounded-md border px-3 py-1 text-xs text-accent"
                    >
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
                ) : (
                  <div
                    onClick={(e) =>
                      confirmPopup({
                        target: e.currentTarget,
                        message: `Do you want to ${val.status.toLowerCase() === 'restricted' ? 'unrestrict' : 'unblock'} this user?`,
                        icon: 'pi pi-info-circle',
                        defaultFocus: 'reject',
                        acceptClassName: 'bg-green-500 text-white',
                        accept: async () => await manage(val._id, 'activate'),
                      })
                    }
                    className="mx-auto flex w-fit cursor-pointer flex-row items-center gap-1 rounded-md border px-3 py-1 text-xs text-accent"
                  >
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
                    {val.status.toLowerCase() === 'restricted' ? 'Unrestrict' : 'Unblock'}
                  </div>
                )}
              </div>
            )}
          ></Column>
        </DataTable>
      </section>

      <Modal
        isOpen={popup.visible}
        onClose={() => {
          if (!popup.visible) return;
          setPopup({ visible: false, data: undefined });
        }}
        className="!w-full"

        // draggable={false}
        // header="Personal Details"
        // visible={popup.visible}
        // style={{ width: '50vw' }}
        // onHide={() => {
        //   if (!popup.visible) return;
        //   setPopup({ visible: false, data: undefined });
        // }}
      >
        {/* <main className="grid place-items-center"> */}
        <img
          draggable={false}
          src={popup.data?.profilePicture}
          className="mx-auto h-40 w-40 rounded-full object-cover object-center"
        />
        <div className="mt-4 flex flex-wrap space-y-1 px-4">
          <div className="flex w-full flex-wrap justify-between">
            <article className="flex flex-row items-center gap-1">
              <label className="block text-accent">First Name:</label>
              <p className="text-primary-foreground">{popup.data?.firstName}</p>
            </article>
            <article className="flex flex-row items-center gap-1">
              <label className="block text-accent">Last Name:</label>
              <p className="text-primary-foreground">{popup.data?.lastName}</p>
            </article>
          </div>
          <article className="flex flex-row items-center gap-1">
            <label className="block text-accent">Email:</label>
            <p className="text-primary-foreground">{popup.data?.email}</p>
          </article>
          <article className="flex w-full flex-row items-center gap-1">
            <label className="block text-accent">Phone Number:</label>
            <p className="text-primary-foreground">{popup.data?.phoneNumber}</p>
          </article>
          <article className="flex flex-row items-center gap-1">
            <label className="block text-accent">Account Type:</label>
            <p className="text-primary-foreground">{popup.data?.subscription.type}</p>
          </article>

          <div className="flex w-full justify-between">
            <article className="flex flex-row items-center gap-1">
              <label className="block text-accent">Total Trades:</label>
              <p className="text-primary-foreground">{popup.data?.tradesCount || 0}</p>
            </article>

            <article className="flex flex-row items-center gap-1">
              <label className="block text-accent">Total Trade Views:</label>
              <p className="text-primary-foreground">
                {popup.data?.totalTradesViews || 0}
              </p>
            </article>
          </div>

          <div className="flex w-full justify-between">
            <article className="flex flex-row items-center gap-1">
              <label className="block text-accent">Total Reports:</label>
              <p className="text-primary-foreground">{popup.data?.reportsCount || 0}</p>
            </article>

            <article className="flex flex-row items-center gap-1">
              <label className="block text-accent">Total Reviews</label>
              <p className="text-primary-foreground">{popup.data?.reviewCount || 0}</p>
            </article>
          </div>
          <article className="flex flex-row items-center gap-1">
            <label className="block text-accent">Member Since:</label>
            <p className="text-primary-foreground">
              {popup.data?.createdAt &&
                new Date(popup.data?.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                })}
            </p>
          </article>
        </div>
        <div className="mt-4 flex flex-wrap justify-between space-y-1 px-4">
          {popup.data?.status === 'active' && (
            <Button
              onClick={(e) => popup.data?._id && confirmRestrict(e, popup.data._id)}
              // className="mt-12 text-nowrap"
              variant="primary"
            >
              Restrict Account
            </Button>
          )}

          {popup.data?.status === 'restricted' && (
            <Button
              onClick={(e) =>
                confirmPopup({
                  target: e.currentTarget,
                  message: 'Do you want to restrict this user?',
                  icon: 'pi pi-info-circle',
                  defaultFocus: 'reject',
                  acceptClassName: 'bg-green-500 text-white',
                  accept: async () =>
                    popup.data && (await manage(popup.data?._id, 'activate')),
                })
              }
              // className="mt-12"
              variant="primary"
            >
              Unrestrict Account
            </Button>
          )}
          <Button
            onClick={(event) =>
              confirmPopup({
                target: event.currentTarget,
                message: 'Do you want to delete this user?',
                icon: 'pi pi-info-circle',
                defaultFocus: 'reject',
                acceptClassName: 'bg-green-500 text-white',
                accept: async () => popup.data && (await DeleteUser(popup.data._id)),
              })
            }
            // className="mt-12 text-primary"
            variant="secondary"
          >
            Delete Account
          </Button>
        </div>
        <div className="my-4 flex w-full flex-row justify-between px-2">
          <div>
            <div className="flex flex-col gap-1">
              {/* <article className="flex flex-row items-center gap-1">
                  <label className="block text-accent">Ads Posted:</label>
                  <p className="text-primary-foreground">155</p>
                </article> */}
            </div>

            {/* </div>
          <div> */}
            {/* <div className="flex flex-col gap-1">
              <article className="flex flex-row items-center gap-1">
                <label className="block text-accent">Last Name:</label>
                <p className="text-primary-foreground">{popup.data?.lastName}</p>
              </article> */}

            {/* <article className="flex flex-row items-center gap-1">
                  <label className="block text-accent">Reports:</label>
                  <p className="text-primary-foreground">10</p>
                </article>
                <article className="flex flex-row items-center gap-1">
                  <label className="block text-accent">Total Views:</label>
                  <p className="text-primary-foreground">{}</p>
                </article>
                <article className="flex flex-row items-center gap-1">
                  <label className="block text-accent">Total Likes</label>
                  <p className="text-primary-foreground">205</p>
                </article> */}
            {/* </div> */}
          </div>
        </div>
        {/* </main> */}
      </Modal>
    </div>
  );
};

export default Users;
