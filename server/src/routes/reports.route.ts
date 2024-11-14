import { Router } from 'express';
import useWrapper from '../utils/wrapper';
import { isAdmin, isAuthenticated } from '../middlewares/auth';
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
    this.router.use(isAuthenticated);
    this.initializeRoutes();
  }

  initializeRoutes() {
    // Create trade
    this.router.post(
      `${this.path}/create`,
      // isAuthenticated,
      upload.single('profilePicture'),
      useWrapper(this.reportController.createReport.bind(this.reportController))
    );

    // Get single report by ID
    this.router.get(
      `${this.path}/:id`,
      useWrapper(this.reportController.getReport.bind(this.reportController))
    );

    // Get reports with pagination, filter, and search
    this.router.get(
      this.path,
      isAdmin,
      useWrapper(this.reportController.getReports.bind(this.reportController))
    );

    // Update report
    this.router.put(
      `${this.path}/:id`,
      // isAuthenticated,
      isAdmin,
      useWrapper(this.reportController.updateReport.bind(this.reportController))
    );

    // Delete report
    this.router.delete(
      `${this.path}/:id`,
      // isAuthenticated,
      isAdmin,
      useWrapper(this.reportController.deleteReport.bind(this.reportController))
    );
  }
}

const reportsRoutes = new ReportsRoutes();
export default reportsRoutes;
