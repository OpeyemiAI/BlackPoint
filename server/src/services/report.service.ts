import { IReports } from '../interfaces';
import { HttpError } from '../middlewares/error.handler';
import { ReportModel } from '../models/reports';
import { createActivity } from '../utils';
import storageService from './cloudinary.service';

export default class ReportService {
  async getReportById(reportId: string) {
    const report = await ReportModel.findById(reportId)
      .populate('postedBy')
      .populate('reportedUser');
    if (report) return report;
    return null;
  }

  async getReports(search = '', page: number = 1, limit?: number) {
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

    const query = ReportModel.find(filter)
      .populate('postedBy')
      .populate('reportedUser')
      .skip((page - 1) * (limit || 0));

    if (limit && limit > 0) {
      query.limit(limit);
    }

    const reports = await query.exec();

    const count = await ReportModel.countDocuments(filter);

    return {
      reports,
      total: count,
      page,
      pages: limit ? Math.ceil(count / limit) : 1,
    };
  }

  async createReport(
    userId: string,
    payload: { files: Express.Multer.File[]; description: string; reportedUser: string }
  ) {
    try {
      const { files, description, reportedUser } = payload;

      if (files.length == 0) throw new HttpError('No image attached', 400);
      const uploadedImages = [];
      for (const file of files) {
        const b64 = Buffer.from(file.buffer).toString('base64');
        const imageFileBuffer = `data:${file.mimetype};base64,${b64}`;
        const uploadedImage = await storageService.uploadImage(
          imageFileBuffer,
          `${userId}-report_proof-${Date.now()}`
        );
        uploadedImages.push(uploadedImage);
      }

      const report = await ReportModel.create({
        reportedUser,
        description,
        proof: uploadedImages,
        postedBy: userId,
      });

      await createActivity({
        type: 'REPORT',
        title: 'Issue Report',
        description: `A new report has been created.`,
        userId: userId,
      });

      return { message: 'Report created successfully', reportId: report._id };
    } catch (error: any) {
      if (error.status) throw new HttpError(error.message, error.status);
      console.error('Error creating report:', error);
      throw new Error('Failed to create report');
    }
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

    if (payload.status && report.status !== 'pending') {
      throw new HttpError(`Report has already been ${report.status}`, 400);
    }
    await report.updateOne(payload);
    return report;
  }

  async deleteReport(reportId: string) {
    const report = await ReportModel.findByIdAndDelete(reportId);
    if (!report) throw new HttpError('Report not found', 404);
    return report;
  }
}
