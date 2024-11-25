import { IReports } from '../interfaces';
import { HttpError } from '../middlewares/error.handler';
import { ReportModel } from '../models/reports';
import { createActivity } from '../utils';
import storageService from './cloudinary.service';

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

  async createReport(
    userId: string,
    payload: { file: Express.Multer.File; description: string }
  ) {
    console.log(userId);
    const { file, description } = payload;
    const b64 = Buffer.from(file.buffer).toString('base64');
    const imageFileBuffer = 'data:' + file.mimetype + ';base64,' + b64;

    const uploadedImage = await storageService.uploadImage(
      imageFileBuffer,
      `${userId}-report_proof`
    );

    const report = await ReportModel.create({
      description,
      proof: uploadedImage,
      postedBy: userId,
    });

    await createActivity({
      type: 'REPORT',
      title: 'Issue Report',
      description: `A new report has been created.`,
      userId: userId,
    });

    return report;
  }

  // async uploadReport(userId: string, file: Express.Multer.File) {
  //   if (!file) {
  //     throw new HttpError('Image file can not be empty', 400);
  //   }

  //   const b64 = Buffer.from(file.buffer).toString('base64');
  //   const imageFileBuffer = 'data:' + file.mimetype + ';base64,' + b64;

  //   const uploadedImage = await storageService.uploadImage(imageFileBuffer, userId);

  //   return uploadedImage;
  // }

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
