import { Router } from 'express';
import useWrapper from '../utils/wrapper';
import { isAuthenticated } from '../middlewares/auth';
import PaymentController from '../controllers/payment.controller';

class PaymentRoutes {
  router: Router;
  paymentController: PaymentController;
  path: string;

  constructor() {
    this.router = Router();
    this.paymentController = new PaymentController();
    this.path = '/reports';
    this.initializeRoutes();
  }

  initializeRoutes() {
    // Create payment
    this.router.post(
      `${this.path}/create`,
      isAuthenticated,
      useWrapper(this.paymentController.createPayment.bind(this.paymentController))
    );

    // Get single payment by transaction ID
    this.router.get(
      `${this.path}/:id`,
      useWrapper(this.paymentController.getPayment.bind(this.paymentController))
    );

    // Get payments with pagination, filter, and search
    this.router.get(
      this.path,
      useWrapper(this.paymentController.getPayments.bind(this.paymentController))
    );
  }
}

const paymentRoutes = new PaymentRoutes();
export default paymentRoutes;
