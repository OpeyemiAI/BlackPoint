import { Router } from 'express';
import useWrapper from '../utils/wrapper';
import { isAuthenticated } from '../middlewares/auth';
import SubscriptionController from '../controllers/subscription.controller';



class SubscriptionRoutes {
  router: Router;
  subscriptionController: SubscriptionController;
  path: string;

  constructor() {
    this.router = Router();
    this.subscriptionController = new SubscriptionController();
    this.path = '/subscription';
    this.router.use(isAuthenticated);
    this.initializeRoutes();
  }

  initializeRoutes() {
    // Initiate subscription payment
    this.router.post(
      `${this.path}/subscribe`,
      useWrapper(this.subscriptionController.success.bind(this.subscriptionController))
    );

    // Verify subscription and create subscription record
    this.router.post(
      `${this.path}/verify`,
      useWrapper(this.subscriptionController.verifySubscription.bind(this.subscriptionController))
    );

  }
}

const subscriptionRoutes = new SubscriptionRoutes();
export default subscriptionRoutes;
