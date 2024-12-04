import { getReports } from '@/api/report';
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
        console.log(fetchedReports.reports);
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
                <header className="flex flex-row justify-between pr-3">
                  <div className="flex flex-row items-center gap-2">
                    <img
                      className="h-9 w-9 rounded-full"
                      src={report.postedBy.profilePicture}
                      alt={`${report.postedBy.firstName}'s Profile Picture`}
                    />
                    <div>
                      <h6 className="capitalize text-primary-foreground">
                        {report.postedBy.firstName} {report.postedBy.lastName}
                      </h6>
                      <p className="flex flex-col text-sm text-accent">
                        <p>{report.postedBy.email}</p>
                        <p className="text-xs">{report.postedBy.phoneNumber}</p>
                      </p>
                    </div>
                  </div>

                  <p className="flex flex-row text-sm text-accent">
                    {new Date(report.createdAt).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </header>
                <div className="mt-3">
                  <p className="text-sm text-accent">{report.description}</p>

                  <div className="mt-5 text-xs"></div>

                  <div className="mt-4">
                    {/* <h6 className="text-primary-foreground">Proof of Scam:</h6> */}
                    <div className="mt-2 flex flex-wrap gap-4">
                      {report.proof.map((url, index) => (
                        <div
                          key={index}
                          className="flex flex-col items-center justify-center rounded-lg border bg-gray-100 p-4 shadow-md"
                        >
                          <img
                            src={url}
                            alt={`Proof ${index + 1}`}
                            className="h-24 w-24 rounded object-cover"
                          />
                          <a
                            href={url}
                            download
                            className="mt-2 text-sm text-blue-500 underline"
                          >
                            Download
                          </a>
                        </div>
                      ))}
                    </div>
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
