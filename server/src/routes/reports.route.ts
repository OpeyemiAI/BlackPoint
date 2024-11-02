import { Router } from 'express';
import useWrapper from '../utils/wrapper';
import { isAuthenticated } from '../middlewares/auth';
import ReportController from '../controllers/report.controller';
import multer from 'multer';

const upload = multer({ storage: multer.memoryStorage() });

class ReportsRoutes {
  router: Router;
  reportController: ReportController;
  path: string;

  constructor() {
    this.router = Router();
    this.reportController = new ReportController();
    this.path = '/reports';
    this.initializeRoutes();
  }

  initializeRoutes() {
    // Create trade
    this.router.post(
      `${this.path}/create`,
      isAuthenticated,
      upload.single('proof'),
      useWrapper(this.reportController.createReport.bind(this.reportController))
    );

    // Get single trade by ID
    this.router.get(
      `${this.path}/:id`,
      useWrapper(this.reportController.getReport.bind(this.reportController))
    );

    // Get trades with pagination, filter, and search
    this.router.get(
      this.path,
      useWrapper(this.reportController.getReports.bind(this.reportController))
    );

    // Update trade
    this.router.put(
      `${this.path}/:id`,
      isAuthenticated,
      useWrapper(this.reportController.updateReport.bind(this.reportController))
    );

    // Delete trade
    this.router.delete(
      `${this.path}/:id`,
      isAuthenticated,
      useWrapper(this.reportController.deleteReport.bind(this.reportController))
    );
  }
}

const reportsRoutes = new ReportsRoutes();
export default reportsRoutes;
