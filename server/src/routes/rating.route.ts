import { Router } from 'express';
import useWrapper from '../utils/wrapper';
import { isAdmin, isAuthenticated } from '../middlewares/auth';
import RatingController from '../controllers/rating.controller';

class RatingRoutes {
  router: Router;
  ratingController: RatingController;
  path: string;

  constructor() {
    this.router = Router();
    this.ratingController = new RatingController();
    this.path = '/rating';
    this.initializeRoutes();
  }

  initializeRoutes() {
    // Create rating
    this.router.post(
      `${this.path}/create`,
      isAuthenticated,
      useWrapper(this.ratingController.createRating.bind(this.ratingController))
    );

    // Get single Rating by ID
    this.router.get(
      `${this.path}/:id`,
      useWrapper(this.ratingController.getRating.bind(this.ratingController))
    );

    // Get Ratings with pagination, filter, and search
    this.router.get(
      this.path,
      isAdmin,
      useWrapper(this.ratingController.getRatings.bind(this.ratingController))
    );

    // Update Rating
    // this.router.put(
    //   `${this.path}/:id`,
    //   isAuthenticated,
    //   isAdmin,
    //   useWrapper(this.ratingController.updateRating.bind(this.ratingController))
    // );

    // Delete Rating
    this.router.delete(
      `${this.path}/:id`,
      isAuthenticated,
      isAdmin,
      useWrapper(this.ratingController.deleteRating.bind(this.ratingController))
    );
  }
}

const ratingRoutes = new RatingRoutes();
export default ratingRoutes;
