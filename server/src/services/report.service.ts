import { IReports } from '../interfaces';
import { HttpError } from '../middlewares/error.handler';
import { ReportModel } from '../models/reports';

export default class ReportService {
  async getReportById(reportId: string) {
    const report = await ReportModel.findById(reportId);
    if (report) return report;
    return null;
  }

  async getReports(search = '', page: number = 1, limit: number = 10) {
    let filter = {};

    if (search) {
      filter = {
        ...filter,
        $or: [
          { title: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } },
        ],
      };
    }

    const reports = await ReportModel.find(filter)
      .populate('postedBy')
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();

    const count = await ReportModel.countDocuments(filter);

    return {
      reports,
      total: count,
      page,
      pages: Math.ceil(count / limit),
    };
  }

  async createReport(userId: string, payload: IReports) {
    // TODO: Upload the documents first
    const report = await ReportModel.create({
      ...payload,
      postedBy: userId,
    });

    return report;
  }

  async updateReport(reportId: string, payload: Partial<IReports>) {
    const report = await this.getReportById(reportId);
    if (!report) throw new HttpError('Report not found', 404);

    await report.updateOne(payload);
    return report;
  }

  async deleteReport(reportId: string) {
    const report = await ReportModel.findByIdAndDelete(reportId);
    if (!report) throw new HttpError('Report not found', 404);
    return report;
  }
}
