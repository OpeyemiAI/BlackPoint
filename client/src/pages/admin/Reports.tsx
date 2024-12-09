/* eslint-disable @typescript-eslint/no-unused-vars */
import { dismissReport, getReports, resolveReport } from '@/api/report';
// import RecentActivities from '@/components/admin/RecentActivities';
import { Report } from '@/types';
import { useEffect, useState } from 'react';
import Loader from '../Loader';
import { formatDate } from '@/utils/util';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { toast } from 'react-toastify';

const Reports = () => {
  const [reports, setReports] = useState<Report[]>([]);
  const [filteredReports, setFilteredReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const fetchedReports = await getReports();
        // console.log(fetchedReports.reports);
        setReports(fetchedReports.reports);
        setFilteredReports(fetchedReports.reports);
        // console.log(fetchedReports);
      } catch (err) {
        setError(`Failed to load reports ${err}`);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  useEffect(() => {
    const filtered = reports.filter((report) => {
      const matchesSearch =
        report.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.postedBy.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.postedBy.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.reportedUser?.firstName.toLowerCase().includes(searchTerm.toLowerCase());
      report.reportedUser?.lastName.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === 'all' || report.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
    setFilteredReports(filtered);
  }, [searchTerm, statusFilter, reports]);

  const handleResolve = async (id: string) => {
    try {
      const report = await resolveReport(id);
      setReports([...reports, report]);
      // setReports(
      //   reports.map((report) =>
      //     report._id === id ? { ...report, status: 'closed' } : report
      //   )
      // );
      toast.success(`Report #${id} has been successfully resolved.`);
    } catch (error) {
      toast.error('Failed to resolve the report. Please try again.');
    }
  };

  const handleDismiss = async (id: string) => {
    try {
      const report = await dismissReport(id);
      setReports([...reports, report]);
      // setReports(reports.filter((report) => report._id !== id));
      toast.success(`Report #${id} has been dismissed and removed from the list.`);
    } catch (error) {
      toast.error(`${error}`);
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div className="text-red-500">Error: {error}</div>;
  }

  return (
    <div className="h-full flex-1 px-2">
      {/* <h2 className="mt-8 font-semibold">Reports</h2> */}
      <h2 className="mt-4 text-2xl font-semibold">Reports</h2>

      <div className="mb-4 flex flex-row items-center gap-2 max-sm:flex-wrap">
        <Input
          type="text"
          placeholder="Search reports..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-grow"
        />
        {/* <div className="space-x-2"> */}
        <select
          className="rounded-md border p-3.5 focus:border-primary"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="resolved">Resolved</option>
          <option value="dismissed">Dismissed</option>
        </select>
        <Button
          className="text-nowrap"
          onClick={() => {
            setSearchTerm('');
            setStatusFilter('all');
          }}
        >
          Clear Filters
        </Button>
        {/* </div> */}
      </div>

      <section className="mt-8 flex flex-col gap-4">
        {filteredReports.length > 0 ? (
          filteredReports.map((report) => (
            <div className="border-b-2 pb-4 last:border-b-0" key={report._id}>
              {/* <header className="flex flex-row justify-between pr-3"> */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <h3 className="font-semibold">Reported By</h3>
                  <div className="flex items-center gap-2">
                    <img
                      className="h-10 w-10 rounded-full"
                      src={report.postedBy.profilePicture}
                      alt={`${report.postedBy.firstName}'s Profile Picture`}
                    />
                    <div>
                      <p className="font-medium">
                        {report.postedBy.firstName} {report.postedBy.lastName}
                      </p>
                      <p className="text-sm text-gray-500">{report.postedBy.email}</p>
                      <p className="text-xs text-gray-500">
                        {report.postedBy.phoneNumber}
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold">Reported User</h3>
                  <div className="flex items-center gap-2">
                    <img
                      className="h-10 w-10 rounded-full"
                      src={report.reportedUser?.profilePicture}
                      alt={`${report.reportedUser?.firstName}'s Profile Picture`}
                    />
                    <div>
                      <p className="font-medium">
                        {report.reportedUser?.firstName} {report.reportedUser?.lastName}
                      </p>
                      <p className="text-sm text-gray-500">
                        {report.reportedUser?.email}
                      </p>
                      <p className="text-xs text-gray-500">
                        {report.reportedUser?.phoneNumber}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <h3 className="font-semibold">Description</h3>
                <p className="text-gray-700">{report.description}</p>
              </div>

              {/* <div className="mt-5 text-xs"></div> */}

              <div className="mt-4">
                <h3 className="mb-2 font-semibold">Proof of Scam</h3>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                  {report.proof.map((url, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center justify-center rounded-lg border bg-gray-100 p-2 shadow-md"
                    >
                      <img
                        src={url}
                        alt={`Proof ${index + 1}`}
                        className="h-28 w-full rounded object-cover md:h-36"
                      />
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 text-sm text-blue-500 underline"
                      >
                        View Full Image
                      </a>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-4 text-sm text-gray-500">
                Reported on: {formatDate(report.createdAt)}
              </div>
              <div className="space-x-2">
                <Button
                  className="mt-4"
                  onClick={() => handleResolve(report._id)}
                  disabled={report.status === 'resolved'}
                >
                  Resolve
                </Button>
                <Button
                  variant="secondary"
                  className="mt-4"
                  onClick={() => handleDismiss(report._id)}
                  disabled={report.status === 'dismissed'}
                >
                  Dismiss
                </Button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500">No reports found.</p>

          // </div>
        )}
      </section>
    </div>
  );
};

export default Reports;
