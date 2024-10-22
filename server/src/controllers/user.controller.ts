import { Request, Response } from 'express';
import BaseController from './base.controller';
import UserService from '../services/user.service';
import { tradeSchema } from '../validation/trade.schema';
import { manageUserSchema } from '../validation/user.schema';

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
    await this.userService.deleteTrade(userId, tradeId);
    this.success(res, 'Trade deleted successfully', 204);
  }
}
