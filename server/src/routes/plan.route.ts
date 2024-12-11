import { Router } from 'express';
import useWrapper from '../utils/wrapper';
import { isAdmin, isAuthenticated } from '../middlewares/auth';
import PlanController from '../controllers/plan.controller';

class PlanRoutes {
  router: Router;
  planController: PlanController;
  path: string;

  constructor() {
    this.router = Router();
    this.planController = new PlanController();
    this.path = '/plans';
    // this.router.use(isAuthenticated);
    this.initializeRoutes();
  }

  initializeRoutes() {
    // Get all plans
    this.router.get(
      `${this.path}`,
      useWrapper(this.planController.getPlans.bind(this.planController))
    );

    // Create a plan
    this.router.post(
      `${this.path}/create`,
      isAdmin,
      useWrapper(this.planController.create.bind(this.planController))
    );

    // Get plan by ID
    this.router.get(
      `${this.path}/:planId`,
      useWrapper(this.planController.getPlan.bind(this.planController))
    );

    // Update a plan
    this.router.patch(
      `${this.path}/:planId`,
      isAdmin,
      useWrapper(this.planController.update.bind(this.planController))
    );
  }
}

const planRoutes = new PlanRoutes();
export default planRoutes;
