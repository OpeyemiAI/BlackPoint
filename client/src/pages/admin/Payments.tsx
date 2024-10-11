import { ArrowLeft } from '@/assets/svg';
import RecentActivities from '@/components/admin/RecentActivities';
import Button from '@/components/ui/Button';

const Payments = () => {
  return (
    <div className="flex w-full flex-row gap-4 px-8">
      <div className="mt-4 flex-1">
        <h2 className="text-lg font-semibold">Transaction History</h2>
        <div className="mt-4 flex flex-row items-center gap-6">
          <Button variant="secondary" className="!border-accent-foreground">
            Today
          </Button>
          <div className="flex flex-row">
            <Button
              variant="secondary"
              className="w-fit rounded-r-none !border-accent-foreground"
            >
              Last 7 days <ArrowLeft className="inline" />
            </Button>
            <Button
              variant="secondary"
              className="rounded-l-none !border-accent-foreground"
            >
              Sept 20 - Sept 27 2024
            </Button>
          </div>
        </div>

        <section className="mt-12">
          <div className="flex w-full flex-row items-center justify-between rounded-md border p-4">
            <div className="flex flex-row items-center gap-4">
              <div className="grid h-24 w-24 place-content-center rounded-full bg-[#7C52F429]">
                <ArrowLeft className="h-12 w-12 -rotate-45 text-primary" />
              </div>
              <div className="">
                <h4 className="text-lg text-primary-foreground">
                  Received from <span className="capitalize">ADEWOLE YAKUBU LERE</span>
                </h4>
                <span className="text-sm text-accent">Sept 22, 2024, 09:12 PM</span>
              </div>
            </div>
            <p className="text-lg font-medium text-primary-foreground">+NGN 90,000</p>
          </div>
        </section>
      </div>
      <div className="mt-6 w-1/4">
        <RecentActivities />
      </div>
    </div>
  );
};

export default Payments;
