import { Request, Response } from 'express';
import BaseController from './base.controller';
import { tradeSchema } from '../validation/trade.schema';

export default class CurrencyController extends BaseController {
  private currencyService: CurrencyService;

  constructor() {
    super();
    this.currencyService = new CurrencyService();
  }

  async getCurrency(req: Request, res: Response): Promise<any> {
    const currency = await this.currencyService.getCurrencyById((req as any).params.id);

    if (!currency) {
      return this.error(res, 'Currency not found', 404);
    }
    this.success(res, 'Successfully retrieved currency', 200, currency);
  }

  async getCurrencies(req: Request, res: Response): Promise<any> {
    const { page = 1, limit = 10, search = '', status } = req.query;
    const filter: any = {};
    if (status) {
      filter.status = status;
    }
    const currencies = await this.currencyService.getCurrencies(
      filter,
      String(search),
      Number(page),
      Number(limit)
    );
    this.success(res, 'Successfully retrieved currencies', 200, currencies);
  }

  async createCurrency(req: Request, res: Response): Promise<any> {
    // TODO
    this.validate(tradeSchema, req.body);

    const userId = (req as any).user.id;
    const trade = await this.currencyService.createCurrency(req.body);
    this.success(res, 'Currency created', 201, trade);
  }

  async updateCurrency(req: Request, res: Response): Promise<any> {
    // TODO
    this.validate(tradeSchema, req.body);

    const userId = (req as any).user.id;
    const trade = await this.currencyService.createCurrency(req.body);
    this.success(res, 'Currency created', 201, trade);
  }

  async deleteCurrency(req: Request, res: Response): Promise<any> {
    const { id } = req.params;
    await this.currencyService.deleteCurrency(id);
    this.success(res, 'Currency deleted successfully', 200);
  }
}
