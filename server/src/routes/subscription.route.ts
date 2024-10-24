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
    this.path = '/subscriptions';
    this.router.use(isAuthenticated);
    this.initializeRoutes();
  }

  initializeRoutes() {
    // Initiate subscription payment
    this.router.post(
      `${this.path}/subscribe`,
      useWrapper(this.subscriptionController.subscribe.bind(this.subscriptionController))
    );

    // Verify subscription and create subscription record
    this.router.get(
      `${this.path}/verify/:reference`,
      useWrapper(this.subscriptionController.verifySubscription.bind(this.subscriptionController))
    );

  }
}

const subscriptionRoutes = new SubscriptionRoutes();
export default subscriptionRoutes;
