import { Router } from 'express';
import useWrapper from '../utils/wrapper';
import UserController from '../controllers/user.controller';
import { isAdmin, isAuthenticated } from '../middlewares/auth';
import upload from '../middlewares/upload';
// import multer from 'multer';

// const upload = multer({ storage: multer.memoryStorage() });

class UserRoutes {
  router: Router;
  userController: UserController;
  path: string;

  constructor() {
    this.router = Router();
    this.userController = new UserController();
    this.path = '/user';
    this.initializeRoutes();
  }

  initializeRoutes() {
    this.router.get(
      `/analytics`,
      isAuthenticated,
      isAdmin,
      useWrapper(this.userController.analytics.bind(this.userController))
    );

    // this.router.get(
    //   `/activities`,
    //   isAuthenticated,
    //   isAdmin,
    //   useWrapper(this.userController..bind(this.userController))
    // );

    // Get user trades with pagination, filter, and search
    this.router.get(
      `${this.path}/trades`,
      isAuthenticated,
      useWrapper(this.userController.getUserTrades.bind(this.userController))
    );

    // Get User Notifications
    this.router.get(
      `${this.path}/notifications`,
      isAuthenticated,
      useWrapper(this.userController.getUserNotifications.bind(this.userController))
    );

    // Get users with pagination, filter, and search
    this.router.get(
      `${this.path}/users`,
      isAuthenticated,
      isAdmin,
      useWrapper(this.userController.getUsers.bind(this.userController))
    );

    // Get user information
    this.router.get(
      `${this.path}/:id`,
      isAuthenticated,
      useWrapper(this.userController.getUser.bind(this.userController))
    );
    // Get single trade by ID
    this.router.get(
      `${this.path}/trades/:id`,
      useWrapper(this.userController.getUserTrade.bind(this.userController))
    );

    this.router.delete(
      `${this.path}/users/:id`,
      isAuthenticated,
      useWrapper(this.userController.deleteUser.bind(this.userController))
    );

    this.router.patch(
      `${this.path}/manage`,
      isAuthenticated,
      useWrapper(this.userController.manageUser.bind(this.userController))
    );

    // Update trade
    this.router.post(
      `${this.path}/trades/:id/publish`,
      isAuthenticated,

      useWrapper(this.userController.publishTrade.bind(this.userController))
    );

    // Delete trade
    this.router.delete(
      `${this.path}/trades/:id`,
      isAuthenticated,

      useWrapper(this.userController.deleteTrade.bind(this.userController))
    );

    // Change password
    this.router.patch(
      `${this.path}/change-password`,
      isAuthenticated,

      useWrapper(this.userController.changePassword.bind(this.userController))
    );

    // Update user info
    this.router.patch(
      `${this.path}/update`,
      isAuthenticated,

      useWrapper(this.userController.updateUserInfo.bind(this.userController))
    );

    // Upload user profile picture
    this.router.put(
      `${this.path}/update-picture`,
      upload.single('profilePicture'),
      isAuthenticated,

      useWrapper(this.userController.uploadPicture.bind(this.userController))
    );

    // Mark notification as read
    this.router.patch(
      `${this.path}/notifications/:notificationId`,
      isAuthenticated,

      useWrapper(this.userController.markNotificationAsRead.bind(this.userController))
    );

    // Review/rate a user
    this.router.post(
      '/users/:userId/reviews',
      isAuthenticated,
      useWrapper(this.userController.addRating.bind(this.userController))
    );

    this.router.post(
      `${this.path}/contact`,
      useWrapper(this.userController.contactUs.bind(this.userController))
    );

    this.router.get(
      '/banks',
      useWrapper(this.userController.fetchBanks.bind(this.userController))
    );
  }
}

const userRoutes = new UserRoutes();
export default userRoutes;
