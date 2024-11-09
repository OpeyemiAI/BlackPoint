import { Router } from 'express';
import useWrapper from '../utils/wrapper';
import UserController from '../controllers/user.controller';
import { isAuthenticated } from '../middlewares/auth';
import multer from 'multer';

const upload = multer({ storage: multer.memoryStorage() });

class UserRoutes {
  router: Router;
  userController: UserController;
  path: string;

  constructor() {
    this.router = Router();
    this.userController = new UserController();
    this.path = '/user';
    // this.router.use(isAuthenticated);
    this.initializeRoutes();
  }

  initializeRoutes() {
    this.router.get(
      `/analytics`,
      useWrapper(this.userController.analytics.bind(this.userController))
    );

    // Get user trades with pagination, filter, and search
    this.router.get(
      `${this.path}/trades`,
      useWrapper(this.userController.getUserTrades.bind(this.userController))
    );

    // Get User Notifications
    this.router.get(
      `${this.path}/notifications`,
      useWrapper(this.userController.getUserNotifications.bind(this.userController))
    );

    // Get users with pagination, filter, and search
    this.router.get(
      `${this.path}/users`,
      useWrapper(this.userController.getUsers.bind(this.userController))
    );

    // Get user information
    this.router.get(
      `${this.path}/:id`,
      useWrapper(this.userController.getUser.bind(this.userController))
    );
    // Get single trade by ID
    this.router.get(
      `${this.path}/trades/:id`,
      useWrapper(this.userController.getUserTrade.bind(this.userController))
    );

    this.router.delete(
      `${this.path}/users/:id`,
      useWrapper(this.userController.deleteUser.bind(this.userController))
    );

    this.router.patch(
      `${this.path}/manage`,
      useWrapper(this.userController.manageUser.bind(this.userController))
    );

    // Update trade
    this.router.post(
      `${this.path}/trades/:id/publish`,
      useWrapper(this.userController.publishTrade.bind(this.userController))
    );

    // Delete trade
    this.router.delete(
      `${this.path}/trades/:id`,
      useWrapper(this.userController.deleteTrade.bind(this.userController))
    );

    // Change password
    this.router.patch(
      `${this.path}/change-password`,
      useWrapper(this.userController.changePassword.bind(this.userController))
    );

    // Update user info
    this.router.patch(
      `${this.path}/update`,
      useWrapper(this.userController.updateUserInfo.bind(this.userController))
    );

    // Upload user profile picture
    this.router.put(
      `${this.path}/update-picture`,
      upload.single('profilePicture'),
      useWrapper(this.userController.uploadPicture.bind(this.userController))
    );

    // Mark notification as read
    this.router.patch(
      `${this.path}/notifications/:id`,
      useWrapper(this.userController.markNotificationAsRead.bind(this.userController))
    );

    // Review/rate a user
    this.router.post(
      '/users/:userId/reviews',
      useWrapper(this.userController.addRating.bind(this.userController))
    );

    this.router.post(
      `${this.path}/contact`,
      useWrapper(this.userController.contactUs.bind(this.userController))
    );
  }
}

const userRoutes = new UserRoutes();
export default userRoutes;
