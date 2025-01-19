import { Router } from 'express';
import useWrapper from '../utils/wrapper';
import { isAdmin, isAuthenticated } from '../middlewares/auth';
import PaymentController from '../controllers/payment.controller';

class PaymentRoutes {
  router: Router;
  paymentController: PaymentController;
  path: string;

  constructor() {
    this.router = Router();
    this.paymentController = new PaymentController();
    this.path = '/payments';
    // this.router.use(isAuthenticated);
    this.initializeRoutes();
  }

  initializeRoutes() {
    // Get all payments
    this.router.get(
      `${this.path}`,
      isAuthenticated,
      isAdmin,
      useWrapper(this.paymentController.getPayments.bind(this.paymentController))
    );

    // this.router.post(
    //   `${this.path}/webhook`,
    //   useWrapper(this.paymentController.webhook.bind(this.paymentController))
    // );
  }
}

const paymentRoutes = new PaymentRoutes();
export default paymentRoutes;
