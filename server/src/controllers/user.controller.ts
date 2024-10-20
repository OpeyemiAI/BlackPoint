import { Request, Response } from 'express';
import BaseController from './base.controller';
import UserService from '../services/user.service';
import { tradeSchema } from '../validation/trade.schema';
import { changePasswordSchema, updatedUserSchema } from '../validation/auth.schema';

export default class UserController extends BaseController {
  private userService: UserService;

  constructor() {
    super();
    this.userService = new UserService();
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
    await this.userService.deleteTrade(userId, tradeId);
    this.success(res, 'Trade deleted successfully', 204);
  }

  async changePassword(req: Request, res: Response): Promise<any> {
    this.validate(changePasswordSchema, req.body)

    const userId = (req as any).user.id;
    await this.userService.changePassword(userId, req.body.oldPassword, req.body.newPassword);
    this.success(res, 'Password changed successfully', 200);
  }

  async updateUserInfo(req: Request, res: Response): Promise<any> {
    this.validate(updatedUserSchema, req.body)

    const userId = (req as any).user.id;
    const user = await this.userService.updateUser(userId, req.body);
    this.success(res, 'User updated successfully', 200, user);
  }

  async uploadPicture(req: Request, res: Response): Promise<any> {
    const userId = (req as any).user.id;
    // console.log("File path", req.file);
    const user = await this.userService.uploadProfilePicture(userId, req.file as Express.Multer.File);
    this.success(res, 'Profile picture upload successful', 200, user);
  }
}
