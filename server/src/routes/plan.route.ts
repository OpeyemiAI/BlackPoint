import { Router } from 'express';
import useWrapper from '../utils/wrapper';
import { isAuthenticated } from '../middlewares/auth';
import PlanController from '../controllers/plan.controller';



class PlanRoutes {
  router: Router;
  planController: PlanController;
  path: string;

  constructor() {
    this.router = Router();
    this.planController = new PlanController();
    this.path = '/plans';
    this.router.use(isAuthenticated);
    this.initializeRoutes();
  }

  initializeRoutes() {
    // Create a plan
    this.router.post(
      `${this.path}/create`,
      useWrapper(this.planController.create.bind(this.planController))
    );

    // Update a plan
    this.router.patch(
      `${this.path}/update`,
      useWrapper(this.planController.update.bind(this.planController))
    );

  }
}

const planRoutes = new PlanRoutes();
export default planRoutes;
