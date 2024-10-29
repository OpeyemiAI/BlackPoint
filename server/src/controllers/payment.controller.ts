import { Request, Response } from 'express';
import BaseController from './base.controller';
import { tradeSchema } from '../validation/trade.schema';
import PaymentService from '../services/payment.service';

export default class PaymentController extends BaseController {
  private paymentService: PaymentService;

  constructor() {
    super();
    this.paymentService = new PaymentService();
  }

  async createPayment(req: Request, res: Response): Promise<any> {
    this.validate(tradeSchema, req.body);

    const userId = (req as any).user.id;
    const payment = await this.paymentService.initializePayment(userId, req.body);
    this.success(res, 'Payment initialized', 201, payment);
  }

  async getPayment(req: Request, res: Response): Promise<any> {
    const payment = await this.paymentService.getPaymentById((req as any).params.id);
    if (!payment) {
      return this.error(res, 'Payment not found', 404);
    }
    this.success(res, 'Successfully retrieved payment', 200, payment);
  }

  async getPayments(req: Request, res: Response): Promise<any> {
    const { page = 1, limit = 10, status } = req.query;

    const filter: any = {};

    if (status) {
      filter.status = status;
    }

    const payments = await this.paymentService.getPayments(
      filter,
      Number(page),
      Number(limit)
    );
    this.success(res, 'Successfully retrieved payments', 200, payments);
  }
}
