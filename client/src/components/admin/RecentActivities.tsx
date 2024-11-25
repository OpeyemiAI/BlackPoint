// const data = [{}, {}, {}, {}];

const RecentActivities = ({
  activities,
}: {
  activities: {
    _id: string;
    type: string;
    title: string;
    description: string;
    createdAt: string;
    updatedAt: string;
  }[];
}) => {
  const formatDate = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    };
    const datePart = new Intl.DateTimeFormat('en-US', options).format(date);

    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;

    return `${datePart} ${hours}:${minutes}${ampm}`;
  };

  return (
    <div className="mt-4 w-full rounded-md border py-2">
      <h3 className="px-2 text-lg font-semibold">Recent Activities</h3>

      <section className="mt-4 flex flex-col gap-3">
        {activities.length === 0 && (
          <div className="my-5 flex justify-center">
            <p>No recent activities...</p>
          </div>
        )}
        {activities.map((activity) => {
          return (
            <div className="border-b px-2 pb-2 text-[#616161]">
              <p className="text-sm">
                <span className="mr-1 font-medium">{activity.title}:</span>
                {activity.description}
              </p>
              <footer>
                <span className="text-xs text-accent-foreground">
                  {formatDate(new Date(activity.createdAt))}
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
