import { Request, Response } from 'express';
import BaseController from './base.controller';
import { tradeSchema } from '../validation/trade.schema';
import CurrencyService from '../services/currency.service';
import { currencySchema, currencySchemaPartial } from '../validation/currency.schema';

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
    const { page = 1, limit = undefined, search = '', status } = req.query;
    const filter: any = {};
    if (status) {
      filter.status = status;
    }
    const currencies = await this.currencyService.getCurrencies(
      filter,
      String(search),
      Number(page),
      limit ? Number(limit) : undefined
    );
    this.success(res, 'Successfully retrieved currencies', 200, currencies);
  }

  async createCurrency(req: Request, res: Response): Promise<any> {
    this.validate(currencySchema, req.body);

    const currency = await this.currencyService.createCurrency(req.body);
    this.success(res, 'Currency created', 201, currency);
  }

  async updateCurrency(req: Request, res: Response): Promise<any> {
    const {
      params: { id },
    } = req;
    this.validate(currencySchemaPartial, req.body);

    const currency = await this.currencyService.updateCurrency(id, req.body);
    this.success(res, 'Currency updated', 200, currency);
  }

  async deleteCurrency(req: Request, res: Response): Promise<any> {
    const { id } = req.params;
    await this.currencyService.deleteCurrency(id);
    this.success(res, 'Currency deleted successfully', 204);
  }
}
