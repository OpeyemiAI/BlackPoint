import { Request, Response } from 'express';
import TradeService from '../services/trade.service';
import BaseController from './base.controller';
import { tradeSchema } from '../validation/trade.schema';

export default class TradeController extends BaseController {
  private tradeService: TradeService;

  constructor() {
    super();
    this.tradeService = new TradeService();
  }

  async createTrade(req: Request, res: Response): Promise<any> {
    this.validate(tradeSchema, req.body);

    const userId = (req as any).user.id;
    const trade = await this.tradeService.createTrade(userId, req.body);
    this.success(res, 'Trade created', 201, trade);
  }

  async getTrade(req: Request, res: Response): Promise<any> {
    const trade = await this.tradeService.getTradeById((req as any).params.id);
    if (!trade) {
      return this.error(res, 'Trade not found', 404);
    }
    this.success(res, 'Successfully retrieved trade', 200, trade);
  }

  async getTrades(req: Request, res: Response): Promise<any> {
    const {
      page = 1,
      limit = undefined,
      q: search = '',
      status = 'published',
      state = '',
      country = '',
      rating = '',
      subscriptionType = '',
    } = req.query;
    const trades = await this.tradeService.getTrades(
      {
        search: String(search),
        status: String(status),
        state: String(state),
        country: String(country),
        rating: String(rating),
        subscriptionType: String(subscriptionType),
      },
      Number(page),
      limit ? Number(limit) : undefined
    );
    this.success(res, 'Successfully retrieved trades', 200, trades);
  }

  async updateTrade(req: Request, res: Response): Promise<any> {
    const userId = (req as any).user.id;
    const tradeId = req.params.id;
    const trade = await this.tradeService.updateTrade(userId, tradeId, req.body);
    this.success(res, 'Trade updated successfully', 200, trade);
  }

  async deleteTrade(req: Request, res: Response): Promise<any> {
    const userId = (req as any).user.id;
    const tradeId = req.params.id;
    const isDeleted = await this.tradeService.deleteTrade(userId, tradeId);
    if (!isDeleted) {
      return this.error(res, 'Trade not found', 404);
    }
    this.success(res, 'Trade deleted successfully', 204);
  }

  async deleteTradeAdmin(req: Request, res: Response): Promise<any> {
    const tradeId = req.params.id;
    await this.tradeService.deleteTradeAdmin(tradeId);
    this.success(res, 'Trade deleted successfully', 200);
  }

  async interactWithTrade(req: Request, res: Response): Promise<any> {
    const ip =
      (req.headers['x-forwarded-for'] as string)?.split(',')[0].trim() ||
      req.socket.remoteAddress;
    const { userId, tradeId, action } = req.body;
    const response = await this.tradeService.interactWithTrade(
      userId,
      tradeId,
      action,
      ip
    );
    this.success(res, 'interaction updated successfully', 200, response);
  }
}
