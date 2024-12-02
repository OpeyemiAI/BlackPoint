import { getReports } from '@/api/report';
import { DownloadIcon1, DownloadIcon2 } from '@/assets/svg';
// import RecentActivities from '@/components/admin/RecentActivities';
import { Report } from '@/types';
import { useEffect, useState } from 'react';
import Loader from '../Loader';

const Reports = () => {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const fetchedReports = await getReports();
        setReports(fetchedReports.reports);
        // console.log(fetchedReports);
      } catch (err) {
        setError(`Failed to load reports ${err}`);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="flex h-screen flex-row gap-4">
      <div className="h-full flex-1 border-r-2 px-1">
        <h2 className="mt-8 font-semibold">Reports</h2>

        <section className="mt-8 flex flex-col gap-4">
          {reports.map((report) => {
            return (
              <div className="border-b-2 pb-2">
                <header className="flex flex-row items-center gap-2">
                  <img
                    className="h-9 w-9 rounded-full"
                    src={report.postedBy.profilePicture}
                    alt={`${report.postedBy.firstName}'s Profile Picture`}
                  />
                  <div className="">
                    <h6 className="capitalize text-primary-foreground">
                      {report.postedBy.firstName} {report.postedBy.lastName}
                    </h6>
                    <p className="text-sm text-accent">{report.createdAt}</p>
                  </div>
                </header>
                <div className="mt-3">
                  <p className="text-sm text-accent">{report.description}</p>

                  <div className="mt-4 flex w-fit flex-row items-center justify-between gap-2 rounded-md bg-[#F1F1F1] px-6 py-4 text-primary-foreground md:w-1/3">
                    <a>
                      <p className="mr-2 inline">Proof of scam</p>
                      <DownloadIcon1 className="inline" />
                    </a>

                    <a href={report.proof} download>
                      <DownloadIcon2 className="cursor-pointer" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </section>
      </div>
      {/* <div className="w-1/4">
        <RecentActivities activities={[]} />
      </div> */}
    </div>
  );
};

export default Reports;
