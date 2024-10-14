const data = [{}, {}, {}, {}];

const RecentActivities = () => {
  return (
    <div className="mt-4 w-full rounded-md border py-2">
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
  );
};

export default RecentActivities;
