import { Request, Response } from 'express';
import BaseController from './base.controller';
import UserService from '../services/user.service';
import { tradeSchema } from '../validation/trade.schema';
import {
  changePasswordSchema,
  ratingSchema,
  updatedUserSchema,
} from '../validation/auth.schema';
import { contactUsSchema, manageUserSchema } from '../validation/user.schema';
import NotificationService from '../services/notification.service';
import TradeService from '../services/trade.service';

export default class UserController extends BaseController {
  private userService: UserService;
  private tradeService: TradeService;
  private notificationService: NotificationService;

  constructor() {
    super();
    this.userService = new UserService();
    this.tradeService = new TradeService();
    this.notificationService = new NotificationService();
  }

  async getUserTrade(req: Request, res: Response): Promise<any> {
    const userId = (req as any).user.id;
    const tradeId = req.params.id;
    const trade = await this.userService.getUserTrade(tradeId, userId);
    if (!trade) {
      return this.error(res, 'Trade not found', 404);
    }
    this.success(res, 'Successfully retrieved trade', 200, trade);
  }

  async analytics(req: Request, res: Response): Promise<any> {
    let dateObject: Date | undefined; // Declare dateObject outside the if block
    const { startDate } = req.query;

    if (typeof startDate === 'string') {
      const [day, year] = startDate.split('/').map(Number);
      dateObject = new Date(year, 0, day, 0, 0, 0, 0); // Assign to dateObject
    }

    const analytics = await this.userService.getAnalytics(dateObject);
    this.success(res, 'Successfully retrieved analytics', 200, analytics);
  }

  // async activities(req: Request, res: Response): Promise<any> {
  //   const activities = await this.userService.getActivities();
  //   this.success(res, 'Successfully retrieved activities', 200, activities);
  // }

  async getUserTrades(req: Request, res: Response): Promise<any> {
    const userId = (req as any).user.id;
    const { page = 1, limit = 10, search = '', status } = req.query;
    const filter: any = { postedBy: userId };
    if (status) {
      filter.status = status;
    }
    const trades = await this.userService.getUserTrades(
      filter,
      String(search),
      Number(page),
      Number(limit)
    );
    this.success(res, 'Successfully retrieved trades', 200, trades);
  }

  async getUser(req: Request, res: Response): Promise<any> {
    const { id } = req.params;
    const user = await this.userService.getUser(id);
    this.success(res, 'Successfully retrieved user', 200, user);
  }

  async getUsers(req: Request, res: Response): Promise<any> {
    const { page = 1, limit = 10, search = '' } = req.query;
    const users = await this.userService.getUsers(
      {},
      String(search),
      Number(page),
      Number(limit)
    );
    this.success(res, 'Successfully retrieved users', 200, users);
  }

  async manageUser(req: Request, res: Response): Promise<any> {
    this.validate(manageUserSchema, req.body);
    const { id, action } = req.body;

    const user = await this.userService.manageUser(id, action);
    this.success(res, 'User managed successfully', 200, user);
  }

  async deleteUser(req: Request, res: Response): Promise<any> {
    const userId = req.params.id;
    await this.userService.deleteUser(userId);
    this.success(res, 'User deleted successfully', 204);
  }

  async publishTrade(req: Request, res: Response): Promise<any> {
    this.validate(tradeSchema, req.body);

    const userId = (req as any).user.id;
    const tradeId = req.params.id;
    const trade = await this.userService.publishTrade(userId, tradeId, req.body);
    this.success(res, 'Trade updated successfully', 200, trade);
  }

  async deleteTrade(req: Request, res: Response): Promise<any> {
    const userId = (req as any).user.id;
    const tradeId = req.params.id;
    const isDeleted = await this.userService.deleteTrade(userId, tradeId);
    if (!isDeleted) {
      return this.error(res, 'Trade not found', 404);
    }
    this.success(res, 'Trade deleted successfully', 204);
  }

  async changePassword(req: Request, res: Response): Promise<any> {
    this.validate(changePasswordSchema, req.body);

    const userId = (req as any).user.id;
    await this.userService.changePassword(
      userId,
      req.body.oldPassword,
      req.body.newPassword
    );
    this.success(res, 'Password changed successfully', 200);
  }

  async updateUserInfo(req: Request, res: Response): Promise<any> {
    this.validate(updatedUserSchema, req.body);

    const userId = (req as any).user.id;
    const user = await this.userService.updateUser(userId, req.body);
    this.success(res, 'User updated successfully', 200, user);
  }

  async uploadPicture(req: Request, res: Response): Promise<any> {
    const userId = (req as any).user.id;
    // console.log("File path", req.file);
    const user = await this.userService.uploadProfilePicture(
      userId,
      req.file as Express.Multer.File
    );
    this.success(res, 'Profile picture upload successful', 200, user);
  }

  async getUserNotifications(req: Request, res: Response) {
    const userId = (req as any).user.id;
    const notifications = await this.notificationService.getUserNotifications(userId);
    this.success(res, 'Notifications fetched successfully', 200, notifications);
  }

  async markNotificationAsRead(req: Request, res: Response) {
    const { notificationId } = req.params;
    const notification = await this.notificationService.markNotificationAsRead(
      notificationId
    );
    if (!notification) {
      return this.error(res, 'Notification not found', 404);
    }
    this.success(res, 'Notification marked as read', 200, notification);
  }

  async addRating(req: Request, res: Response) {
    const reviewerId = (req as any).user.id;
    this.validate(ratingSchema, req.body);

    const { userId } = req.params;

    const { rating, comment } = req.body;
    const response = await this.userService.addRating(
      userId,
      reviewerId,
      rating,
      comment
    );
    this.success(res, 'User rated successfully', 200, response);
  }

  async interactWithTrade(req: Request, res: Response) {
    // Get user ID from request
    const userId = (req as any).user?.id;
    // const tradeId = req.params.id;
    const { tradeId, action } = req.body;
    const response = await this.tradeService.interactWithTrade(tradeId, action, userId);
    this.success(res, 'Trade interaction successful', 200, response);
  }

  async fetchBanks(req: Request, res: Response) {
    const banks = await this.userService.getBanks();
    this.success(res, 'Banks retrieved', 200, banks);
  }

  //! Should be a ratelimited route.
  async contactUs(req: Request, res: Response) {
    this.validate(contactUsSchema, req.body);
    const response = await this.userService.contactUs(req.body);
    this.success(res, 'Successfully sent message', 200, response);
  }
}
