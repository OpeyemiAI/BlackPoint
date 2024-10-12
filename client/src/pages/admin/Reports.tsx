import { DownloadIcon1, DownloadIcon2 } from '@/assets/svg';
import RecentActivities from '@/components/admin/RecentActivities';
import { user } from '@/data';

const Reports = () => {
  return (
    <div className="flex h-screen flex-row gap-4 px-2">
      <div className="h-full flex-1 border-r-2 px-6">
        <h2 className="mt-8 font-semibold">Reports</h2>

        <section className="mt-8 flex flex-col gap-4">
          <div className="border-b-2 pb-2">
            <header className="flex flex-row items-center gap-2">
              <img
                className="h-9 w-9 rounded-full"
                src={user.profilePicture}
                alt={"User's Profile Picture"}
              />
              <div className="">
                <h6 className="text-primary-foreground">Ademidewa Falodunmi</h6>
                <p className="text-sm text-accent">20mins ago</p>
              </div>
            </header>
            <div className="mt-3">
              <p className="text-sm text-accent">
                Hello admin, i was scammed a sum of NGN 300,000 while trying to have a
                trade with user “ishola adewale joshua”. After sending him money he
                refused to release the expected amount of dollars back to me. Here below
                is the proof of transaction and screenshots of our chat from whatsapp,
                kindly resolve this issue as soon as possible
              </p>

              <div className="mt-4 flex w-1/3 flex-row items-center justify-between rounded-md bg-[#F1F1F1] px-6 py-4 text-primary-foreground">
                <div>
                  <p className="mr-2 inline">Proof of scam</p>
                  <DownloadIcon1 className="inline" />
                </div>

                <DownloadIcon2 className="cursor-pointer" />
              </div>
            </div>
          </div>
        </section>
      </div>
      <div className="w-1/4">
        <RecentActivities />
      </div>
    </div>
  );
};

export default Reports;
