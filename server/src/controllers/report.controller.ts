import { Request, Response } from 'express';
import BaseController from './base.controller';
import ReportService from '../services/report.service';
import { reportSchema, reportSchemaPartial } from '../validation/report.schema';

export default class ReportController extends BaseController {
  private reportService: ReportService;

  constructor() {
    super();
    this.reportService = new ReportService();
  }

  async getReports(req: Request, res: Response): Promise<any> {
    const { page = 1, limit = undefined, search = '', status } = req.query;
    const filter: any = {};
    if (status) {
      filter.status = status;
    }
    const reports = await this.reportService.getReports(
      String(search),
      Number(page),
      limit ? Number(limit) : undefined
    );
    this.success(res, 'Successfully retrieved reports', 200, reports);
  }

  async getReport(req: Request, res: Response): Promise<any> {
    const report = await this.reportService.getReportById((req as any).params.id);

    if (!report) {
      return this.error(res, 'Report not found', 404);
    }
    this.success(res, 'Successfully retrieved report', 200, report);
  }

  async createReport(req: Request, res: Response): Promise<any> {
    this.validate(reportSchema, req.body);

    const report = await this.reportService.createReport((req as any).user.id, {
      files: req.files as Express.Multer.File[],
      description: req.body.description,
      reportedUser: req.body.reportedUser,
    });
    this.success(res, 'Report created', 201, report);
  }

  async updateReport(req: Request, res: Response): Promise<any> {
    const {
      params: { id },
    } = req;
    this.validate(reportSchemaPartial, req.body);

    const report = await this.reportService.updateReport(id, req.body);
    this.success(res, 'Report updated', 200, report);
  }

  async deleteReport(req: Request, res: Response): Promise<any> {
    const { id } = req.params;
    await this.reportService.deleteReport(id);
    this.success(res, 'Report deleted successfully', 204);
  }
}
